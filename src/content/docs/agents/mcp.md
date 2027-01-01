---
title: "Connect an agent over MCP"
description: "Claude, ChatGPT, VS Code, Codex and other agents connect to a person's Hypersona over MCP in a minute, and read and write the same typed documents as apps, limited by the person's grant."
mode: explanation
verified:
  commit: c90692f5fe8b580a115d9036ca3c574c2d29a3bd
  evidence: "App 8.3.0: contacts (people Person) as sensitive was read in code and ran in ConsentFlowTest on 16 Dec 2026. On 21 Dec 2026 the Claude and ChatGPT steps and their plans were read in Anthropic's and OpenAI's own documentation (help.openai.com article 12584461 and developers.openai.com for ChatGPT), and not run in either product. The approval page and the authorize rule were read in code at this commit. The rest ran against 34127fa with sign-in required (JDK 25, PostgreSQL 16, a stand-in identity provider in place of Google). The authorization code flow for the MCP resource was run with the Claude Code client id from a script, not from Claude Code itself. Tool calls were sent over Streamable HTTP. The grant was inserted by hand. The lines on how a first grant is reached were updated for PR #104 and checked against its tests (AuthorizationServerTest), not run against an instance. On 16 Nov 2026 Claude, connected to the staging service through a connector, ran the tools browse (twice), types, and shapes. browse and types answered from one persona's storage, and shapes answered with the shape list. On 17 Nov 2026, between 07:28 and 07:33 UTC, ChatGPT connected to the staging service on release 3.0.0: it signed in, the person approved on the consent screen and answered two approval requests, and the server log showed no error. Claude Code on its own was not connected. The lines on hosted clients and on discovery were updated on 19 Nov 2026 against 24c8deb: against the staging service a POST to /mcp with no credential answered 401 with resource_metadata in WWW-Authenticate, and Claude, connected through a connector, called whoami and got its persona. A client connected with nothing chosen reconnects without the consent screen until it is turned off: ran in PersonaChoiceFlowTest at 7efc6c6. The list of agents that can connect was checked on 23 Nov 2026 (THU-651): each host's client metadata document was fetched and read, the address each host sends was read in its own source (Codex, Zed, goose, opencode) or published document (VS Code), and the sign-in of each new host was run with those documents in LoopbackContinueTest. VS Code, Codex, Zed, goose and opencode themselves were not connected. Cursor was added on 8 Dec 2026: its document was fetched and read, its redirects and the static CLIENT_ID setting were read in Cursor's MCP documentation, and its sign-in ran in LoopbackContinueTest; Cursor itself was not connected. What a new agent starts with (THU-742) was read in code and ran in ConsentFlowTest and the web app's consent tests on 26 Nov 2026, not against staging. The to-dos an empty persona starts with (THU-955) ran in the server's StarterKindTest and ConsentBrowserTest on 14 Dec 2026, not against staging. Updated 23 Dec 2026: request_access, read in code at hypersona-app 7e462560 and ran in its AskInWordsTest, AskReasonTest and, in Chromium on a desktop and a phone, SecondPersonaApprovalBrowserTest; not run against staging or production. Merge once that is live. Updated 24 Dec 2026: the end of a listen stream with its token, read in code and ran in McpNoticeGrantTest at hypersona-app abae64b4; not run against staging or production. Merge once that is live. Updated 27 Dec 2026, read in code at hypersona-app v8.6.0 (3748da37), not run against the hosted service: the tool set_home is gone (ShapeHomeTest checks the tool list). Updated 26 Dec 2026 for the switch to one identifier per person (HYPERSONA_OP_SUBJECT=person, THU-384), merge and release only once it is on in production. Read in code at hypersona-app v8.5.0 (ConsentTokens: the persona of an MCP token comes from its grant); not run against production. Updated 30 Dec 2026 for version 8.8.0, live since that day: whoami, find and create_resource in a second persona of one connection ran against the hosted service from Claude. Choosing several personas on the consent screen, request_persona and turning an agent off were read in the server's reference at v8.8.0 and ran in its ConnectSeveralApiTest, ConnectTogetherApiTest and ConnectionPersonasApiTest, not against the hosted service."
---

Give an agent the person's data, not a copy of it. Claude, ChatGPT, VS Code, Codex and the other [agents listed below](#agents-that-can-connect) connect to `https://app.hypersona.org/mcp` with no registration, act as the personas the person chose, and read and write the same documents the person's apps use, through MCP tools. Every call is limited by the grant the person approved.

<figure class="hs-illustration">
  <img class="hs-on-light" src="../../illustrations/agent-light.png" width="336" height="240" alt="A small agent holds out one to-do document and asks may I? A person with a cup looks at it.">
  <img class="hs-on-dark" src="../../illustrations/agent-dark.png" width="336" height="240" alt="A small agent holds out one to-do document and asks may I? A person with a cup looks at it.">
</figure>

## Connect your agent

Add Hypersona as an MCP server at `https://app.hypersona.org/mcp`. The person signs in, picks one or more personas, and approves on the consent screen.

The agents below are reviewed by Hypersona and listed under Agents on [ShapeHub](https://shapehub.org/apps), each with a page that shows this address to copy.

- **Claude** (claude.ai, the desktop app and the phone app): open [Hypersona in the Claude directory](https://claude.ai/directory/hypersona) and choose Connect. Or add it yourself: open [Customize, Connectors](https://claude.ai/customize/connectors), then **Add** and **Add custom connector**. Enter the URL `https://app.hypersona.org/mcp`, press **Continue**, keep the sign-in Claude detected, press **Add**, then **Connect**. Accounts on Free, Pro, Max and Ultra can add it themselves, and Free holds one custom connector. On Team and Enterprise an owner adds it first, under Organization settings, Connectors.
- **Claude Code**:

  ```shell
  claude mcp add --transport http hypersona https://app.hypersona.org/mcp
  ```

  Then run `/mcp` in Claude Code and choose Authenticate. The same as a project file, `.mcp.json`:

  ```json
  { "mcpServers": { "hypersona": { "type": "http", "url": "https://app.hypersona.org/mcp" } } }
  ```

- **ChatGPT** (on the web): open [Plugins](https://chatgpt.com/plugins), press the plus button and choose **Add custom MCP server**. Name it `Hypersona`, enter the server URL `https://app.hypersona.org/mcp`, choose OAuth, accept the warning and press **Create as a plugin**. Install the plugin, then name it in a chat with `@`. OpenAI describes this for Business, Enterprise and Edu workspaces: on Business only admins and owners can create it, on Enterprise and Edu an admin gives you the right. ChatGPT may ask you to confirm before it writes.
- **VS Code** (GitHub Copilot and other agents in VS Code): run MCP: Add Server, choose HTTP, and enter `https://app.hypersona.org/mcp`. The same as a workspace file, `.vscode/mcp.json`:

  ```json
  { "servers": { "hypersona": { "type": "http", "url": "https://app.hypersona.org/mcp" } } }
  ```

- **Zed**: Settings, AI, MCP Servers, Add Server, Add Remote Server, with URL `https://app.hypersona.org/mcp` and no `Authorization` header. Zed then asks you to sign in.
- **Cursor** (Grok Build): add the server to `.cursor/mcp.json` or `~/.cursor/mcp.json` with Cursor's own client ID, because Cursor otherwise tries to register itself, which Hypersona does not offer:

  ```json
  { "mcpServers": { "hypersona": { "url": "https://app.hypersona.org/mcp", "auth": { "CLIENT_ID": "https://cursor.com/oauth/mcp-client.json" } } } }
  ```

- **Codex, goose and opencode**: add `https://app.hypersona.org/mcp` as a remote (Streamable HTTP) MCP server with OAuth, the way each one documents. Each opens the browser to sign in.

## Agents that can connect

An agent connects with no registration when Hypersona lists the address of its client metadata document. Hypersona adds a host only after reading the document it publishes.

| Agent | Client metadata document |
| --- | --- |
| Claude (claude.ai and the desktop app) | `https://claude.ai/oauth/mcp-oauth-client-metadata` |
| Claude Code | `https://claude.ai/oauth/claude-code-client-metadata` |
| ChatGPT | `https://chatgpt.com/oauth/client.json` |
| Codex | `https://chatgpt.com/oauth/codex/client.json` |
| VS Code | `https://vscode.dev/oauth/client-metadata.json` |
| Zed | `https://zed.dev/oauth/client-metadata.json` |
| goose | `https://goose-docs.ai/oauth/client-metadata.json` |
| opencode | `https://opencode.ai/oauth/opencode/client.json` |
| Cursor (Grok Build) | `https://cursor.com/oauth/mcp-client.json` |

An agent on the person's own computer, such as Claude Code, VS Code, Zed or Cursor, always shows the Continue page, even when it connected before: any program on that computer could ask in its name.

Any other agent gets `401` `invalid_client` with the sentence "Hypersona does not know this app yet, so it cannot connect. Use an agent Hypersona lists, or ask the app developer to register it." A person who opens the sign-in link in a browser sees a page that says the agent cannot connect yet and that nothing was shared. Gemini CLI registers itself with Dynamic Client Registration, which Hypersona does not offer, so it cannot connect yet. A developer can [register their own app](../../reference/oauth/#your-own-app).

```mermaid
sequenceDiagram
  actor Person
  participant Agent as MCP client
  participant AS as Hypersona authorization server
  participant MCP as /mcp
  participant Store as Persona storage
  Agent->>AS: /oauth/authorize (PKCE S256, resource = /mcp)
  AS-->>Agent: Code
  Agent->>AS: /oauth/token
  AS-->>Agent: Access token for this connection
  Agent->>MCP: initialize, then tools
  MCP->>Store: Same documents as LWS
  Store-->>Agent: Result, or a denial
```

## How the connection works

The flow is the authorization code flow with PKCE (Proof Key for Code Exchange), with `resource` set to `https://app.hypersona.org/mcp`. The access token's audience is `https://app.hypersona.org/mcp` and its subject is the person. The grant it points at says which persona the agent acts as when a call names none. A token issued for storage is not accepted on `/mcp`, and a token issued for `/mcp` is not accepted on storage.

The [listed agents](#agents-that-can-connect) are pre-trusted: each is identified by its own client metadata document, and none needs registering.

## One connection can reach several personas

A person who keeps Work and Personal apart does not need to connect the agent twice. On the consent screen they switch on each persona the agent may work in, up to ten, and choose what it may use in each. They can add one later, on the agent's page in Apps & assistants. The first persona is the default: a call that names no persona works there.

`whoami` lists the personas with what the agent may use in each, and the agent names one with `persona` when it looks something up or adds something. Access never carries over: a kind allowed in Personal is still closed in Work. An agent cannot see that the person has other personas. When the person says that something belongs in one it does not reach, it calls `request_persona`, and the person chooses on a page of Hypersona. [Work in several personas](../../reference/mcp/#work-in-several-personas) has the rules.

Turning the agent off in the default persona ends the whole connection. Turning it off in another persona ends its access there only.

## What a new agent starts with

The consent screen lists what the agent may do, and the person can switch each line on or off before connecting. Most agents, Claude and Claude Code among them, name no kinds when they connect. For a listed agent, or one Hypersona reviewed, every kind the persona holds starts switched on for seeing only, so the agent can read from its first call. Adding, changing and deleting still need the person's OK, through an [approval link](../approval-links/). An agent Hypersona has not reviewed starts with every kind off.

A new persona holds nothing yet. Then the screen of a listed or reviewed agent that names no kinds offers to see and add to-dos instead, switched on and marked To start with, so the agent can add the first to-do without an approval link. The person can switch it off and still connect. Changing and deleting to-dos still need an approval link.

A sensitive kind, such as memories or contacts (people), always starts off and is marked Sensitive, also when the agent asked for it. Allowing it is the person's own choice. An agent that names kinds when it connects starts with those switched on, except a sensitive one, and connects even when the person switches some off.

## The tools read and write the persona's documents

An agent usually starts with `whoami`, which returns the id, name and description of each persona it reaches. `shapes` and `get_shape` describe the kinds of document. `types` and `find` say what is in the store. `browse`, `read`, `read_many`, and `read_metadata` read it, with a line on [how a document came in](../../reference/mcp/#how-a-document-came-in) when the person did not write it directly, and `shared_with_me` lists what other people share with the person. `create_resource`, `create_container`, `replace_resource`, `update_facts`, `set_metadata`, and `delete_resource` change it. `check_package` and `publish_package` check and publish a new kind, after the person approves.

A write that declares a shape is checked against it. A refused write is a tool error that carries the violations. [MCP tools](../../reference/mcp/) lists every tool and its arguments.

## The grant decides what a tool returns

With a grant that names the to-do type for read and create:

- `find` and `read` return the to-dos.
- `browse` lists only the documents the grant covers.
- `read` on a document of another type is a tool error: "Open this link to let `<agent>` see this data in `<persona>`.", followed by an approval address.
- `update_facts` is a tool error: "Open this link to let `<agent>` change this data in `<persona>`.", followed by an approval address. The verb follows what the agent asked to do: see, add, change or delete.

The person opens the link, approves or refuses, and the agent's next call with the same token sees the result. An agent that needs several kinds can also ask for them at once and say why, with `request_access`. [When an agent asks for more](../approval-links/) has the details.

## The agent hears about changes

A committed write, from an app or an agent, sends `notifications/resources/updated` to the agent's open listen stream for that persona: the parent container for a create, the document for a replace, both for a delete. The agent hears only about resources its credential may read.

A listen stream ends with the access token that opened it, within 5 minutes, or at the next change after the token was revoked. The agent refreshes its token, listens again, and reads again what it follows: a change in between is not sent later.

Apps get the same changes as [notifications](../../apps/notifications/).
