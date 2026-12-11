---
title: "Give your coding agent the Hypersona skill"
description: "Install the Hypersona plugin or the agent skill: a coding agent that reads it adds Connect with Hypersona, picks a shared shape, handles every refusal, and connects agents over MCP."
mode: how-to
verified:
  commit: cbc05fd0c8e88bff5576f31b91e0c94bb076dfb9
  evidence: "Plugin 0.1.5 (hypersona-org/plugins PR 7, read in code on 11 Dec 2026) leaves the MCP server out of the Claude Code plugin (no plugins/hypersona/.mcp.json) after the Claude directory review; the Codex plugin keeps it in agent-plugins/hypersona/mcp.json, and the plugin README gives the directory listing and `claude mcp add --transport http hypersona https://app.hypersona.org/mcp`. On 8 Dec 2026 the Hypersona plugin (both skills as served by this site, and the MCP server at https://app.hypersona.org/mcp) passed `claude plugin validate` with `--profile directory` and installed with Claude Code 2.1.339 from a local copy of the marketplace and then from GitHub (`claude plugin marketplace add hypersona-org/plugins`), which listed both skills and the MCP server (ran); Codex was not run. On 2 Dec 2026 `npm pack` of the SDK installed into an empty project and `npx skills sync -a claude-code -y` (skills 1.10.0) linked both skills from node_modules/@hypersona-org/sdk/skills/ into .agents/skills/ and .claude/skills/ (ran). On 2 Dec 2026 `npx skills add` (skills 1.10.0) against a local copy of the built /.well-known/agent-skills/ listed both skills, installed them into .claude/skills/ for Claude Code, and the installed files equalled packages/sdk/skills/hypersona/ and packages/sdk/skills/hypersona-shapes/ (ran); not yet against developer.hypersona.org, which gets the index with the next docs deploy. The skill and its examples were read at this commit (packages/sdk/skills/hypersona/, which was packages/sdk/skill/ until 2 Dec 2026). On 13 Nov 2026 three coding agents that had not seen Hypersona built a to-do app from the quickstart and skill against a local sandbox at ba07a6e (one Node app, two browser apps, two models). Not run against staging. On 24 Nov 2026 `npm install @hypersona-org/sdk` 0.1.0 into an empty folder put the skill at node_modules/@hypersona-org/sdk/skill/SKILL.md with its three examples (ran). On 2 Dec 2026 test/skill.test.ts ran `hypersona shapes pull` on the skill's to-do manifest against the todo 1.2.0 fixtures (ran). The copy at /skill/SKILL.md is made by docs/skill.mjs at build time and checked by test/site-config.test.ts (ran)."
---

Point your coding agent at one file and it builds the Hypersona side of your app for you: the Connect button, a shared shape instead of home-made fields, typed reads and writes, and the right answer to every refusal. The skill ships inside `@hypersona-org/sdk` at `skills/hypersona/SKILL.md`, next to two complete examples.

## What the skill teaches the agent

1. Pick a shape from ShapeHub before writing any data model, and reuse the newest version of one that fits, so the app's data works with other apps. Name it in the app's `hypersona.json` and run `npx hypersona pull` for a typed binding.
2. Install the SDK and know which part to import: the client, the Connect button, offline sync and the `hypersona` command.
3. Register the app and serve its client ID document.
4. Find the service's sign-in addresses from `{base}` alone.
5. Add Connect with Hypersona with `OAuthSession`, and find the persona after the person comes back.
6. Read and write the shape, and keep a copy on the device with `openSync` when the app should work offline.
7. Handle every refusal by its stable code (`consent_required`, `insufficient_scope`, `invalid_token`, `access_denied` and the rest), the `422`, `412`, `409` and `503` answers, and the SDK's error classes.
8. Connect Claude, ChatGPT, VS Code or another [listed agent](../mcp/#agents-that-can-connect) over MCP.
9. Add a kind of your own only when no shape fits, with the [shape skill](../shape-skill/) and the person's approval.

It also sets rules the agent keeps: no tokens in logs or source control, the fewest kinds and actions the app needs, made-up data in examples, and never a workaround for a refusal.

## Add the skill to your coding agent

Install the Hypersona plugin where your coding agent has plugins. It brings both Hypersona skills, `hypersona` and `hypersona-shapes`. Connect the Hypersona MCP server at `{base}/mcp` too, so the agent can look up shapes while it builds: in Codex the plugin connects it for you; in Claude Code you add it yourself, as the table shows. Every other agent gets the same skills from the open installer below.

| Coding agent | How to add Hypersona |
| --- | --- |
| Claude Code | `/plugin marketplace add hypersona-org/plugins`, then `/plugin install hypersona@hypersona`. For the tools, connect Hypersona from [its listing in the Claude directory](https://claude.ai/directory/hypersona), or run `claude mcp add --transport http hypersona https://app.hypersona.org/mcp`, then `/mcp` and Authenticate. |
| Codex | `codex plugin marketplace add hypersona-org/plugins`, then install Hypersona from the plugin list |
| Cursor, OpenCode, VS Code and others | `npx skills add https://developer.hypersona.org --skill '*'`, or `npx skills sync -y` from the SDK package |

The plugin's skills are the ones this site serves and the SDK package ships, with the examples linked on this site, and the plugin updates with each Hypersona release. The first time the agent calls a Hypersona tool, the browser opens to sign in and approve what it may see.

### Without a plugin

[skills](https://www.npmjs.com/package/skills) is the open installer for agent skills. It puts the skill in the skills folder of each coding agent it finds (Claude Code, Codex, Cursor, OpenCode and many more), so it loads when the task fits; add `-a claude-code` to pick the agent yourself. Use either way below. Both give you the same skill, with its examples. Neither connects the MCP server: [Connect an agent](../mcp/) shows how.

**From the SDK package.** Use this in an app that installs the SDK: the skill then always matches the SDK version the app uses.

```shell
npm install @hypersona-org/sdk
npx skills sync -y
```

`sync` links the skills of your installed packages, so you get both Hypersona skills, `hypersona` and `hypersona-shapes`, and updating the SDK updates them. To link them again after every install, add `skills` as a dev dependency and `"prepare": "skills sync -y"` to the scripts in `package.json`. This needs the SDK release after 0.2.0, the first with the skills in `skills/{name}/`.

**From this site.** Use this in a project without npm or before you add the SDK, or with `-g` for all your projects. It installs the latest skill this site serves.

```shell
npx skills add https://developer.hypersona.org --skill hypersona
```

It records the skill in `skills-lock.json`; commit that file, and `npx skills update` brings in a newer version. Use `--skill '*'` for both Hypersona skills.

An agent that only reads web addresses can read the skill at `/skill/SKILL.md` on this site.

## Ask for the outcome

Ask for it with the service address:

```text
Add Connect with Hypersona to this app and keep its to-dos in the person's Hypersona.
The Hypersona service is https://app.hypersona.org.
```

## The examples

`examples/connect.html` is a complete page with the Connect button and no framework or bundler. `examples/todos.mjs` stores, lists and completes to-dos from Node with a token. `examples/client.json` is a client ID document to adapt. All three sit next to `SKILL.md`.

[Connect with Hypersona](../../apps/connect/) walks through the same steps by hand.
