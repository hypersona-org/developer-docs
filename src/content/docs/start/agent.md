---
title: "Try it with an agent"
description: "Sign in to the Hypersona developer preview, connect an AI agent such as Claude, Claude Code or ChatGPT, and store your first typed to-do in about ten minutes, with no code."
mode: tutorial
verified:
  commit: c1dc9a1a1026549877f74f3f6a724954d2a4053d
  evidence: "App 8.3.0: contacts (people Person) as sensitive was read in code and ran in ConsentFlowTest on 16 Dec 2026. On 21 Dec 2026 the Claude and ChatGPT steps and their plans were read in Anthropic's and OpenAI's own documentation (help.openai.com article 12584461 and developers.openai.com for ChatGPT), and not run in either product. The connector steps are the ones in the SDK's agent skill at this commit. Claude connected to staging through a custom connector on 16 Nov 2026 and ChatGPT on 17 Nov 2026 (recorded on the MCP page). The tool sequence (whoami, shapes, create_resource with a shape), the consent screen and the persona overview were read in code and ran in the server's and web app's tests. This walkthrough as a whole has not yet been followed end to end by a new account on staging. Step 3 ran on 24 Nov 2026 from Claude on an existing staging connection whose grant did not include adding to-dos: create_resource answered insufficient_scope with an approval link, as the added paragraph says. The terms step at first sign-in was read in code at d670c17 (router.ts, shell/terms.ts). Claude's plans for custom connectors read on support.claude.com on 27 Dec 2026."
---

In about ten minutes you will have a to-do in your own Hypersona, written by an AI agent and checked against the shared `Todo` shape. You need no code, no server and no database, only an agent you already use.

The preview address is `https://app.hypersona.org`. Anyone can sign in there, and the first sign-in makes your account. Use made-up to-dos while you try things out.

## 1. Sign in

Open `https://app.hypersona.org/sign-in` and sign in, with Google or with a six-digit code sent to your email address. The first time, it asks you to agree to the Terms of Service. The first sign-in also creates your first persona, a store of its own. Hypersona opens at `/admin` on that persona's Overview.

## 2. Connect your agent

Add Hypersona to your agent as an MCP server at `https://app.hypersona.org/mcp`:

- **Claude** (claude.ai, the desktop app and the phone app): open [Hypersona in the Claude directory](https://claude.ai/directory/hypersona) and press Connect. Or add it yourself: open [Customize, Connectors](https://claude.ai/customize/connectors), then **Add** and **Add custom connector**. Enter the URL `https://app.hypersona.org/mcp`, press **Continue**, keep the sign-in Claude detected, press **Add**, then **Connect**. Accounts on Free, Pro, Max and Ultra can add it themselves, and Free holds one custom connector. On Team and Enterprise an owner adds it first, under Organization settings, Connectors.
- **Claude Code**: run the command below, then run `/mcp` in Claude Code and choose Authenticate.

  ```shell
  claude mcp add --transport http hypersona https://app.hypersona.org/mcp
  ```

- **ChatGPT** (on the web): open [Plugins](https://chatgpt.com/plugins), press the plus button and choose **Add custom MCP server**. Name it `Hypersona`, enter the server URL `https://app.hypersona.org/mcp`, choose OAuth, accept the warning and press **Create as a plugin**. Install the plugin, then name it in a chat with `@`. OpenAI describes this for Business, Enterprise and Edu workspaces: on Business only admins and owners can create it, on Enterprise and Edu an admin gives you the right. ChatGPT may ask you to confirm before it writes.

VS Code, Codex, Zed and other MCP clients connect the same way: [Connect an agent over MCP](../../agents/mcp/) has their steps.

Your agent sends you to Hypersona. You see the consent screen: it names the agent, asks which persona it may use, and lists what it may do. Seeing the kinds of data your persona holds starts switched on, except sensitive kinds such as memories and contacts. On a new, empty persona it offers to see and add to-dos instead, switched on, so your agent can add your first to-do straight away. Pick your persona and approve. Back in the agent, Hypersona shows as connected.

## 3. Store a to-do

Ask your agent:

```text
Add a to-do "Water the plants" to my Hypersona.
```

The agent calls `whoami` to learn your persona, `shapes` to find the kind of document for a to-do, and `create_resource` with the `Todo` shape. It answers with the address of the new to-do, for example `https://app.hypersona.org/p/<persona id>/r/<id>`. `<persona id>` and `<id>` are the identifiers Hypersona gave your persona and the to-do.

The first time, the agent may only see your data, so it answers with a link instead, such as `https://app.hypersona.org/consent/approve/req_...`. Open it, approve adding to-dos, and ask the agent to try again. [When an agent asks for more](../../agents/approval-links/) explains the link.

Hypersona checked the document against `Todo` before it stored it. A to-do that breaks the shape, such as one with a status the shape does not know, is refused and nothing is written.

## 4. See it in Hypersona

Open `https://app.hypersona.org/admin`. Your persona's Overview now lists to-dos as a kind of data, with "Water the plants" in it. Open it to see the stored to-do.

Then open Activity: the agent's write is there, with the agent's name and the time. Apps & assistants lists your agent and what it may do. Turn its access off there, and its next call is refused.

You now have a typed to-do in a store that belongs to you, not to the agent. Any app that reads the `Todo` shape sees the same document, and so does every other agent you connect. The [Quickstart](../quickstart/) shows the app side: a to-do app that reads and writes the same list. [How Hypersona works](../../how-it-works/) explains the words you just met.
