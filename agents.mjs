import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

/**
 * The site in a form coding agents and models read without a browser (llmstxt.org):
 *
 * - `/llms.txt` lists every published page with its title, its description and the address of its Markdown form.
 * - Every page is also served as Markdown: `/apps/connect/` at `/apps/connect.md`, the home page at `/index.md`.
 * - `/robots.txt` lets every crawler read the site, AI crawlers included, and names the sitemap.
 *
 * The Markdown form is the page's own source without its frontmatter: the frontmatter holds evidence that is never
 * rendered and may name private things, so only the title and the description are taken from it. Links between pages
 * are written out in full and point at the Markdown form, so a reader that follows one stays in Markdown.
 */
export const pagesSource = new URL('./src/content/docs/', import.meta.url)

/** The sections of `/llms.txt`, in reading order, by the first part of a page's address. */
export const SECTIONS = [
  ['Start', ['', 'start']],
  ['Understand the model', ['understand', 'how-it-works', 'security']],
  ['Learn by building', ['learn']],
  ['Apps', ['apps', 'patterns', 'how-to']],
  ['Agents', ['agents']],
  ['Shapes', ['shapes']],
  ['Reference', ['reference']],
]
/** The generated TypeScript reference: many small pages, listed last under the heading llms.txt keeps for what a reader may skip. */
const OPTIONAL = 'reference/api'

/** The frontmatter's `title` and `description`, whether the page is a draft, and the body. */
export function readPage(source) {
  const match = /^---\n([\s\S]*?)\n---\n?/.exec(source)
  const front = match ? match[1] : ''
  const field = (name) => {
    const found = new RegExp(`^${name}:[ \\t]*(.*)$`, 'm').exec(front)
    if (!found) return ''
    const value = found[1].trim()
    if (/^".*"$/.test(value)) return JSON.parse(value)
    return /^'.*'$/.test(value) ? value.slice(1, -1).replaceAll("''", "'") : value
  }
  return { title: field('title'), description: field('description'), draft: /^draft:[ \t]*true[ \t]*$/m.test(front), body: match ? source.slice(match[0].length) : source }
}

/** The page's address under the site, from its file under the pages folder: `apps/connect.md` is `apps/connect/`. */
export function routeOf(file) {
  // Starlight serves a page under its file's name in lower case.
  const path = file.split(sep).join('/').replace(/\.mdx?$/, '').toLowerCase()
  if (path === 'index') return ''
  return `${path.endsWith('/index') ? path.slice(0, -'/index'.length) : path}/`
}

/** The address of a page's Markdown form: `apps/connect/` is `apps/connect.md`, the home page `index.md`. */
export function markdownPath(route) {
  return route === '' ? 'index.md' : `${route.slice(0, -1)}.md`
}

/**
 * The body as plain Markdown. MDX imports and component tags go: they mean nothing outside the site. A link to
 * another page of the site is written out in full, to that page's Markdown form. Text inside code fences stays as it is.
 */
export function plainMarkdown(body, route, home) {
  const from = new URL(route, home)
  let fenced = false
  const lines = body.split('\n').flatMap((line) => {
    if (/^\s*(```|~~~)/.test(line)) {
      fenced = !fenced
      return [line]
    }
    if (fenced) return [line]
    if (/^import [^'"]+ from ['"][^'"]+['"];?$/.test(line.trim()) || /^<[A-Z][^>]*\/>$/.test(line.trim())) return []
    return [line.replace(/(\]\()([^)\s]+)(\))/g, (whole, open, target, close) => {
      if (/^(?:[a-z][a-z0-9+.-]*:|#|\/\/)/i.test(target)) return whole
      const to = new URL(target, from)
      if (to.origin !== home.origin || !to.pathname.startsWith(home.pathname)) return whole
      const inside = to.pathname.slice(home.pathname.length)
      const page = inside === '' || inside.endsWith('/') ? markdownPath(inside) : inside
      return `${open}${new URL(page, home).href}${to.hash}${close}`
    })]
  })
  return lines.join('\n').replace(/^\n+/, '')
}

/** One page as the Markdown file the site serves: its title, its description, its body. */
export function markdownPage(page, home) {
  const head = `# ${page.title}\n\n${page.description === '' ? '' : `> ${page.description}\n\n`}`
  return `${head}${plainMarkdown(page.body, page.route, home)}`.replace(/\s*$/, '\n')
}

/** `/llms.txt`: the site in one list. `pages` are `{ route, title, description }`. */
export function llmsText(pages, home) {
  const line = (page) => `- [${page.title}](${new URL(markdownPath(page.route), home).href})${page.description === '' ? '' : `: ${page.description}`}`
  const sorted = [...pages].sort((a, b) => a.route.localeCompare(b.route))
  const optional = sorted.filter((page) => page.route.startsWith(`${OPTIONAL}/`))
  const main = sorted.filter((page) => !optional.includes(page))
  const first = (page) => page.route.split('/')[0]
  const placed = new Set()
  const out = [
    '# Hypersona for developers',
    '',
    '> Hypersona is a hosted store for each person\'s own typed data. Apps read and write it over W3C Linked Web Storage with the TypeScript SDK, agents over MCP, under grants the person controls. These pages are the guides and the reference for building on it.',
    '',
    'Every page is also served as Markdown: put `.md` in place of the last `/` of its address. The service itself is at https://app.hypersona.org.',
  ]
  for (const [heading, firsts] of SECTIONS) {
    const here = main.filter((page) => firsts.includes(first(page)))
    if (here.length === 0) continue
    for (const page of here) placed.add(page)
    out.push('', `## ${heading}`, '', ...here.map(line))
  }
  const rest = main.filter((page) => !placed.has(page))
  if (rest.length > 0) out.push('', '## More', '', ...rest.map(line))
  if (optional.length > 0) out.push('', '## Optional', '', ...optional.map(line))
  return `${out.join('\n')}\n`
}

export function robotsText(home) {
  return `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', home).href}\n`
}

async function sources(dir) {
  const entries = await readdir(dir, { withFileTypes: true })
  const found = await Promise.all(entries.map((entry) => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return sources(path)
    return /\.mdx?$/.test(entry.name) ? [path] : []
  }))
  return found.flat()
}

/** Every published page of the site, read from its source. */
export async function publishedPages(dir = fileURLToPath(pagesSource)) {
  const pages = await Promise.all((await sources(dir)).map(async (path) => ({ ...readPage(await readFile(path, 'utf8')), route: routeOf(relative(dir, path)) })))
  return pages.filter((page) => !page.draft)
}

/** Writes `/llms.txt`, `/robots.txt` and the Markdown form of every page into the built site. */
export function agentDocs() {
  let home
  return {
    name: 'hypersona-agent-docs',
    hooks: {
      'astro:config:done': ({ config }) => {
        home = new URL(config.base.replace(/\/?$/, '/'), config.site)
      },
      'astro:build:done': async ({ dir }) => {
        const out = fileURLToPath(dir)
        const pages = await publishedPages()
        for (const page of pages) {
          const file = join(out, markdownPath(page.route))
          await mkdir(dirname(file), { recursive: true })
          await writeFile(file, markdownPage(page, home))
        }
        await writeFile(join(out, 'llms.txt'), llmsText(pages, home))
        await writeFile(join(out, 'robots.txt'), robotsText(home))
      },
    },
  }
}
