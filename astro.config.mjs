import { defineConfig } from 'astro/config'
import starlight from '@astrojs/starlight'
import starlightTypeDoc, { typeDocSidebarGroup } from 'starlight-typedoc'
import mermaid from 'astro-mermaid'
import { agentDocs } from './agents.mjs'
import { agentSkill } from './skill.mjs'
import { conformanceReport } from './conformance.mjs'

// The developer site, served at https://developer.hypersona.org from GitHub Pages (.github/workflows/release.yml). It
// prints production's addresses; there is no staging copy.
// DOCS_SITE and DOCS_BASE let the same pages build for another address. Links between pages are relative,
// so they hold under any base.
const site = process.env.DOCS_SITE || 'https://developer.hypersona.org'
const base = (process.env.DOCS_BASE || '/').replace(/\/?$/, '/')

export const CONTENT_SECURITY_POLICY = "default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'"

export const starlightOptions = {
  title: 'Hypersona',
  description: 'A hosted store for your own typed data. Guides for app developers and agent builders.',
  logo: {
    light: './src/assets/brand/hypersona-logo-for-light-backgrounds.svg',
    dark: './src/assets/brand/hypersona-logo-for-dark-backgrounds.svg',
    alt: 'Hypersona',
    replacesTitle: true,
  },
  favicon: '/favicon.svg',
  // GitHub Pages sends no security headers, so the policy the nginx container sent rides in a meta tag. A meta policy
  // cannot say frame-ancestors, so framing is no longer refused: accepted, the site has no sign-in (THU-868).
  // Starlight writes small inline scripts (theme, search dialog), search runs WebAssembly (Pagefind), and Mermaid draws
  // diagrams in the page. Nothing loads from another site.
  // The picture a shared link shows (1200 by 630, approved by Laurens 9 Dec 2026, THU-949). Starlight writes the title,
  // description and summary_large_image card itself; the picture's address must be absolute.
  head: [
    { tag: 'meta', attrs: { 'http-equiv': 'Content-Security-Policy', content: CONTENT_SECURITY_POLICY } },
    { tag: 'meta', attrs: { property: 'og:image', content: `${site}${base}share.png` } },
    { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
    { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
    { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Hypersona. Your data lives here. Apps and agents ask first.' } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: `${site}${base}share.png` } },
  ],
  customCss: ['./src/styles/hypersona.css'],
  components: {
    Footer: './src/components/Footer.astro',
    Header: './src/components/Header.astro',
    Sidebar: './src/components/Sidebar.astro',
  },
  expressiveCode: {
    styleOverrides: {
      borderRadius: '10px',
      codeFontFamily: "'JetBrains Mono', ui-monospace, monospace",
      uiFontFamily: "'IBM Plex Sans', sans-serif",
    },
  },
  plugins: [
    starlightTypeDoc({
      entryPoints: ['./typedoc/public.ts'],
      tsconfig: './typedoc/tsconfig.json',
      output: 'reference/api',
      sidebar: {
        label: 'TypeScript API',
        collapsed: true,
      },
      typeDoc: {
        name: '@hypersona-org/sdk',
        entryFileName: 'index.md',
        disableSources: true,
        excludeExternals: true,
        // The SDK is read from its installed .d.ts files, under node_modules: only other packages count as external.
        externalPattern: ['**/node_modules/!(@hypersona-org)/**'],
        readme: 'none',
        plugin: ['./typedoc/no-tickets.mjs'],
      },
    }),
  ],
  // Seven groups, each one level deeper than the one before (docs rewrite, 2 Dec 2026): start, the model, two
  // apps to build, guides by interface, how the server works inside, reference. Platform pages come last. Pages keep their
  // addresses where they can; a moved page leaves a redirect below.
  sidebar: [
    {
      label: 'Start',
      items: [
        { label: 'Hypersona for developers', link: '/' },
        { label: 'Quickstart', link: '/start/quickstart/' },
        { label: 'Try it with an agent', link: '/start/agent/' },
        { label: 'Set up your app with a prompt', link: '/start/prompt/' },
        {
          label: 'The prompt in your tool',
          collapsed: true,
          items: [
            { label: 'Claude Code', link: '/start/claude-code/' },
            { label: 'Cursor', link: '/start/cursor/' },
            { label: 'Lovable', link: '/start/lovable/' },
            { label: 'Bolt', link: '/start/bolt/' },
            { label: 'v0', link: '/start/v0/' },
            { label: 'Replit', link: '/start/replit/' },
          ],
        },
        { label: 'Make an app with Hypersona Build', link: '/start/build/' },
      ],
    },
    {
      label: 'Understand Hypersona',
      items: [
        { label: 'How Hypersona works', link: '/how-it-works/' },
        { label: 'Personas', link: '/understand/personas/' },
        { label: 'Shapes and ShapeHub', link: '/shapes/' },
        { label: 'Storage', link: '/understand/storage/' },
        { label: 'Grants and consent', link: '/understand/grants/' },
        { label: 'Sharing between people', link: '/understand/sharing/' },
        { label: 'Apps and agents', link: '/understand/apps-and-agents/' },
      ],
    },
    {
      label: 'Learn by building',
      items: [
        { label: 'Build a to-do app with no backend', link: '/learn/todo-app/' },
        { label: 'How the To-do app works', link: '/learn/todo-app-code/' },
        { label: 'Build a calendar that updates while the person is away', link: '/learn/club-calendar/' },
      ],
    },
    {
      label: 'Guides',
      items: [
        {
          label: 'TypeScript SDK',
          items: [
            { label: 'Connect with Hypersona', link: '/apps/connect/' },
            { label: 'Read and write typed data', link: '/apps/read-and-write/' },
            { label: 'Find things by their fields and words', link: '/apps/search/' },
            { label: 'Show choices and use shared instances', link: '/apps/choices-and-instances/' },
            { label: 'React to changes', link: '/apps/notifications/' },
            { label: 'Share with other people', link: '/apps/share/' },
            { label: 'Open what others share', link: '/apps/shared-with-you/' },
            { label: 'Ask for access to someone\'s thing', link: '/apps/ask-for-access/' },
            { label: 'Let people choose a persona', link: '/apps/choose-a-persona/' },
            { label: 'Work in several personas', link: '/apps/several-personas/' },
            { label: 'Work while the person is away', link: '/how-to/sign-in-as-a-service/' },
          ],
        },
        {
          label: 'Agents and MCP',
          items: [
            { label: 'Connect an agent over MCP', link: '/agents/mcp/' },
            { label: 'When an agent asks for more', link: '/agents/approval-links/' },
            { label: 'Give your coding agent the Hypersona skill', link: '/agents/skill/' },
            { label: 'Let an agent write your shapes', link: '/agents/shape-skill/' },
          ],
        },
        {
          label: 'LWS over HTTP',
          items: [
            { label: 'Discover the authorization server', link: '/how-to/discover-the-authorization-server/' },
            { label: 'Token exchange for LWS storage', link: '/patterns/token-exchange/' },
          ],
        },
        {
          label: 'ShapeHub',
          items: [
            { label: 'Make your first shape package', link: '/shapes/first-package/' },
            { label: 'Publish a shape package', link: '/shapes/publish/' },
            { label: 'Publish a new version', link: '/shapes/new-version/' },
          ],
        },
        {
          label: 'Ship your app',
          items: [
            { label: 'From your machine to your friends', link: '/apps/put-online/' },
            { label: 'Register your app and get it reviewed', link: '/apps/register/' },
            { label: 'How app review works', link: '/apps/review/' },
            { label: 'Brand and wording', link: '/apps/brand/' },
          ],
        },
      ],
    },
    {
      label: 'Inside Hypersona',
      items: [
        { label: 'A request and a write, step by step', link: '/understand/request-and-write/' },
        { label: 'One to-do, an app, and an agent', link: '/patterns/worked-example/' },
        { label: 'Versions', link: '/shapes/versions/' },
        { label: 'Discovery', link: '/understand/discovery/' },
        { label: 'Security and privacy', link: '/security/' },
      ],
    },
    {
      label: 'Reference',
      items: [
        { label: 'TypeScript SDK', link: '/reference/typescript-sdk/' },
        { label: 'LWS paths, verbs, and limits', link: '/reference/lws/' },
        { label: 'Access requests', link: '/reference/access-requests/' },
        { label: 'LWS conformance', link: '/reference/lws-conformance/' },
        { label: 'MCP tools', link: '/reference/mcp/' },
        { label: 'OAuth endpoints and tokens', link: '/reference/oauth/' },
        { label: 'Client ID document checks', link: '/reference/client-id-document/' },
        { label: 'Hypersona\'s own kinds', link: '/shapes/hypersona-kinds/' },
        { label: 'Package terms', link: '/shapes/package-terms/' },
        { label: 'Errors', link: '/reference/errors/' },
        { label: 'Limits and quotas', link: '/reference/limits/' },
        typeDocSidebarGroup,
      ],
    },
    {
      label: 'Platform',
      items: [
        { label: 'About the beta', link: '/about-the-beta/' },
        { label: 'Roadmap', link: '/roadmap/' },
      ],
    },
  ],
}

export const redirects = {
  '/explanation/personas': `${base}understand/personas/`,
  '/explanation/storage': `${base}understand/storage/`,
  '/explanation/discovery': `${base}understand/discovery/`,
  '/explanation/grants-and-consent': `${base}understand/grants/`,
  '/learn/build-a-first-app': `${base}start/quickstart/`,
  // The local sandbox needed a checkout of the server, which is not public (8 Dec 2026): the Quickstart replaces both.
  '/how-to/get-a-developer-sandbox': `${base}start/quickstart/`,
  '/learn/store-your-first-to-dos': `${base}start/quickstart/`,
  '/learn/connect-an-mcp-agent': `${base}agents/mcp/`,
  '/learn/complete-a-to-do-from-an-agent': `${base}agents/mcp/`,
  '/how-to/run-a-local-instance': `${base}start/quickstart/`,
  '/how-to/create-a-persona': `${base}apps/choose-a-persona/`,
  '/how-to/point-an-agent-at-mcp': `${base}agents/mcp/`,
  '/how-to/sign-in-and-find-your-persona': `${base}apps/register/`,
  '/how-to/import-the-typescript-sdk': `${base}apps/connect/`,
  '/how-to/write-a-shaped-document': `${base}apps/read-and-write/`,
  '/patterns/app-reads-and-writes': `${base}apps/connect/`,
  '/patterns/consent-and-grants': `${base}apps/connect/`,
  '/patterns/switching-personas': `${base}apps/choose-a-persona/`,
  '/patterns/agent-connects-over-mcp': `${base}agents/mcp/`,
  '/brand/connect-button': `${base}apps/brand/`,
  '/brand/name-and-logo': `${base}apps/brand/`,
  '/brand/access-and-refusals': `${base}apps/brand/`,
  '/understand/shapes': `${base}shapes/`,
  '/offering': base,
  '/reference/shipped-and-planned': `${base}about-the-beta/`,
  '/preview': `${base}about-the-beta/`,
  '/understand/permissions': `${base}understand/grants/`,
}

export default defineConfig({
  site,
  base,
  redirects,
  integrations: [
    // Before starlight(), so fenced mermaid blocks are diagrams, not code.
    mermaid({ autoTheme: true }),
    starlight(starlightOptions),
    agentSkill(),
    // The site for coding agents: /llms.txt and every page as Markdown (agents.mjs, THU-962).
    agentDocs(),
    // The LWS conformance report of the release's own build, beside its page (conformance.mjs, THU-932).
    conformanceReport(),
  ],
})
