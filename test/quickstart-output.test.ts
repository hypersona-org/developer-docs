import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { createServer } from 'node:http'
import type { AddressInfo } from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test, type TestContext } from 'node:test'
import { fileURLToPath } from 'node:url'

// The Quickstart prints what `npm run dev` writes before Vite starts. This runs the same command of the pinned SDK, in a
// folder with the manifest the walkthrough shows, and compares. ShapeHub is a small server here, so no network is used.

const docs = fileURLToPath(new URL('..', import.meta.url))
const command = join(docs, 'node_modules/@hypersona-org/sdk/dist/hypersona-bin.js')
const page = (path: string) => readFileSync(join(docs, 'src/content/docs', path), 'utf8')

/** The first code block of a language after a line that holds `after`. */
function block(text: string, after: string, language: string): string {
  const from = text.indexOf(after)
  assert.notEqual(from, -1, `the page no longer says "${after}"`)
  const found = new RegExp(`^\`\`\`${language}\\n([\\s\\S]*?)^\`\`\``, 'm').exec(text.slice(from))
  assert.ok(found, `no ${language} block after "${after}"`)
  return found[1]!.trimEnd()
}

/** A ShapeHub that serves the schema and the context of one version of the to-do. */
async function shapeHub(t: TestContext, version: string): Promise<string> {
  const files: Record<string, object> = {
    'Todo.schema.json': { title: 'Todo', type: 'object', properties: { '@type': { const: 'Todo' }, name: { type: 'string' } }, required: ['name'] },
    'Todo.context.jsonld': { '@context': { Todo: { '@id': 'https://schema.org/Action', '@context': { name: 'https://schema.org/name' } } } },
  }
  const server = createServer((request, response) => {
    const file = Object.keys(files).find(name => request.url === `/shapes/todo/${version}/${name}`)
    response.writeHead(file ? 200 : 404, { 'Content-Type': 'application/json' })
    response.end(JSON.stringify(file ? files[file] : {}))
  })
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  return `http://127.0.0.1:${(server.address() as AddressInfo).port}`
}

test('the Quickstart shows what the pinned SDK prints before Vite starts', async (t) => {
  const shown = block(page('start/quickstart.md'), 'Before Vite starts', 'text')
  const manifest = block(page('learn/todo-app-code.md'), '`hypersona.json` names the shared packa', 'json')
  const { todo } = (JSON.parse(manifest) as { dependencies: { todo: { package: string, version: string } } }).dependencies
  const version = /todo@(\d+\.\d+\.\d+)#Todo/.exec(shown)?.[1]
  assert.ok(version, 'the output names no version of the to-do')

  const folder = mkdtempSync(join(tmpdir(), 'quickstart-'))
  t.after(() => rmSync(folder, { recursive: true }))
  writeFileSync(join(folder, 'hypersona.json'), manifest)
  // The lock file of the To-do app, which pins the version the page names.
  writeFileSync(join(folder, 'hypersona.lock.json'), JSON.stringify({ lockVersion: 1, dependencies: { todo: { ...todo, resolved: `${todo.package}@${version}` } } }))

  const base = await shapeHub(t, version)
  const run = spawn(process.execPath, [command, 'shapes', 'pull', '--base', base], { cwd: folder, env: { PATH: process.env.PATH } })
  let printed = ''
  run.stdout.on('data', (part: Buffer) => { printed += part.toString() })
  run.stderr.on('data', (part: Buffer) => { printed += part.toString() })
  const code = await new Promise(resolve => run.on('close', resolve))

  assert.equal(code, 0, printed)
  // The first line ends with how long it took, which differs each time and is not on the page.
  assert.equal(printed.trimEnd().replace(/ {2}\d+(?:\.\d+)? ?m?s$/m, ''), shown)
})
