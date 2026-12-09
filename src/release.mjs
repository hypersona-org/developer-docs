/** The line every page shows about the release it documents. `release` is a version such as 4.1.0, or unset. */
export function releaseLine(release) {
  const version = (release || '').trim().replace(/^v/, '')
  return /^\d+\.\d+\.\d+$/.test(version)
    ? `These pages document Hypersona ${version}.`
    : 'These pages document unreleased code on main.'
}
