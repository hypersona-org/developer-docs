/**
 * The line every page shows about the release it documents. `release` is the docs version such as 1.2.0, or unset;
 * `sdk` is the version of @hypersona-org/sdk the build installed, whose reference and skills the site serves.
 */
export function releaseLine(release, sdk) {
  const version = (release || '').trim().replace(/^v/, '')
  const forSdk = sdk ? `, for @hypersona-org/sdk ${sdk}` : ''
  return /^\d+\.\d+\.\d+$/.test(version)
    ? `These pages are release ${version} of the developer docs${forSdk}.`
    : `These pages document unreleased work on main${forSdk}.`
}
