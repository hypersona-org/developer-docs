---
title: "From your machine to your friends"
description: "Take an app that works on your laptop to an address a friend can open: publish it on GitHub Pages or Vercel, give it a client ID document, register it and invite people."
mode: how-to
verified:
  commit: b459613843db2c052c0543708515866ed023e7f5
  evidence: "Ran on 21 Dec 2026 in a new Vite vanilla-ts app with @hypersona-org/sdk 0.13.0: npm run build with --base=/chores/ wrote client.json, terms.html and privacy.html to dist/; a client ID in .env.development was not in the production build and one in .env was; in a browser the production build sent <root>/chores/client.json as client ID and <root>/chores/ as redirect, the development server the one from .env.development (discovery mocked, the authorization request stubbed). Not run: the two publishing recipes with an account, registering, connecting and inviting. The Pages workflow is the pattern hypersona-org/todo-demo publishes with, cut to one file; its action versions were checked against their tags that day. The Vercel commands, the production domain and which addresses are public were read in Vercel's documentation the same day. Registration checks, circle sizes (Free 1, Plus 5, Pro 25) and the invitation were read in code for the Register and Review pages. Updated 22 Dec 2026: the stage My circle is called People you invite and Pro allows 10 people, read in code in hypersona-app 1140 (WhoCanUse, application.properties)."
---

Your app works on your own computer. In six steps it gets an address a friend can open, keeps their records in their own Hypersona, and needs no server of yours.

The steps are for a Vite app that has **Connect with Hypersona** and uses a client ID Hypersona hosts for `localhost`, which is what the [setup prompt](../../start/prompt/) leaves you with. An app published by [Lovable](../../start/lovable/), [Bolt](../../start/bolt/), [v0](../../start/v0/) or [Replit](../../start/replit/) already has an address: use its own page.

The build and the client ID steps ran on 21 December 2026. Hypersona has not yet run the two publishing recipes, or registering and inviting, from start to finish.

## Who can use it

| When | Who can connect |
| --- | --- |
| You registered the app | Only you |
| You invited people | You and them: 3 people on the Free plan for now, 5 on Plus, 10 on Pro |
| Hypersona reviewed the app | Anyone |

Anyone who has the address can open the page. Only the people in this table get past **Connect with Hypersona**.

## 1. Let the app use the address it is served from

The published app needs its own client ID, and your computer keeps the one it has. Move `VITE_CLIENT_ID` from `.env` to `.env.development`. Vite reads that file only for the development server. In `.env` the local client ID would end up in the published app, and connecting would fail.

Then have the session fall back to a `client.json` beside the app:

```ts
const ROOT = new URL(import.meta.env.BASE_URL, location.origin)

const session = new OAuthSession({
  issuer: 'https://app.hypersona.org',
  clientId: import.meta.env.VITE_CLIENT_ID ?? new URL('client.json', ROOT).href,
  redirectUri: ROOT.href,
  // keep your own store and access here
})
```

Run `npm run build`. It has to pass before you go on.

## 2. Choose where it lives

Choose the address now, because Hypersona knows the app by it.

- **GitHub Pages:** `https://<user>.github.io/<repository>/`, with the slash at the end. On GitHub's free plan the repository has to be public.
- **Vercel:** run `npx vercel` in the app's folder and answer its questions. The first deployment is a production one. Open the project on Vercel and copy the production domain, such as `https://chores-ada.vercel.app/`. The longer addresses that change with every deployment do not work here.

The examples below use `https://ada.github.io/chores/`.

## 3. Add three files

Put them in `public/`, so the build copies them as they are.

`public/client.json` tells Hypersona what the app is. Replace the address everywhere and the name once:

```json
{
  "client_id": "https://ada.github.io/chores/client.json",
  "client_name": "Chores",
  "client_uri": "https://ada.github.io/chores/",
  "tos_uri": "https://ada.github.io/chores/terms.html",
  "policy_uri": "https://ada.github.io/chores/privacy.html",
  "redirect_uris": ["https://ada.github.io/chores/"],
  "grant_types": ["authorization_code", "refresh_token"],
  "response_types": ["code"],
  "token_endpoint_auth_method": "none",
  "scope": "openid"
}
```

`public/terms.html` and `public/privacy.html` are the two pages the consent screen links to. For a hobby app that has no server, no accounts and no analytics, start from these. They are an example, not legal advice: change every line that is not true of your app.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Terms of Chores</title>
<h1>Terms of Chores</h1>
<p>Chores is a hobby project by Ada Example. It is free, and it may change or stop at any time.</p>
<p>It comes as it is, without a promise that it always works. Keep a copy of anything you cannot lose.</p>
<p>What you write stays yours. It is kept in your own Hypersona, and it is still there when Chores stops.</p>
<p>Questions: ada@example.com</p>
</html>
```

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width">
<title>Privacy in Chores</title>
<h1>Privacy in Chores</h1>
<p>Chores is made by Ada Example, ada@example.com.</p>
<p>Your chores are kept in your own Hypersona. Chores reads and changes them in your browser, for the kinds of data you approved. Ada never receives them.</p>
<p>Your browser keeps the connection to Hypersona and nothing else. There is no tracking and no advertising.</p>
<p>GitHub Pages serves this site and may log visits, such as your IP address.</p>
<p>To stop, turn off Chores in Hypersona. Your chores stay there until you delete them.</p>
</html>
```

## 4. Publish it

### On GitHub Pages

In the repository on GitHub, open **Settings**, then **Pages**, and set **Source** to **GitHub Actions**. Then add `.github/workflows/pages.yml`:

```yaml
name: Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  publish:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 24
          cache: npm
      - run: npm ci
      - run: npm run build -- --base=/${{ github.event.repository.name }}/
      - uses: actions/configure-pages@v6
      - uses: actions/upload-pages-artifact@v5
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v5
```

Commit and push to `main`. `--base` is there because Pages serves the app from a folder named after the repository. Without it the page opens empty.

### On Vercel

```shell
npx vercel --prod
```

This publishes the files you added in step 3 to the production domain. Vercel finds the Vite build by itself.

### Check it

Open `client.json` at your address, such as `https://ada.github.io/chores/client.json`. You should see the file, and its `client_id` should be exactly the address in your browser.

## 5. Register the published app

1. Open `https://app.hypersona.org/admin/developer`, choose **Register an app**, then **I host my own document**.
2. Paste the address of `client.json`. The name and the redirect address are fixed once you register, so read them first.
3. Open the published app, press **Connect with Hypersona** and approve with your own account. Add a record and reload the page: it should still be there.

The registration you use on `localhost` stays as it is. The two are separate apps to Hypersona, so you approve each one once.

## 6. Invite your friends

On the app's page in the Developer area, choose **People you invite**, type the email address your friend signs in to Hypersona with, and choose **Invite**. Hypersona sends them an email. They open your app, press **Connect with Hypersona** and approve with their own account.

Each person sees only their own records. An invitation lets people use the app, it does not share data between them.

For more people than your plan allows, [ask for review](../review/). After that anyone can connect the app.

## If connecting fails

- **Hypersona cannot read the document.** Open the address of `client.json` in a private browser window. It has to answer without a sign-in and without sending you to another address.
- **The redirect address does not match.** Compare the address bar with `redirect_uris`, including the slash at the end. On Vercel, check that you are on the production domain.
- **Your friend sees that the app is not reviewed yet.** They signed in with another email address than the one you invited.
