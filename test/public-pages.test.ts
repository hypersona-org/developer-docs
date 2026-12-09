import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

// The developer site is public, and the server's repository is not. These checks keep the project's inside out of
// what the site renders: page text, titles and descriptions, the generated SDK reference and the skills it serves.
// Frontmatter evidence (`verified:`) is never rendered, so it may name commits, tests and tickets.

const docs = fileURLToPath(new URL('..', import.meta.url))
const pages = join(docs, 'src/content/docs')
const skills = join(docs, 'node_modules/@hypersona-org/sdk/skills')

/** What a public page must not print, with the reason a reviewer reads when the check fails. */
export const LEAKS: ReadonlyArray<[RegExp, string]> = [
  [/\bhypersona-app\b/, 'names the private server repository'],
  [/\bthundr-be\//, 'names a private repository of the thundr-be organisation'],
  [/github\.com\/thundr-be\b/, 'links into the private thundr-be organisation'],
  [/\bTHU-\d+\b/, 'names a Linear ticket, which readers cannot open'],
  [/\b(?:pull request|PR) #?\d+\b/i, 'names a pull request of a private repository'],
  [/\bhypersona:8080\b/, 'prints the address of the CI test server'],
  [/\blocalhost:8080\b/, 'prints the address of a local server, which public readers do not run'],
  [/\bdocs\/engineering\b/, 'points at the private engineering documentation'],
  [/\bdocs\/plans\b/, 'points at private plans'],
]

/** Flowchart node ids Mermaid reads as keywords: a diagram that uses one fails to render. */
const MERMAID_KEYWORDS = new Set([
  'call', 'click', 'class', 'classDef', 'default', 'direction', 'end', 'flowchart', 'graph', 'href', 'interpolate',
  'linkStyle', 'style', 'subgraph',
])

function files(dir: string, extensions: string[]): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name)
    if (entry.isDirectory()) return files(path, extensions)
    return extensions.some(extension => entry.name.endsWith(extension)) ? [path] : []
  })
}

/** The page as it renders: the frontmatter without its `verified:` block, and the body. */
export function rendered(source: string): string {
  const match = /^---\n([\s\S]*?)\n---\n/.exec(source)
  if (!match) return source
  const kept: string[] = []
  let inVerified = false
  for (const line of match[1].split('\n')) {
    if (/^verified:/.test(line)) inVerified = true
    else if (/^\S/.test(line)) inVerified = false
    if (!inVerified) kept.push(line)
  }
  return `${kept.join('\n')}\n${source.slice(match[0].length)}`
}

/** Each problem in one text, as `line: reason (match)`. */
export function leaks(text: string): string[] {
  return text.split('\n').flatMap((line, index) =>
    LEAKS.flatMap(([pattern, reason]) => {
      const found = pattern.exec(line)
      return found ? [`${index + 1}: ${reason} (${found[0]})`] : []
    }),
  )
}

/** Node ids in the flowcharts of a page that Mermaid would read as keywords. */
export function mermaidKeywordIds(text: string): string[] {
  const problems: string[] = []
  for (const block of text.matchAll(/```mermaid\n([\s\S]*?)```/g)) {
    const lines = block[1].split('\n')
    if (!/^\s*(flowchart|graph)\b/.test(lines[0] ?? '')) continue
    for (const line of lines.slice(1)) {
      // A node is an id at the start of a statement or after an arrow, followed by a shape, an arrow or the line end.
      for (const id of line.matchAll(/(?:^\s*|(?:-->|-\.->|==>|---)(?:\|[^|]*\|)?\s*)([A-Za-z][\w-]*)(?=\s*(?:[[({>]|-->|-\.->|==>|---|$))/g)) {
        if (MERMAID_KEYWORDS.has(id[1]) && !/^\s*(end|subgraph|direction|style|classDef|class|linkStyle|click)\b/.test(line)) {
          problems.push(`${id[1]} in "${line.trim()}"`)
        }
      }
    }
  }
  return problems
}

test('finds what a public page must not print', () => {
  assert.deepEqual(leaks('Clone thundr-be/hypersona-app'), [
    '1: names the private server repository (hypersona-app)',
    '1: names a private repository of the thundr-be organisation (thundr-be/)',
  ])
  assert.equal(leaks('Fixed in PR 812 (THU-860)').length, 2)
  assert.deepEqual(leaks('The report names http://hypersona:8080'), ['1: prints the address of the CI test server (hypersona:8080)'])
  assert.deepEqual(leaks('Open https://app.hypersona.org and the To-do app on hypersona-org.'), [])
})

test('reads the page as it renders, without the evidence', () => {
  const page = '---\ntitle: "A page"\nverified:\n  commit: abc\n  evidence: "Ran in PR 812 (THU-860)"\nmode: how-to\n---\n\nBody\n'
  assert.equal(rendered(page), 'title: "A page"\nmode: how-to\n\nBody\n')
  assert.deepEqual(leaks(rendered(page)), [])
})

test('finds a Mermaid keyword used as a node id', () => {
  assert.deepEqual(mermaidKeywordIds('```mermaid\nflowchart LR\n  client --> call[Request]\n  call -->|401| meta\n```'), [
    'call in "client --> call[Request]"',
    'call in "call -->|401| meta"',
  ])
  assert.deepEqual(mermaidKeywordIds('```mermaid\nflowchart LR\n  subgraph store[A store]\n    todo[To-do]\n  end\n```'), [])
})

test('no public page leaks the project\'s inside', () => {
  const problems = files(pages, ['.md', '.mdx']).flatMap(path =>
    leaks(rendered(readFileSync(path, 'utf8'))).map(problem => `${relative(docs, path)}:${problem}`),
  )
  assert.deepEqual(problems, [])
})

test('no skill the site serves leaks the project\'s inside', () => {
  const problems = files(skills, ['.md']).flatMap(path =>
    leaks(readFileSync(path, 'utf8')).map(problem => `${relative(docs, path)}:${problem}`),
  )
  assert.deepEqual(problems, [])
})

test('no diagram uses a Mermaid keyword as a node id', () => {
  const problems = files(pages, ['.md', '.mdx']).flatMap(path =>
    mermaidKeywordIds(readFileSync(path, 'utf8')).map(problem => `${relative(docs, path)}: ${problem}`),
  )
  assert.deepEqual(problems, [])
})
