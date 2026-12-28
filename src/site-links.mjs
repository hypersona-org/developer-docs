// The rest of Hypersona, as the header of hypersona.org and ShapeHub links it. The header (src/components/Header.astro)
// and the top of the menu (src/components/Sidebar.astro) both read this list, so the two never differ.

export const home = { label: 'Hypersona', href: 'https://hypersona.org/' }
export const signIn = { label: 'Sign in', href: 'https://app.hypersona.org/sign-in' }
/** Whether Hypersona works right now. In the footer only (src/components/Footer.astro). */
export const status = { label: 'Status', href: 'https://status.hypersona.org/' }
/** One page to reach a person, signed in or not. In the footer only. */
export const help = { label: 'Get help', href: 'https://app.hypersona.org/help' }

export const siteLinks = [
  { label: 'ShapeHub', href: 'https://shapehub.org/' },
  { label: 'Apps', href: 'https://shapehub.org/apps' },
  { label: 'Build', href: 'https://build.hypersona.org/' },
  { label: 'Pricing', href: 'https://hypersona.org/pricing' },
]
