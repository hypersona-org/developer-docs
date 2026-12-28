---
title: "Register your app and get it reviewed"
description: "Register an app in the Developer area, connect it with your own account straight away, and open it to everyone after Hypersona's review."
mode: how-to
verified:
  commit: 9305ab1ad20dd8a52f3b2e1fd6dec6a66b9e2cdb
  evidence: "Phone and desktop redirects (THU-459, app 8.3.0): read in code at 59c655e7 (PrivateUseScheme, Redirects, ClientRegistrationRules) and ran there in PrivateUseSchemeTest, ClientRegistrationRulesTest, DocumentChecksTest, AuthorizationServerTest.aPhoneAppSignsInOnItsOwnSchemeAndOnAnyLoopbackPort and ConsentBrowserTest; not tried on a phone. Read in code at this commit: DeveloperRegisterView and DeveloperAppView (labels and review notes), ClientRegistrationRules (https document on a public host, https or loopback redirects, at most 8), HostedClientDocument, CorsOrigins and RegisteredOrigins (registered redirect origins, loopback on any port), ConsentClients and AuthorizeResource (an unreviewed app reaches consent only for its developer; others get a 403 page). Registration and the review rule ran in DeveloperClientsTest. Step 4 was read in DeveloperAskReviewView and DeveloperClients.requestReview at 9305ab1. Not run on staging for this page. The review contact address follows the legal drafts at d670c17 (support@hypersona.org). The section on serving your own client ID document was read in code on 3 Dec 2026 at 92483d4 (ClientMetadataDocument: the exact client_id, https only, no redirects followed, 5 KB, client_name, redirect_uris, token_endpoint_auth_method none; RemoteClientMetadata keeps a document 60 s to 1 h; ConsentClients refuses a document nobody registered) and in hypersona-org/todo-demo at 3f5a92d (scripts/client-document.mjs, src/main.ts). On 27 Dec 2026 what a review asks for (description, proof of the client ID) was read in code at hypersona-app v8.6.0."
---

Register your app once and connect it with your own account at once, so you build and test against real consent and real grants. People you [invite](../review/#let-people-use-your-app-before-review) can connect it too, and everyone else as soon as Hypersona has reviewed it.

`{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the developer preview.

## Before you start

- An account on the preview. Signing in at `https://app.hypersona.org/sign-in` makes one.
- The addresses Hypersona sends the person back to after they approve: your redirect URIs. Each is `https` on a public host, or `http://localhost` or `http://127.0.0.1` for development, on any port. A phone or desktop app can also use [a scheme of its own](../../reference/oauth/#redirects-of-phone-and-desktop-apps), such as `org.hypersona.app.acme.pantry-notes:/callback`. At most eight.

## 1. Pick your developer name

Open the Developer area at `{base}/admin/developer`. Hypersona asks for your developer name the first time it needs one, such as `acme`: lower-case letters, digits and hyphens. It names your apps and your shape packages, nobody else can take it, and it cannot change.

## 2. Register the app

Your app's client ID is the address of its client ID document, a small JSON file that names the app, its logo, its terms and privacy notice, and the addresses Hypersona may send people back to. Choose **Register an app**, then who serves that document.

### A hosted app serves its own document (recommended)

Once your app runs at a public `https` address, serve the document from the app itself, at `/client.json` beside it, and choose **I host my own document**. The client ID is then an address on your own site, such as `https://app.example/client.json`: it says where the app lives, and the document ships with your app.

```json
{
  "client_id": "https://app.example/client.json",
  "client_name": "Pantry Notes",
  "client_uri": "https://app.example/",
  "logo_uri": "https://app.example/icon-512.png",
  "tos_uri": "https://app.example/terms",
  "policy_uri": "https://app.example/privacy",
  "redirect_uris": ["https://app.example/"],
  "grant_types": ["authorization_code", "refresh_token"],
  "response_types": ["code"],
  "token_endpoint_auth_method": "none",
  "scope": "openid"
}
```

What Hypersona requires of it:

- `client_id` is the exact address the document is served at.
- The address is `https` on a public host. Hypersona does not follow redirects, and reads at most 5 KB.
- `client_name` and at least one `redirect_uris` entry are set, and `token_endpoint_auth_method` is `none`.
- `tos_uri` and `policy_uri` are needed before you ask for review. With `logo_uri`, the consent screen shows your logo.

Paste the address under **I host my own document**. Hypersona reads the document when you register, and again after its cache time, between one minute and one hour. The name and the redirect URIs you register with are fixed, and a reviewed app must keep its terms and privacy links: [What you cannot change on a registered app](../review/#what-you-cannot-change-on-a-registered-app) says what that means. The app's page in the Developer area runs every check on the document; [Client ID document checks](../../reference/client-id-document/) lists them.

Point the app at its own document, so every environment that serves the app uses the client ID of that address:

```js
const session = new OAuthSession({
  issuer: 'https://app.hypersona.org',
  clientId: new URL('client.json', location.href).href,
  redirectUri: new URL('./', location.href).href,
  // ...
})
```

The Hypersona demo apps do this. The [To-do app](https://github.com/hypersona-org/todo-demo), [Recall](https://github.com/hypersona-org/recall), [Pulse](https://github.com/hypersona-org/workouts-demo) and the [Cookbook](https://github.com/hypersona-org/cookbook-demo) write `client.json` into their build from `scripts/client-document.mjs`, a small Vite plugin, when `PUBLIC_URL` names the address they are served at. The To-do app's client ID is `https://hypersona-org.github.io/todo-demo/client.json`.

### Hypersona hosts the document, for local and internal apps

Hypersona cannot read a document on `localhost` or on a private host. For an app you run on your own machine, or one people reach only inside a network, choose **Hypersona hosts the client ID document**. Fill in **Name**, **App link name** (for example `pantry-notes`) and the **Redirect URIs**. Hypersona serves the document at `{base}/clients/<developer name>/<app link name>`, and that address is your client ID. A `localhost` address is marked **Development only**. You set the logo and the review links on the app's page.

A hosted app can use both: a registration that Hypersona hosts, with `http://localhost:5173/` as its redirect, while you build, and its own `client.json` once it is deployed. The demo apps read a local client ID from `VITE_CLIENT_ID` and otherwise use their own document.

There is no client secret either way: the app is a public client and proves itself with PKCE on every connection.

## 3. Connect it with your own account

Your app works for you at once. Its page in the Developer area says: "Only you can connect with this app. Other people can after Hypersona reviews it." Follow [Connect with Hypersona](../connect/) and sign in with the account that registered it. You see the real consent screen, with the badge "Not reviewed by Hypersona".

From the moment you register, Hypersona accepts cross-origin requests from your redirect origins, so a browser app on one of them can call storage directly.

## 4. Ask for a review

To open your app to everyone, choose **Ask for review** on its page. Hypersona asks who publishes your apps (once for your account), for a one-line description of the app, and for its terms of service and privacy policy links. If you host your own client ID document, it also asks for [the line that proves it is yours](../../reference/client-id-document/#review-owner). While Hypersona reviews it, the app page says "Hypersona is reviewing this app. Until then only you can connect with it." After the review it says "People can connect with this app.", and the consent screen shows "Reviewed by Hypersona". If the reviewer sends it back, the page shows their note, and you fix the app and ask again.

Until then, anyone you did not invite who tries to connect sees a Hypersona page that says the app is not reviewed yet, with no consent form, and is not sent back to your app.

[How app review works](../review/) says what a reviewer checks, how long it takes, and what sends a reviewed app back. Questions go to `support@hypersona.org`.

## If it goes wrong

- **"The metadata document must be an https URL on a public host".** Your own document's address is `http`, or its host is private. Serve it over `https` from a public host. For a local or internal app, let Hypersona host it.
- **"A redirect URI must use https and a public host".** Use `https` on a public host, or `http://localhost` or `http://127.0.0.1` for development.
- **"An app's own scheme is its address in reverse, with one slash: …".** The message ends with the scheme your app may use. Register that one, and use the same in the app.
- **"… does not resolve yet, so Hypersona cannot check it is a public host".** The host has no address in DNS yet, so Hypersona cannot check it. Register the app once the address is live, or use `http://localhost` while you build.
- **`TypeError: Failed to fetch` from your page.** The page is not served from one of your redirect origins. A preflight from any other origin gets `403`.

The registration API and the review states are in [OAuth endpoints and tokens](../../reference/oauth/#your-own-app).
