import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, cp, symlink, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { parseDocument } from 'yaml';
import { parse } from 'parse5';
import { attr, elements } from './rendered.mjs';
import { tipSchema, assertTipConditional, assertTipPairing } from '../src/lib/content-schema.mjs';
import { readInventory } from '../src/lib/inventory.mjs';
import { routeLastmod } from '../src/lib/lastmod.mjs';
import { inspectHtml, assertIndexedPageSeo, assertTipsSeo, assertHreflangReciprocal } from '../src/lib/validate-seo.mjs';
import { serializeJsonLd, itemListJsonLd, breadcrumbList } from '../src/lib/seo.mjs';

const site = process.cwd();
const chromeBin = process.env.CHROME_BIN
  || ['/usr/bin/google-chrome-stable', '/usr/bin/google-chrome', '/usr/bin/chromium']
    .find((bin) => spawnSync(bin, ['--version'], { encoding: 'utf8' }).status === 0);

async function fixture(run) {
  const dir = await mkdtemp(path.join(tmpdir(), 'opc-tips-'));
  try {
    for (const name of ['src', 'scripts', 'public', 'astro.config.mjs', 'tsconfig.json', 'package.json'])
      await cp(path.join(site, name), path.join(dir, name), { recursive: true });
    await symlink(path.join(site, 'node_modules'), path.join(dir, 'node_modules'), 'dir');
    await run(dir);
  } finally { await rm(dir, { recursive: true, force: true }); }
}

test('published tips are paired across en/zh with matching wording and sources', async () => {
  const inventory = await readInventory();
  const listed = inventory.tips.filter((entry) => entry.data.status !== 'draft');
  const en = listed.filter((entry) => entry.data.locale === 'en');
  const zh = listed.filter((entry) => entry.data.locale === 'zh');
  assert.equal(en.length, zh.length);
  assert.ok(en.length >= 6, `expected at least 6 listed EN tips, found ${en.length}`);
  assert.doesNotThrow(() => assertTipPairing(inventory.tips));
  const slugs = new Set(en.map((entry) => entry.data.slug));
  for (const required of [
    'say-who-owns-the-code',
    'agents-md-single-source',
    'at-mentions-bypass-hooks',
    'import-codex-dry-run',
    'doctor-prompt-audit',
    'explore-subagent-haiku',
  ]) {
    assert.ok(slugs.has(required), `missing seed tip ${required}`);
  }
  assert.ok(inventory.routes.has('/en/tips/'));
  assert.ok(inventory.routes.has('/zh/tips/'));
  // The list page's lastmod follows the newest dateAdded/lastVerified among listed tips.
  for (const [route, entries] of [['/en/tips/', en], ['/zh/tips/', zh]]) {
    const newest = entries.flatMap((entry) => [entry.data.dateAdded, entry.data.lastVerified].filter(Boolean)).sort().at(-1);
    assert.ok(newest >= '2026-11-16');
    assert.equal(routeLastmod(route, inventory), newest);
  }
});

test('published Bash tip truncates both output streams and preserves test failures', async () => {
  const { tips } = await readInventory();
  const examples = tips.filter(({ data }) => data.slug === 'pretooluse-trim-test-output');
  assert.equal(examples.length, 2);
  const command = examples[0].data.wording;
  assert.equal(examples[1].data.wording, command);

  const dir = await mkdtemp(path.join(tmpdir(), 'opc-test-output-'));
  try {
    await writeFile(path.join(dir, 'package.json'), JSON.stringify({ scripts: { test: 'node fixture.cjs' } }));
    await writeFile(path.join(dir, 'fixture.cjs'), [
      "const { writeSync } = require('node:fs');",
      "for (let i = 1; i <= 120; i++) writeSync(i % 2 ? 1 : 2, String(i) + '\\n');",
      "process.exitCode = Number(process.env.FIXTURE_EXIT);",
    ].join('\n'));
    const expected = Array.from({ length: 100 }, (_, i) => String(i + 21));
    for (const code of [0, 7]) {
      const run = spawnSync('bash', ['-c', command], {
        cwd: dir, encoding: 'utf8', timeout: 15000,
        env: { ...process.env, FIXTURE_EXIT: String(code) },
      });
      assert.equal(run.status, code, run.stderr);
      assert.deepEqual(run.stdout.trimEnd().split('\n'), expected);
    }
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});

test('documentation-backed tips require official sources and reject inverted dates', async () => {
  const { tips } = await readInventory();
  const original = tips.find((entry) => entry.data.slug === 'say-who-owns-the-code' && entry.data.locale === 'en').data;
  assert.equal(original.evidence, 'documentation-backed');
  assert.ok(original.officialSource?.url.startsWith('https://platform.claude.com/'));
  assert.throws(
    () => assertTipConditional(tipSchema.parse({ ...original, dateAdded: '2026-11-17', lastVerified: '2026-11-16' }), 'fixture'),
    /dateAdded must be on or before lastVerified/,
  );
  assert.throws(
    () => assertTipConditional(tipSchema.parse({ ...original, evidence: 'tested', verification: undefined }), 'fixture'),
    /tested evidence requires verification/,
  );
});

test('inventory rejects a listed tip that is missing its zh counterpart', async () => {
  await fixture(async (dir) => {
    await rm(path.join(dir, 'src/content/tips/zh/say-who-owns-the-code.md'));
    await assert.rejects(() => readInventory(dir), /say-who-owns-the-code must have matching en and zh entries/);
  });
});

test('inventory rejects wording that drifts between locales', async () => {
  await fixture(async (dir) => {
    const file = path.join(dir, 'src/content/tips/zh/import-codex-dry-run.md');
    const raw = await readFile(file, 'utf8');
    await writeFile(file, raw.replace('wording: claude import codex --dry-run', 'wording: claude import codex'));
    await assert.rejects(() => readInventory(dir), /import-codex-dry-run wording must match across en\/zh/);
  });
});

test('published unattended settings and Grok guard are complete JSON configurations', async () => {
  const { tips } = await readInventory();
  for (const locale of ['en', 'zh']) {
    const example = (slug) => {
      const entry = tips.find(({ data }) => data.locale === locale && data.slug === slug);
      assert.ok(entry, `${locale}: missing ${slug}`);
      return JSON.parse(entry.data.wording);
    };
    assert.deepEqual(example('deny-instead-of-prompting'), {
      permissions: { denyInsteadOfPrompting: true },
    });
    const [rule] = example('grok-build-hooks-fail-closed').hooks.PreToolUse;
    assert.equal(rule.matcher, 'Bash');
    assert.deepEqual(rule.hooks, [{ type: 'command', command: "sh -c 'exit 2'", failClosed: true }]);
  }
});

test('both Explore examples explicitly restrict the custom agent to read-only tools', async () => {
  const { tips } = await readInventory();
  const examples = tips.filter((entry) => entry.data.slug === 'explore-subagent-haiku');
  assert.equal(examples.length, 2);
  for (const { data } of examples) {
    const config = parseDocument(data.wording).toJS();
    assert.equal(config.name, 'Explore');
    assert.equal(config.model, 'haiku');
    assert.deepEqual(config.tools?.split(',').map((tool) => tool.trim()), ['Read', 'Grep', 'Glob'], data.locale);
  }
});

test('rendered tips expose unique sources and keep targeted fragments visible', async (t) => {
  await fixture(async (dir) => {
    const build = spawnSync('npm', ['run', 'build'], { cwd: dir, encoding: 'utf8', timeout: 60000 });
    assert.equal(build.status, 0, build.stdout + build.stderr);
    const { tips } = await readInventory(dir);
    for (const locale of ['en', 'zh']) {
      const html = await readFile(path.join(dir, 'dist', locale, 'tips/index.html'), 'utf8');
      await t.test(`${locale} renders each source once on its own tip`, () => {
        const doc = parse(html);
        for (const { data } of tips) {
          if (data.locale !== locale || data.status === 'draft') continue;
          const [card] = elements(doc, (node) => attr(node, 'id') === data.slug);
          assert.ok(card, data.slug);
          const links = elements(card, (node) => node.tagName === 'a')
            .map((node) => attr(node, 'href')).filter((href) => href.startsWith('http'));
          const sources = [data.officialSource, data.discoverySource, ...data.publicSources];
          const urls = new Set(sources.filter(Boolean).map((source) => source.url));
          assert.deepEqual(links, [...urls], data.slug);
        }
      });
      if (!chromeBin) {
        await t.test(`${locale} tool filter`, { skip: 'Set CHROME_BIN to check the filter in a browser.' }, () => {});
        continue;
      }
      // Exercise the generated filter CSS and real tip IDs, without depending on search JS.
      const probe = `<script>
        const selected = document.querySelector('input[name="tip-tool"][value="codex"]');
        selected.checked = true;
        const visible = (id) => getComputedStyle(document.getElementById(id)).display !== 'none';
        const snap = () => ({
          matching: visible('import-codex-dry-run'),
          ownership: visible('say-who-owns-the-code'),
          audit: visible('doctor-prompt-audit'),
        });
        const before = snap();
        location.hash = 'say-who-owns-the-code';
        const targeted = snap();
        location.hash = 'doctor-prompt-audit';
        const moved = snap();
        location.hash = '';
        const cleared = snap();
        document.querySelector('input[name="tip-tool"][value="all"]').checked = true;
        document.body.setAttribute('data-filter-result', JSON.stringify({ before, targeted, moved, cleared, all: snap() }));
      </script>`;
      const file = path.join(dir, `filter-${locale}.html`);
      await writeFile(file, html.replace('</body>', probe + '</body>'));
      const result = spawnSync(chromeBin, [
        '--headless=new', '--disable-gpu', '--no-sandbox', '--dump-dom', `file://${file}`,
      ], { encoding: 'utf8', maxBuffer: 5 * 1024 * 1024, timeout: 30000 });
      assert.equal(result.status, 0, result.stderr);
      const match = /data-filter-result="([^"]+)"/.exec(result.stdout);
      assert.ok(match, `missing browser result for ${locale}`);
      assert.deepEqual(JSON.parse(match[1].replace(/&quot;/g, '"')), {
        before: { matching: true, ownership: false, audit: false },
        targeted: { matching: true, ownership: true, audit: false },
        moved: { matching: true, ownership: false, audit: true },
        cleared: { matching: true, ownership: false, audit: false },
        all: { matching: true, ownership: true, audit: true },
      }, locale);
    }
  });
});

test('tips list SEO requires ItemList and BreadcrumbList JSON-LD', () => {
  const jsonLd = serializeJsonLd([
    itemListJsonLd({
      name: 'Vibe Coding tips',
      description: 'Short prompts, settings, flags, and commands that change how coding agents behave, each with an official source and stated limits.',
      url: 'https://opcvibestack.com/en/tips/',
      items: [{ name: 'Say who owns the code', url: 'https://opcvibestack.com/en/tips/#say-who-owns-the-code' }],
    }),
    breadcrumbList([
      { name: 'Home', path: '/en/' },
      { name: 'Tips', path: '/en/tips/' },
    ]),
  ]);
  const html = `<!doctype html><html><head>
    <title>Vibe Coding tips · OPC Vibe Stack</title>
    <meta name="description" content="Short prompts, settings, flags, and commands that change how coding agents behave, each with an official source and stated limits." />
    <link rel="canonical" href="https://opcvibestack.com/en/tips/" />
    <meta property="og:image:alt" content="Tips" />
    <link rel="alternate" hreflang="en" href="https://opcvibestack.com/en/tips/" />
    <link rel="alternate" hreflang="zh-Hans" href="https://opcvibestack.com/zh/tips/" />
    <script type="application/ld+json">${jsonLd}</script>
  </head><body><h1>Vibe Coding tips</h1></body></html>`;
  const en = inspectHtml(html);
  assert.deepEqual(assertIndexedPageSeo('/en/tips/index.html', en, '/en/tips/'), []);
  assert.deepEqual(assertTipsSeo('/en/tips/index.html', en), []);
  const zh = inspectHtml(html.replaceAll('/en/tips/', '/zh/tips/').replace('hreflang="en"', 'hreflang="zh-Hans"').replace('hreflang="zh-Hans"', 'hreflang="en"'));
  // The naive replace above is messy; build a proper zh sibling instead.
  const zhHtml = html
    .replace('Vibe Coding tips · OPC Vibe Stack', 'Vibe Coding 技巧 · OPC Vibe Stack')
    .replace('Vibe Coding tips', 'Vibe Coding 技巧')
    .replaceAll('https://opcvibestack.com/en/tips/', 'https://opcvibestack.com/zh/tips/');
  // After replacing all en tips URLs, recreate reciprocal hreflang by hand via inspect of constructed pages.
  const zhPage = inspectHtml(`<!doctype html><html><head>
    <title>Vibe Coding 技巧 · OPC Vibe Stack</title>
    <meta name="description" content="可立即使用的提示词、设置、开关与命令，用来改变编程 agent 的行为。每条都注明适用工具、官方来源和限制条件。" />
    <link rel="canonical" href="https://opcvibestack.com/zh/tips/" />
    <meta property="og:image:alt" content="技巧" />
    <link rel="alternate" hreflang="en" href="https://opcvibestack.com/en/tips/" />
    <link rel="alternate" hreflang="zh-Hans" href="https://opcvibestack.com/zh/tips/" />
    <script type="application/ld+json">${jsonLd}</script>
  </head><body><h1>Vibe Coding 技巧</h1></body></html>`);
  assert.deepEqual(assertIndexedPageSeo('/zh/tips/index.html', zhPage, '/zh/tips/'), []);
  assert.deepEqual(assertTipsSeo('/zh/tips/index.html', zhPage), []);
  const pages = new Map([['/en/tips/', en], ['/zh/tips/', zhPage]]);
  assert.deepEqual(assertHreflangReciprocal(pages), []);
  const missing = inspectHtml(`<!doctype html><html><head>
    <title>Vibe Coding tips · OPC Vibe Stack</title>
    <meta name="description" content="Short prompts, settings, flags, and commands that change how coding agents behave, each with an official source and stated limits." />
    <link rel="canonical" href="https://opcvibestack.com/en/tips/" />
    <meta property="og:image:alt" content="Tips" />
  </head><body><h1>Vibe Coding tips</h1></body></html>`);
  assert.ok(assertTipsSeo('/en/tips/index.html', missing).length > 0);
  void zh; void zhHtml;
});
