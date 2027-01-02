---
title: "Brand and wording"
description: "The Connect with Hypersona button, the Hypersona name, logo and colours, and what your app says around a connection and a refusal."
mode: reference
verified:
  commit: c90692f5fe8b580a115d9036ca3c574c2d29a3bd
  evidence: "Merged from the button, brand and wording pages. The marks and colours were read in thundr-be/hypersona-design-system at 7ace2df; permission to use the logo and button is the owner's decision of 13 Nov 2026. The consent badges were read in the web app at this commit (Reviewed by Hypersona, Not reviewed by Hypersona). The error mapping was read in code."
---

Every app that connects to Hypersona shows the same button and uses the same words, so a person recognises the connection and trusts it. Your product keeps its own look. This page has the button, the marks, and the wording, in the order the person meets them.

<div class="hs-example on-light">
  <button class="hs-connect" type="button"><img src="../../brand/connect-glyph-brand.svg" alt=""> Connect with Hypersona</button>
</div>
<div class="hs-example on-colour">
  <button class="hs-connect surface" type="button"><img src="../../brand/connect-glyph-surface.svg" alt=""> Connect with Hypersona</button>
</div>

## The Connect with Hypersona button

Put one button where the person chooses to keep their data in Hypersona. The SDK's `<hypersona-connect>` element draws it for you ([Connect with Hypersona](../connect/)). For a page without JavaScript, use the markup below.

### Choose the variant

- **Brand** is the purple button. Use it on a light or neutral page.
- **Surface** is the dark button with the colour glyph. Use it on a coloured or busy header, where purple would not stand out.

### Add the markup

1. Download the glyph for your variant: [connect-glyph-brand.svg](../../brand/connect-glyph-brand.svg) or [connect-glyph-surface.svg](../../brand/connect-glyph-surface.svg).

2. Add the button. The glyph comes first, then the label.

   ```html
   <button class="hs-connect" type="button">
     <img src="connect-glyph-brand.svg" alt="" width="26" height="20">
     Connect with Hypersona
   </button>
   ```

   For the surface variant, add the class `surface` and use `connect-glyph-surface.svg`.

3. Add the styles.

   ```css
   .hs-connect {
     display: inline-flex;
     align-items: center;
     justify-content: center;
     gap: 8px;
     min-height: 48px;
     padding: 0 24px;
     border: 1px solid transparent;
     border-radius: 10px;
     font-family: 'IBM Plex Sans', sans-serif;
     font-size: 16px;
     font-weight: 600;
     white-space: nowrap;
     color: #fef9f6;
     background: #7c5cbf;
     cursor: pointer;
     transition: background-color 200ms ease, box-shadow 200ms ease, transform 200ms ease;
   }
   .hs-connect:hover:not(:disabled) {
     background: #8d6dd0;
     box-shadow: 0 0 24px rgba(124, 92, 191, 0.35);
     transform: translateY(-1px);
   }
   .hs-connect:focus-visible {
     outline: 2px solid #9e83c1;
     outline-offset: 3px;
   }
   .hs-connect:disabled {
     opacity: 0.5;
     cursor: not-allowed;
     box-shadow: none;
     transform: none;
   }
   .hs-connect.surface {
     background: #13102a;
     border-color: #2d1e4a;
   }
   .hs-connect.surface:hover:not(:disabled) {
     background: #1a1330;
     box-shadow: none;
     transform: none;
   }
   @media (prefers-reduced-motion: reduce) {
     .hs-connect { transition: none; }
     .hs-connect:hover:not(:disabled) { transform: none; }
   }
   ```

### Keep the label and the size

- The label is **Connect with Hypersona**, word for word. Do not write "Sign in with Hypersona" or "Log in with Hypersona": the button gives your app access to data in the person's store. It does not sign the person in to your app.
- The visible label is the accessible name. The glyph is decorative, so its `alt` is empty.
- The button is 48 pixels high and fits its label. In a narrow layout it may fill the width of its column, as in the design system's placements.
- Keep the colours, the corner radius, and the glyph as they are.

### Show that the connection has started

When the person presses the button, disable it until your app has sent them to Hypersona, so a second press does not start a second request. Set `aria-busy="true"` while it waits. Keep the glyph and the label.

```html
<button class="hs-connect" type="button" disabled aria-busy="true">
  <img src="connect-glyph-brand.svg" alt="" width="26" height="20">
  Connect with Hypersona
</button>
```

### If you build with Vue

The Hypersona design system has the same button as `HConnectButton`. That package is not published for outside use yet, so use the markup on this page.

## The Hypersona name and marks

### Name

Write **Hypersona**: one word, capital H, the rest lower case. Do not write HyperSona, HYPERSONA, or Hyper Sona.

Hypersona is one service. Identity, Permissions, ShapeHub, Storage, and Agentic name parts of it in Hypersona's own material. In your product, say "Hypersona", or "your Hypersona store" when you mean the person's data.

Use the words from [How it works](../../how-it-works/) for the parts a person meets: persona, shape, and grant.

### Logo

The logo is the glyph, five overlapping silhouettes, followed by the wordmark. Each file below is the official artwork from the design system.

<div class="hs-example on-light">
  <img src="../../brand/hypersona-logo-for-light-backgrounds.svg" alt="Hypersona logo for light backgrounds" height="72">
</div>
<div class="hs-example on-dark">
  <img src="../../brand/hypersona-logo-for-dark-backgrounds.svg" alt="Hypersona logo for dark backgrounds" height="72">
</div>

| File | Use it on |
| --- | --- |
| [hypersona-logo-for-light-backgrounds.svg](../../brand/hypersona-logo-for-light-backgrounds.svg) ([PNG](../../brand/hypersona-logo-for-light-backgrounds.png)) | Light pages. The wordmark is dark. |
| [hypersona-logo-for-dark-backgrounds.svg](../../brand/hypersona-logo-for-dark-backgrounds.svg) ([PNG](../../brand/hypersona-logo-for-dark-backgrounds.png)) | Dark pages. The wordmark is light. |
| [hypersona-glyph.svg](../../brand/hypersona-glyph.svg) ([PNG](../../brand/hypersona-glyph.png)) | Small spaces, such as an icon next to a connection in a list, where the name is written beside it. |

Prefer the SVG files. The PNG files are 1827 by 578 pixels for the logo and 2667 pixels square for the glyph.

You may use the unaltered logo and the Connect with Hypersona button to link to Hypersona. This does not mean Hypersona endorses your product.

#### Do

- Use the file made for the background colour behind it.
- Scale the file as a whole, keeping its proportions.
- Give the logo a plain background.
- Give an image of the logo the text alternative "Hypersona".

#### Do not

- Crop, stretch, or distort the logo or the glyph.
- Redraw the wordmark, or set "Hypersona" in a typeface to stand in for it.
- Put the logo on a photo or a busy pattern.
- Use the glyph or the logo as your own product's icon, or in a way that says Hypersona made, reviewed, or endorses your product.

### Colours

These are the design system's brand colours. You need them only for Hypersona elements, such as the Connect button.

<div class="hs-swatches">
  <div class="hs-swatch"><span style="background:#7c5cbf"></span><p>Brand purple<br><code>#7C5CBF</code></p></div>
  <div class="hs-swatch"><span style="background:#251540"></span><p>Indigo<br><code>#251540</code></p></div>
  <div class="hs-swatch"><span style="background:#9e83c1"></span><p>Soft purple<br><code>#9E83C1</code></p></div>
  <div class="hs-swatch"><span style="background:#fdcc92"></span><p>Peach<br><code>#FDCC92</code></p></div>
  <div class="hs-swatch"><span style="background:#6d7f8a"></span><p>Blue-grey<br><code>#6D7F8A</code></p></div>
  <div class="hs-swatch"><span style="background:#fef9f6"></span><p>Warm white<br><code>#FEF9F6</code></p></div>
  <div class="hs-swatch"><span style="background:#13102a"></span><p>Dark surface<br><code>#13102A</code></p></div>
</div>

| Colour | Role in the design system |
| --- | --- |
| Brand purple `#7C5CBF` | The filled action colour, for example the Connect button. Text on it is warm white. |
| Indigo `#251540` | Text on light pages, and the front silhouette of the glyph. |
| Soft purple `#9E83C1` | Links and outlines on dark pages, and the focus ring. |
| Peach `#FDCC92` | Small highlights only, never a large surface. |
| Blue-grey `#6D7F8A` | Supporting colour in the glyph. |
| Warm white `#FEF9F6` | The light page colour, and text on purple or dark fills. |
| Dark surface `#13102A` | The dark page colour, and the dark Connect button. |

### Typefaces

Hypersona sets headings in Chivo, text in IBM Plex Sans, and code in JetBrains Mono. All three are open fonts. Your product does not need them. The Connect button uses IBM Plex Sans when it is available, and the browser's default sans-serif font otherwise.

## What your app says

The person decides what you may see, on Hypersona's own page. Your part is to say plainly what you ask for and to handle a refusal or a failure without pressing them.

### Before the connection

Say what your app will keep and read, in the person's words, next to the [Connect with Hypersona button](#the-connect-with-hypersona-button). For example: "Your to-dos are kept in your Hypersona store. This app reads and changes them."

Ask for every kind your app needs in that first request.

A grant covers one client and one persona. An app that [works in several personas](../several-personas/) gets a grant in each one the person picks. Do not suggest that your app gets all of the person's data.

| Say | Avoid |
| --- | --- |
| "Keep your to-dos in Hypersona." | "Give us access to your Hypersona." |
| "This app reads and changes your to-dos." | "This app needs full access." |
| "Only the to-dos you approve are shared with this app." | Promises about Hypersona that these pages do not make. |

### The approval screen

The approval screen belongs to Hypersona, at `{base}`, the address of the Hypersona service. It shows your app's name, the kinds you asked for, and either the badge "Reviewed by Hypersona" or "Not reviewed by Hypersona".

- Do not copy that screen, frame it, or draw a look-alike in your app.
- Do not show "Reviewed by Hypersona" or any other Hypersona badge in your own app. Only Hypersona says whether an app is reviewed.

### When the connection does not complete

The connection comes back to your redirect address as `error=access_denied` in two cases: the person refused, or the person's Hypersona account is not approved or is suspended. Your app cannot tell these apart, so use wording that is true for both.

- Say: "Hypersona did not connect. Nothing was shared."
- Let the person keep using the parts of your app that work without that data.
- Offer the Connect button again. Do not send the person back to Hypersona by yourself.

### When an agent needs approval

Over MCP (Model Context Protocol), a tool call outside the agent's grant returns a tool error whose text starts with a sentence such as "Open this link to let Sample Agent see your Todo data in Personal." and names an approval address, `{base}/consent/approve/{requestId}`. This is the one way an agent can ask for more while it works. An app over storage gets a plain refusal.

- Show the message and the address to the person as they are. Do not shorten or rewrite the address.
- Wait until the person says they are done, then repeat the same call with the same token.
- If the call is refused again, tell the person and stop asking for that data in this task.
- An address works for 24 hours. If the person finds it expired, ask again: the next call gives a new address.

### When storage refuses a request

Write the message for the person, not the status code. [Errors](../../reference/errors/) lists every status and its causes.

| Status | What your app does, and what it tells the person |
| --- | --- |
| 401 | Use the refresh token to get a new access token, then retry. If the refresh fails, say the connection to Hypersona has ended and offer the Connect button. |
| 403 | Say which change did not happen. The grant does not allow it, or the person's Hypersona account is not active. |
| 404 | Say the item is not available to your app. It may not exist, or it is outside your grant. Do not say it was deleted. |
| 422 | Your app sent a document that does not fit its shape, and nothing was saved. Say the change was not saved, and fix the document in your app. |
| 503 | Wait for the time in `Retry-After`, then retry. Tell the person only if the retry fails too. |

Never show a token, a code, or a raw error body to the person.
