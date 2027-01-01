import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { test } from 'node:test'
import config, { CONTENT_SECURITY_POLICY, redirects, starlightOptions } from '../astro.config.mjs'
import { collections } from '../src/content.config.ts'
import { createClient, compileValidator, generateShapeModule, parseArgs, run, todoShape } from '../typedoc/public.ts'
import { defineCollection } from './astro-content-stub.mjs'
import { resolve } from './loader.mjs'
import { releaseLine } from '../src/release.mjs'
import { help, home, signIn, siteLinks } from '../src/site-links.mjs'
import { agentSkill } from '../skill.mjs'
import { assertNoSecrets, publishReport, readConformance } from '../conformance.mjs'

test('stubs the Astro content module and forwards every other specifier', async () => {
  const stub = await resolve('astro:content', {}, () => {
    throw new Error('astro:content should not be forwarded')
  })
  assert.equal(stub.shortCircuit, true)
  const forwarded = await resolve('./astro.config.mjs', {}, () => ({
    url: 'file:///forwarded',
    shortCircuit: true,
  }))
  assert.equal(forwarded.url, 'file:///forwarded')
  assert.deepEqual(defineCollection({ loader: 'docs' }), { loader: 'docs' })
})

test('publishes the developer site', () => {
  assert.equal(config.site, 'https://developer.hypersona.org')
  assert.equal(config.base, '/')
  assert.deepEqual(config.integrations.map(integration => integration.name), ['astro-mermaid', '@astrojs/starlight', 'hypersona-agent-skill', 'hypersona-agent-docs', 'hypersona-conformance-report'])
  assert.equal(starlightOptions.title, 'Hypersona')
  assert.deepEqual(starlightOptions.sidebar.map(entry => entry.label), [
    'Start',
    'Understand Hypersona',
    'Learn by building',
    'Guides',
    'Inside Hypersona',
    'Reference',
    'Platform',
  ])
  assert.equal(redirects['/explanation/personas'], '/understand/personas/')
  assert.equal(redirects['/explanation/grants-and-consent'], '/understand/grants/')
  assert.equal(redirects['/learn/build-a-first-app'], '/start/quickstart/')
  assert.equal(redirects['/how-to/get-a-developer-sandbox'], '/start/quickstart/')
  assert.equal(redirects['/learn/store-your-first-to-dos'], '/start/quickstart/')
  assert.equal(redirects['/patterns/agent-connects-over-mcp'], '/agents/mcp/')
  assert.equal(redirects['/brand/connect-button'], '/apps/brand/')
  assert.equal(redirects['/understand/shapes'], '/shapes/')
  assert.equal(redirects['/patterns/switching-personas'], '/apps/choose-a-persona/')
  assert.equal(redirects['/how-to/run-a-local-instance'], '/start/quickstart/')
  assert.equal(redirects['/offering'], '/')
  assert.equal(redirects['/reference/shipped-and-planned'], '/about-the-beta/')
  assert.equal(redirects['/preview'], '/about-the-beta/')
  assert.equal(redirects['/understand/permissions'], '/understand/grants/')
})

test('links the rest of Hypersona from the header and the top of the menu', async () => {
  assert.equal(starlightOptions.components.Header, './src/components/Header.astro')
  assert.equal(starlightOptions.components.Sidebar, './src/components/Sidebar.astro')
  assert.deepEqual([home, ...siteLinks, signIn].map(link => [link.label, link.href]), [
    ['Hypersona', 'https://hypersona.org/'],
    ['ShapeHub', 'https://shapehub.org/'],
    ['Apps', 'https://shapehub.org/apps'],
    ['Build', 'https://build.hypersona.org/'],
    ['Pricing', 'https://hypersona.org/pricing'],
    ['Sign in', 'https://app.hypersona.org/sign-in'],
  ])
  // Both read the one list, and the light and dark switch the header no longer has is in the footer.
  const source = (name: string) => readFile(new URL(`../src/components/${name}.astro`, import.meta.url), 'utf8')
  for (const name of ['Header', 'Sidebar']) assert.match(await source(name), /siteLinks\.map|\.\.\.siteLinks/)
  assert.match(await source('Footer'), /<ThemeSelect \/>/)
  // Get help stands in the footer only, next to the status page.
  assert.equal(help.href, 'https://app.hypersona.org/help')
  assert.match(await source('Footer'), /href=\{status\.href\}[\s\S]*href=\{help\.href\}/)
})

test('re-exports the public SDK surface TypeDoc reads', () => {
  assert.equal(typeof createClient, 'function')
  assert.equal(typeof compileValidator, 'function')
  assert.equal(typeof generateShapeModule, 'function')
  assert.equal(typeof parseArgs, 'function')
  assert.equal(typeof run, 'function')
  assert.equal(typeof todoShape, 'object')
})

test('accepts editorial frontmatter and rejects an unknown mode', () => {
  const collection = collections.docs as {
    schema: (context: { image: () => unknown }) => {
      parse: (value: unknown) => { mode?: string, published?: boolean }
    }
  }
  const schema = collection.schema({ image: () => ({}) })
  const parsed = schema.parse({
    title: 'Personas',
    mode: 'explanation',
    status: 'draft',
    published: false,
    verified: { commit: 'e04ce6d0b268fb63e33c6a06b601164a61120d96', evidence: 'Read in source.' },
  })
  assert.equal(parsed.mode, 'explanation')
  assert.equal(parsed.published, false)
  assert.throws(() => schema.parse({ title: 'Personas', mode: 'overview' }))
  assert.throws(() => schema.parse({ title: 'Personas', verified: {} }))
})

test('links between pages are relative, so the site works under any base', async () => {
  const { readdir, readFile } = await import('node:fs/promises')
  const root = new URL('../src/content/docs/', import.meta.url)
  const files = (await readdir(root, { recursive: true })).filter(file => /\.mdx?$/.test(file) && !file.startsWith('reference/api'))
  const absolute = /\]\(\/(?!\/)|(?:src|href)="\/(?!\/)|^\s+link: \//m
  const offenders = []
  for (const file of files) {
    if (absolute.test(await readFile(new URL(file, root), 'utf8'))) offenders.push(file)
  }
  assert.deepEqual(offenders, [])
})

test('every page names the docs release and the SDK version it documents', () => {
  assert.equal(releaseLine('1.2.0', '0.9.0'), 'These pages are release 1.2.0 of the developer docs, for @hypersona-org/sdk 0.9.0.')
  assert.equal(releaseLine('v1.2.0', '0.9.0'), 'These pages are release 1.2.0 of the developer docs, for @hypersona-org/sdk 0.9.0.')
  assert.equal(releaseLine(undefined, '0.9.0'), 'These pages document unreleased work on main, for @hypersona-org/sdk 0.9.0.')
  assert.equal(releaseLine('main', undefined), 'These pages document unreleased work on main.')
})

test('copies the agent skill from the SDK package into the built site', async () => {
  const { mkdtemp, readFile, rm } = await import('node:fs/promises')
  const { tmpdir } = await import('node:os')
  const { join } = await import('node:path')
  const { pathToFileURL } = await import('node:url')
  const out = await mkdtemp(join(tmpdir(), 'docs-dist-'))
  try {
    await agentSkill().hooks['astro:build:done']({ dir: pathToFileURL(`${out}/`) })
    const shipped = await readFile(new URL('../node_modules/@hypersona-org/sdk/skills/hypersona/SKILL.md', import.meta.url), 'utf8')
    assert.equal(await readFile(join(out, 'skill', 'SKILL.md'), 'utf8'), shipped)
    assert.ok((await readFile(join(out, 'skill', 'examples', 'connect.html'), 'utf8')).length > 0)
    const shapes = await readFile(new URL('../node_modules/@hypersona-org/sdk/skills/hypersona-shapes/SKILL.md', import.meta.url), 'utf8')
    assert.equal(await readFile(join(out, 'skills', 'hypersona-shapes', 'SKILL.md'), 'utf8'), shapes)
    assert.equal(await readFile(join(out, 'skills', 'hypersona', 'SKILL.md'), 'utf8'), shipped)
    // npx skills add reads the discovery index and checks each archive against its digest.
    const { createHash } = await import('node:crypto')
    const { gunzipSync } = await import('node:zlib')
    const index = JSON.parse(await readFile(join(out, '.well-known', 'agent-skills', 'index.json'), 'utf8'))
    assert.equal(index.$schema, 'https://schemas.agentskills.io/discovery/0.2.0/schema.json')
    assert.deepEqual(index.skills.map((skill: { name: string }) => skill.name), ['hypersona', 'hypersona-shapes'])
    for (const skill of index.skills) {
      assert.equal(skill.type, 'archive')
      const archive = await readFile(join(out, '.well-known', 'agent-skills', skill.url))
      assert.equal(skill.digest, `sha256:${createHash('sha256').update(archive).digest('hex')}`)
      const tar = gunzipSync(archive)
      assert.equal(tar.subarray(0, 8).toString(), 'SKILL.md')
    }
    const again = await mkdtemp(join(tmpdir(), 'docs-dist-'))
    await agentSkill().hooks['astro:build:done']({ dir: pathToFileURL(`${again}/`) })
    assert.equal(await readFile(join(again, '.well-known', 'agent-skills', 'index.json'), 'utf8'), await readFile(join(out, '.well-known', 'agent-skills', 'index.json'), 'utf8'))
    await rm(again, { recursive: true, force: true })
  } finally {
    await rm(out, { recursive: true, force: true })
  }
})

test('every page carries the security policy, and Pages runs no Jekyll', async () => {
  const { readFile } = await import('node:fs/promises')
  assert.deepEqual(starlightOptions.head[0], { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CONTENT_SECURITY_POLICY } })
  assert.equal(starlightOptions.head.filter(entry => 'http-equiv' in entry.attrs).length, 1)
  assert.match(CONTENT_SECURITY_POLICY, /^default-src 'self'; /)
  assert.doesNotMatch(CONTENT_SECURITY_POLICY, /https?:/, 'nothing loads from another site')
  // Without .nojekyll, Pages runs Jekyll, which drops folders that start with a dot: /.well-known/agent-skills/.
  assert.equal(await readFile(new URL('../public/.nojekyll', import.meta.url), 'utf8'), '')
})

test('a shared link shows the 1200 by 630 picture, at an absolute address (THU-949)', async () => {
  const { readFile } = await import('node:fs/promises')
  const meta = Object.fromEntries(starlightOptions.head.map(entry => [entry.attrs.property ?? entry.attrs.name ?? '', entry.attrs.content]))
  assert.equal(meta['og:image'], 'https://developer.hypersona.org/share.png')
  assert.equal(meta['twitter:image'], meta['og:image'])
  assert.equal(meta['og:image:width'], '1200')
  assert.equal(meta['og:image:height'], '630')
  const png = await readFile(new URL('../public/share.png', import.meta.url))
  assert.equal(png.readUInt32BE(16), 1200)
  assert.equal(png.readUInt32BE(20), 630)
})

test('serves the Connect glyphs of the SDK release it documents', async () => {
  const { readFile } = await import('node:fs/promises')
  for (const file of ['connect-glyph-brand.svg', 'connect-glyph-surface.svg']) {
    assert.equal(
      await readFile(new URL(`../public/brand/${file}`, import.meta.url), 'utf8'),
      await readFile(new URL(`../node_modules/@hypersona-org/sdk/assets/${file}`, import.meta.url), 'utf8'),
      `public/brand/${file} differs from the SDK package's assets/${file}`,
    )
  }
})

test('the Pages upload keeps the dot folders the site serves', async () => {
  const { readFile, stat } = await import('node:fs/promises')
  const workflow = await readFile(new URL('../.github/workflows/pages.yml', import.meta.url), 'utf8')
  const upload = workflow.slice(workflow.indexOf('actions/upload-pages-artifact@'))
  assert.match(upload.slice(0, upload.indexOf('\n\n')), /include-hidden-files: true/, 'upload-pages-artifact leaves out .well-known and .nojekyll unless include-hidden-files is true')
  assert.ok((await stat(new URL('../public/.nojekyll', import.meta.url))).isFile())
})

test('shows the shape feature table of the SDK release it documents', async () => {
  const { readFile } = await import('node:fs/promises')
  const block = (text: string) => {
    const match = /<!-- generated:typegen-shape-features -->\n([\s\S]*?)<!-- \/generated:typegen-shape-features -->/.exec(text)
    assert.ok(match, 'no generated:typegen-shape-features block')
    return match[1]
  }
  assert.equal(
    block(await readFile(new URL('../src/content/docs/reference/typescript-sdk.md', import.meta.url), 'utf8')),
    block(await readFile(new URL('../node_modules/@hypersona-org/sdk/SHAPE-FEATURES.md', import.meta.url), 'utf8')),
    'the table on reference/typescript-sdk.md differs from SHAPE-FEATURES.md in the SDK package: copy the block from the package',
  )
})

test('names the TanStack DB version the SDK release it documents asks for', async () => {
  const { readFile } = await import('node:fs/promises')
  const { peerDependencies } = JSON.parse(await readFile(new URL('../node_modules/@hypersona-org/sdk/package.json', import.meta.url), 'utf8'))
  const page = await readFile(new URL('../src/content/docs/reference/typescript-sdk.md', import.meta.url), 'utf8')
  const named = [...page.matchAll(/\b1\.0\.0-rc\.[\d.]*\d/g)].map(match => match[0])
  assert.deepEqual(named, [peerDependencies['@tanstack/db']], 'reference/typescript-sdk.md must name the one version of @tanstack/db that installs with this SDK')
})

test('reads the LWS conformance report the build carries, and builds without one', async () => {
  const { fileURLToPath } = await import('node:url')
  const { mkdtemp, rm } = await import('node:fs/promises')
  const { tmpdir } = await import('node:os')
  const { join } = await import('node:path')
  const report = await readConformance(fileURLToPath(new URL('./fixtures/conformance/', import.meta.url)))
  assert.ok(report)
  assert.equal(report.conformant, true)
  assert.equal(report.commit, 'd31ed955a0c114be10c11e6dde8fed888f7d93a1')
  assert.deepEqual([report.tests, report.passed, report.failed, report.cantTell, report.inapplicable], [4, 2, 0, 0, 2])
  assert.deepEqual(report.levels.map((level: { level: string }) => level.level), ['MUST', 'SHOULD'])
  // Modules in reading order, discovery before containers; a module the page does not know keeps its id, last.
  assert.deepEqual(report.areas.map((area: { label: string }) => area.label), [
    'Discovery and the storage description',
    'Containers',
    'Moving resources',
    'future/module',
  ])
  assert.equal(report.areas[2].inapplicable, 1)
  const empty = await mkdtemp(join(tmpdir(), 'docs-conformance-'))
  try {
    assert.equal(await readConformance(empty), undefined)
  } finally {
    await rm(empty, { recursive: true, force: true })
  }
})

test('publishes the report files beside the page and never one that holds a token', async () => {
  const { fileURLToPath } = await import('node:url')
  const { mkdtemp, readdir, rm, writeFile } = await import('node:fs/promises')
  const { tmpdir } = await import('node:os')
  const { join } = await import('node:path')
  const out = await mkdtemp(join(tmpdir(), 'docs-dist-'))
  try {
    const copied = await publishReport(fileURLToPath(new URL('./fixtures/conformance/', import.meta.url)), join(out, 'reference', 'lws-conformance'))
    assert.deepEqual(copied, ['report.html', 'report.json', 'earl.ttl'])
    assert.deepEqual((await readdir(join(out, 'reference', 'lws-conformance'))).sort(), ['earl.ttl', 'report.html', 'report.json'])
    assert.deepEqual(await publishReport(join(out, 'nothing-here'), join(out, 'none')), [])
    const leaky = join(out, 'leaky')
    await (await import('node:fs/promises')).mkdir(leaky)
    await writeFile(join(leaky, 'report.html'), 'Authorization: Bearer eyJhbGciOiJFUzI1NiJ9.eyJzdWIiOiJ4eXp6eSJ9.c2ln')
    await assert.rejects(publishReport(leaky, join(out, 'leaked')), /token or a key/)
    assert.throws(() => assertNoSecrets('report.json', 'key hs_0123456789abcdefABCDEF'), /token or a key/)
    assert.doesNotThrow(() => assertNoSecrets('report.html', '"publicKeyJwk":{"kty":"EC"} hs_... Bearer realm'))
  } finally {
    await rm(out, { recursive: true, force: true })
  }
})

test('the setup prompt links only to pages and files this site serves, and its page shows the same file', async () => {
  const { readFile, access } = await import('node:fs/promises')
  const prompt = await readFile(new URL('../public/prompts/setup.md', import.meta.url), 'utf8')
  const links = [...prompt.matchAll(/https:\/\/developer\.hypersona\.org(\/[^\s)`]*)/g)].map(match => match[1].replace(/\.$/, ''))
  assert.ok(links.length > 0)
  for (const path of links) {
    if (path === '/skill/SKILL.md') await access(new URL('../node_modules/@hypersona-org/sdk/skills/hypersona/SKILL.md', import.meta.url))
    else if (path.startsWith('/skills/')) await access(new URL(`../node_modules/@hypersona-org/sdk${path}`, import.meta.url))
    else if (path === '/prompts/setup.md') continue
    else await access(new URL(`../src/content/docs${path.replace(/\/$/, '')}.md`, import.meta.url))
  }
  const page = await readFile(new URL('../src/content/docs/start/prompt.mdx', import.meta.url), 'utf8')
  assert.match(page, /import setup from '\.\.\/\.\.\/\.\.\/\.\.\/public\/prompts\/setup\.md\?raw'/)
  assert.match(page, /<Code code=\{setup\}/)
  assert.match(page, /read https:\/\/developer\.hypersona\.org\/prompts\/setup\.md and follow it/)
})
