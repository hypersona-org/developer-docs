import assert from 'node:assert/strict'
import { mkdtempSync, readFileSync, existsSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { pathToFileURL } from 'node:url'
import { agentDocs, llmsText, markdownPage, markdownPath, plainMarkdown, publishedPages, readPage, robotsText, routeOf } from '../agents.mjs'
import { leaks } from './public-pages.test.ts'

// What coding agents and models read: /llms.txt, every page as Markdown, /robots.txt.

const home = new URL('https://developer.hypersona.org/')

test('reads the title and the description of a page and nothing else of its frontmatter', () => {
  const page = readPage('---\ntitle: "Connect: sign in"\ndescription: \'It\'\'s short\'\nverified:\n  - ran: THU-1 in hypersona-app\n---\n\nBody [x](../y/).\n')
  assert.equal(page.title, 'Connect: sign in')
  assert.equal(page.description, "It's short")
  assert.equal(page.draft, false)
  assert.equal(page.body, '\nBody [x](../y/).\n')
  assert.equal(readPage('---\ntitle: Plain\ndraft: true\n---\nText').draft, true)
  assert.deepEqual(readPage('No frontmatter'), { title: '', description: '', draft: false, body: 'No frontmatter' })
})

test('names a page and its Markdown form after its file', () => {
  assert.equal(routeOf('index.mdx'), '')
  assert.equal(routeOf('shapes/index.md'), 'shapes/')
  assert.equal(routeOf('apps/connect.md'), 'apps/connect/')
  assert.equal(routeOf('reference/api/interfaces/ClientOptions.md'), 'reference/api/interfaces/clientoptions/')
  assert.equal(markdownPath(''), 'index.md')
  assert.equal(markdownPath('shapes/'), 'shapes.md')
  assert.equal(markdownPath('apps/connect/'), 'apps/connect.md')
})

test('writes links between pages out in full, to the Markdown form', () => {
  const body = [
    "import { Code } from '@astrojs/starlight/components'",
    '',
    'See [Connect](../connect/), [grants](../../understand/grants/#revoke), [home](../../) and [here](#below).',
    'A [file](../../prompts/setup.md), [mail](mailto:support@hypersona.org) and [out](https://example.org/a/).',
    '<Code code={setup} lang="markdown" />',
    '```md',
    'import x from "y"',
    '[kept](../connect/)',
    '```',
  ].join('\n')
  assert.equal(plainMarkdown(body, 'apps/read-and-write/', home), [
    'See [Connect](https://developer.hypersona.org/apps/connect.md), [grants](https://developer.hypersona.org/understand/grants.md#revoke), [home](https://developer.hypersona.org/index.md) and [here](#below).',
    'A [file](https://developer.hypersona.org/prompts/setup.md), [mail](mailto:support@hypersona.org) and [out](https://example.org/a/).',
    '```md',
    'import x from "y"',
    '[kept](../connect/)',
    '```',
  ].join('\n'))
})

test('leaves a link that climbs out of the site as it is', () => {
  const under = new URL('https://example.org/docs/')
  assert.equal(plainMarkdown('[up](../../other/)', 'a/', under), '[up](../../other/)')
  assert.equal(plainMarkdown('[in](../b/)', 'a/', under), '[in](https://example.org/docs/b.md)')
})

test('serves a page as its title, its description and its body', () => {
  assert.equal(markdownPage({ title: 'Connect', description: 'Sign a person in.', body: '\nText.\n\n', route: 'apps/connect/' }, home), '# Connect\n\n> Sign a person in.\n\nText.\n')
  assert.equal(markdownPage({ title: 'Bare', description: '', body: 'Text.', route: 'bare/' }, home), '# Bare\n\nText.\n')
})

test('lists the pages by section, the generated reference last', () => {
  const text = llmsText([
    { route: 'reference/api/classes/client/', title: 'Client', description: '' },
    { route: 'reference/lws/', title: 'LWS', description: 'Paths and verbs.' },
    { route: 'apps/connect/', title: 'Connect', description: 'Sign a person in.' },
    { route: '', title: 'Hypersona', description: 'Start here.' },
    { route: 'legal/', title: 'Odd one', description: '' },
  ], home)
  assert.match(text, /^# Hypersona for developers\n\n> /)
  const headings = [...text.matchAll(/^## (.+)$/gm)].map(found => found[1])
  assert.deepEqual(headings, ['Start', 'Apps', 'Reference', 'More', 'Optional'])
  assert.ok(text.includes('- [Hypersona](https://developer.hypersona.org/index.md): Start here.'))
  assert.ok(text.includes('- [Connect](https://developer.hypersona.org/apps/connect.md): Sign a person in.'))
  assert.ok(text.includes('## More\n\n- [Odd one](https://developer.hypersona.org/legal.md)\n'))
  assert.ok(text.endsWith('## Optional\n\n- [Client](https://developer.hypersona.org/reference/api/classes/client.md)\n'))
  assert.equal(llmsText([], home).includes('##'), false)
})

test('lets every crawler read the site', () => {
  assert.equal(robotsText(home), 'User-agent: *\nAllow: /\n\nSitemap: https://developer.hypersona.org/sitemap-index.xml\n')
})

test('the Markdown form of every published page keeps the inside out and every link whole', async () => {
  const pages = await publishedPages()
  assert.ok(pages.length > 50)
  const routes = new Set(pages.map(page => markdownPath(page.route)))
  const problems: string[] = []
  for (const page of pages) {
    if (page.title === '') problems.push(`${page.route}: no title`)
    const text = markdownPage(page, home)
    for (const leak of leaks(text)) problems.push(`${page.route}:${leak}`)
    if (/^verified:/m.test(text)) problems.push(`${page.route}: prints its evidence`)
    for (const link of text.matchAll(/\]\(https:\/\/developer\.hypersona\.org\/([^)#\s]+\.md)/g)) {
      if (!routes.has(link[1]) && !link[1].startsWith('prompts/')) problems.push(`${page.route}: links to ${link[1]}, which no page serves`)
    }
  }
  assert.deepEqual(problems, [])
  assert.deepEqual(leaks(llmsText(pages, home)), [])
})

test('writes the files into the built site', async () => {
  const out = mkdtempSync(join(tmpdir(), 'agent-docs-'))
  const integration = agentDocs()
  assert.equal(integration.name, 'hypersona-agent-docs')
  integration.hooks['astro:config:done']({ config: { site: 'https://developer.hypersona.org', base: '/' } })
  await integration.hooks['astro:build:done']({ dir: pathToFileURL(`${out}/`) })
  assert.match(readFileSync(join(out, 'llms.txt'), 'utf8'), /^# Hypersona for developers/)
  assert.match(readFileSync(join(out, 'robots.txt'), 'utf8'), /^User-agent: \*/)
  assert.match(readFileSync(join(out, 'index.md'), 'utf8'), /^# /)
  assert.ok(existsSync(join(out, 'apps/connect.md')))
})
