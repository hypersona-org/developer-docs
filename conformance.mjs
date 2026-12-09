import { cp, mkdir, readFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

// The W3C Linked Web Storage conformance report on the developer site (THU-932). Every build on main runs Touchstone
// against the packaged server (lws-contrib/, .dagger/) and keeps the reports as the lws-contrib-report artifact. The
// Release workflow hands the report of the release commit's own build to the docs build, in docs/conformance/
// (gitignored): report.html, report.json and earl.ttl from Touchstone, and build.json naming the commit. A build without that folder (local, pull request) says no report is
// included.

/** Where the docs build reads the report from. DOCS_CONFORMANCE_DIR overrides it. */
export function conformanceDir() {
  return resolve(process.env.DOCS_CONFORMANCE_DIR || join(process.cwd(), 'conformance'))
}

/** The files the site serves next to the page, at /reference/lws-conformance/. */
export const PUBLISHED_FILES = ['report.html', 'report.json', 'earl.ttl']

/** The address of the page and of the files beside it, under the site's base. */
export const PUBLISHED_PATH = 'reference/lws-conformance/'

/** Touchstone's test modules in reading order, with the feature each one tests. A module not listed keeps its own id. */
export const AREAS = [
  ['core/discovery', 'Discovery and the storage description'],
  ['core/data_resources', 'Data resources'],
  ['core/containers', 'Containers'],
  ['core/conditional_requests', 'Conditional requests'],
  ['core/linksets', 'Linksets'],
  ['core/pagination', 'Container pagination'],
  ['core/storage_authorization', 'Authorization at the storage'],
  ['core/authorization_server', 'Authorization server and token exchange'],
  ['index/manifest', 'Type index and type search'],
  ['core/notifications', 'Notifications'],
  ['notifications/webhook/manifest', 'Webhook notifications'],
  ['core/moving', 'Moving resources'],
  ['core/access_grants', 'Access requests and grants'],
  ['auth/oidc/manifest', 'OpenID Connect authentication'],
  ['auth/cid/manifest', 'Controlled identifier authentication'],
  ['auth/saml/manifest', 'SAML authentication'],
]

const OUTCOMES = ['passed', 'failed', 'cantTell', 'inapplicable']

/**
 * Reads the report in `dir`. Returns undefined when there is no report.json, so a build without a report still
 * builds. A report.json that is there but does not parse, or has no run, fails the build.
 */
export async function readConformance(dir = conformanceDir()) {
  const json = await readOptional(join(dir, 'report.json'))
  if (json === undefined) return undefined
  const report = JSON.parse(json)
  if (!report?.run || !Array.isArray(report.tests)) throw new Error(`${dir}/report.json is not a Touchstone report`)
  const build = JSON.parse((await readOptional(join(dir, 'build.json'))) ?? '{}')
  const { run } = report
  return {
    startedAt: run.startedAt,
    commit: /^[0-9a-f]{40}$/.test(build.commit ?? '') ? build.commit : undefined,
    conformant: run.conformant === true,
    tests: run.tests,
    passed: run.passed,
    failed: run.failed,
    cantTell: run.cantTell,
    inapplicable: run.inapplicable,
    mustFailures: run.mustFailures,
    mustInapplicable: run.mustInapplicable,
    levels: (report.levels ?? []).map(({ level, total, covered, failed }) => ({ level, total, covered, failed })),
    areas: areas(report.tests),
  }
}

/** Counts the outcomes of each module's tests, modules in the order of AREAS, any others after them. */
export function areas(tests) {
  const byModule = new Map()
  for (const test of tests) {
    const module = String(test.id).split('#')[0]
    const counts = byModule.get(module) ?? Object.fromEntries(OUTCOMES.map(outcome => [outcome, 0]))
    if (OUTCOMES.includes(test.outcome)) counts[test.outcome] += 1
    byModule.set(module, counts)
  }
  const known = AREAS.filter(([module]) => byModule.has(module))
  const others = [...byModule.keys()].filter(module => !AREAS.some(([id]) => id === module)).sort()
  return [...known, ...others.map(module => [module, module])].map(([module, label]) => ({ module, label, ...byModule.get(module) }))
}

/** A signed token (a JWT) or a Hypersona API key. The reports must never carry one. */
const SECRET = /eyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.|\bhs_[A-Za-z0-9]{16,}/

/** Throws when `text` holds what looks like a token or a key. */
export function assertNoSecrets(name, text) {
  if (SECRET.test(text)) throw new Error(`${name} looks like it holds a token or a key; not publishing it`)
}

/**
 * Copies the report files into the built site beside the page, after checking none holds a token. Does nothing when
 * the build has no report.
 */
export function conformanceReport() {
  return {
    name: 'hypersona-conformance-report',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        await publishReport(conformanceDir(), fileURLToPath(new URL(PUBLISHED_PATH, dir)))
      },
    },
  }
}

/** Copies the report files from `from` to `to`. Returns the names copied. */
export async function publishReport(from, to) {
  const present = []
  for (const name of PUBLISHED_FILES) {
    const text = await readOptional(join(from, name))
    if (text === undefined) continue
    assertNoSecrets(name, text)
    present.push(name)
  }
  if (present.length === 0) return present
  await mkdir(to, { recursive: true })
  for (const name of present) await cp(join(from, name), join(to, name))
  return present
}

async function readOptional(path) {
  try {
    return await readFile(path, 'utf8')
  } catch (error) {
    if (error.code === 'ENOENT') return undefined
    throw error
  }
}
