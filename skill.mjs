import { createHash } from 'node:crypto'
import { cp, mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join, relative, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { gzipSync } from 'node:zlib'

/**
 * The skills the installed SDK package ships, `node_modules/@hypersona-org/sdk/skills/{name}/`: the app skill `hypersona`
 * and the shape skill. package.json pins the SDK version, so the site serves the skills of that release.
 */
export const skillsSource = new URL('./node_modules/@hypersona-org/sdk/skills/', import.meta.url)

/** The app skill, also served at `/skill/` (its address since THU-583). */
export const skillSource = new URL('hypersona/', skillsSource)

/** The Agent Skills discovery index format (agentskills.io), which `npx skills add <site>` reads. */
export const DISCOVERY_SCHEMA = 'https://schemas.agentskills.io/discovery/0.2.0/schema.json'

/**
 * Copies the skills from the SDK package into the built site, each at `/skills/{name}/SKILL.md`, so an agent that reads a
 * URL finds the same files `npm install @hypersona-org/sdk` puts in `node_modules/@hypersona-org/sdk/skills/`. The app
 * skill is also at `/skill/SKILL.md` with its examples under `/skill/examples/`, its address since THU-583. The copy is
 * made on every build and never edited here.
 * It also publishes every skill at `/.well-known/agent-skills/index.json`, one `.tar.gz` per skill with its sha256
 * digest, so `npx skills add https://developer.hypersona.org` installs them into any coding agent.
 * GitHub Pages types them by extension: `.md`, `.json` and `.tar.gz` as text, JSON and gzip.
 */
export function agentSkill() {
  return {
    name: 'hypersona-agent-skill',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        await cp(fileURLToPath(skillSource), fileURLToPath(new URL('skill/', dir)), { recursive: true })
        await cp(fileURLToPath(skillsSource), fileURLToPath(new URL('skills/', dir)), { recursive: true })
        await wellKnownSkills(fileURLToPath(new URL('.well-known/agent-skills/', dir)))
      },
    },
  }
}

/** Every skill folder the SDK package ships, `skills/{name}/`. */
async function skillFolders() {
  const entries = await readdir(skillsSource, { withFileTypes: true })
  return entries.filter(entry => entry.isDirectory()).map(entry => fileURLToPath(new URL(`${entry.name}/`, skillsSource)))
}

/** Writes the discovery index and one archive per skill into `out`. */
export async function wellKnownSkills(out) {
  await mkdir(out, { recursive: true })
  const skills = []
  for (const folder of await skillFolders()) {
    const files = await filesIn(folder)
    const skillMd = files.find(file => file.path === 'SKILL.md')
    if (!skillMd) throw new Error(`No SKILL.md in ${folder}`)
    const { name, description } = frontmatter(skillMd.content.toString('utf8'))
    const archive = tarGz(files)
    await writeFile(join(out, `${name}.tar.gz`), archive)
    skills.push({ name, type: 'archive', description, url: `${name}.tar.gz`, digest: `sha256:${createHash('sha256').update(archive).digest('hex')}` })
  }
  skills.sort((a, b) => a.name.localeCompare(b.name))
  await writeFile(join(out, 'index.json'), `${JSON.stringify({ $schema: DISCOVERY_SCHEMA, skills }, null, 2)}\n`)
  return skills
}

async function filesIn(folder) {
  const entries = await readdir(folder, { recursive: true, withFileTypes: true })
  const files = await Promise.all(entries.filter(entry => entry.isFile()).map(async entry => {
    const full = join(entry.parentPath, entry.name)
    return { path: relative(folder, full).split(sep).join('/'), content: await readFile(full) }
  }))
  return files.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0))
}

/** The `name` and `description` lines of a skill's frontmatter, which the Agent Skills format requires. */
export function frontmatter(text) {
  const block = /^---\n([\s\S]*?)\n---\n/.exec(text)?.[1] ?? ''
  const field = key => new RegExp(`^${key}: (.+)$`, 'm').exec(block)?.[1]?.trim()
  const name = field('name')
  const description = field('description')
  if (!name || !description) throw new Error('A skill needs a name and a description in its frontmatter')
  return { name, description }
}

/**
 * A gzipped ustar archive of the files, at the archive root. Byte for byte the same on every build (no times, owners
 * or modes beyond 0644), so the digest in the index only changes when a skill does.
 */
export function tarGz(files) {
  const blocks = []
  for (const { path, content } of files) {
    if (Buffer.byteLength(path) > 100) throw new Error(`Path too long for the archive: ${path}`)
    const header = Buffer.alloc(512)
    header.write(path, 0, 100, 'utf8')
    header.write('0000644\0', 100)
    header.write('0000000\0', 108)
    header.write('0000000\0', 116)
    header.write(`${content.length.toString(8).padStart(11, '0')}\0`, 124)
    header.write('00000000000\0', 136)
    header.write('        ', 148)
    header.write('0', 156)
    header.write('ustar\0', 257)
    header.write('00', 263)
    const sum = header.reduce((total, byte) => total + byte, 0)
    header.write(`${sum.toString(8).padStart(6, '0')}\0 `, 148)
    blocks.push(header, content, Buffer.alloc((512 - (content.length % 512)) % 512))
  }
  blocks.push(Buffer.alloc(1024))
  return gzipSync(Buffer.concat(blocks), { level: 9 })
}
