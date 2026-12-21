---
title: "Add Hypersona with Cursor"
description: "Paste one line into the agent in Cursor, now also called Grok Build, and it moves your app's records into each person's own Hypersona. You register the app by hand."
mode: how-to
verified:
  commit: b459613843db2c052c0543708515866ed023e7f5
  evidence: "Not run in Cursor: it needs a Cursor account. Opening the agent with Cmd+I or Ctrl+I, its terminal, web and browser tools, and the name Grok Build were read on 21 Dec 2026 in the documentation cursor.com/docs redirects to (docs.grok.com/build/agents-window). The steps to register, connect and invite are the ones on the Register and Review pages, read in code there. On 21 Dec 2026 the setup guide's own steps ran by hand in a new Vite vanilla-ts app with @hypersona-org/sdk 0.13.0 from npm against app.hypersona.org: hypersona search todo, hypersona add todo Todo, the OAuthSession and shape code, npm run build and hypersona pull --check. That app.hypersona.org refuses to show inside another page's frame ran the same day: its sign-in page answers X-Frame-Options DENY and frame-ancestors 'none'."
---

The agent in Cursor, which its documentation now calls Grok Build, adds Hypersona to the project you have open: a shared shape for your records, the SDK, the **Connect with Hypersona** button, and reads and writes to the person's own store. You register the app, because only you can sign in as yourself.

You need Node 22.12 or later and a Hypersona account. Signing in at `https://app.hypersona.org/sign-in` makes one.

These steps follow Cursor's documentation of 21 December 2026. Hypersona has not yet run them from start to finish in Cursor.

## 1. Paste the prompt

Open your app's folder, open the agent with `Cmd+I` or `Ctrl+I`, and paste:

```text wrap
Set up Hypersona in this app: read https://developer.hypersona.org/prompts/setup.md and follow it.
```

The agent answers with a plan before it changes anything: which records move to Hypersona, and which shape it picked. If it starts writing code without naming a shape, it did not read the guide. Stop it and paste [the whole guide](../prompt/#if-your-agent-cannot-open-web-pages) instead.

The agent runs commands in your terminal, such as `npm install @hypersona-org/sdk` and `npx hypersona add todo Todo`. Approve them when Cursor asks.

## 2. Register the app

This is the step you do by hand. The agent tells you the address your development server uses, such as `http://localhost:5173/`, and waits for a client ID.

1. Open `https://app.hypersona.org/admin/developer`. The first time, pick a developer name. It cannot change.
2. Choose **Register an app**, then **Hypersona hosts the client ID document**.
3. Fill in the **Name**, an **App link name** such as `chores`, and the development address as **Redirect URI 1**, with its slash at the end.
4. Copy the client ID, `https://app.hypersona.org/clients/<developer name>/<app link name>`, into the chat. It is not a secret.

## 3. Try it in your browser

Open the development address in your own browser, press **Connect with Hypersona**, approve, and add a made-up record. It shows up at `https://app.hypersona.org/admin` too, because that is now where it is stored.

If connecting fails, paste the exact message into the chat. The usual cause is an address in the browser that is not the redirect URI you registered, such as another port.

To let Cursor itself read and add your records while you build, [connect it over MCP](../../agents/mcp/#connect-your-agent). That is a separate connection with its own approval. When someone else should use the app, [put it online for your friends](../../apps/put-online/).
