---
title: "Let an agent write your shapes"
description: "A second agent skill, in the SDK package and on this site: an agent that reads it writes a shape package with descriptions, examples and skills, checks it, tries it as a draft and releases it."
mode: how-to
verified:
  commit: 7f7efd2708dfa30bf6d7d21e6e9174fa6a32bb6e
  evidence: "On 2 Dec 2026 `npm pack` of the SDK installed into an empty project and `npx skills sync -a claude-code -y` (skills 1.10.0) linked both skills from node_modules/@hypersona-org/sdk/skills/ into .agents/skills/ and .claude/skills/ (ran). On 2 Dec 2026 `npx skills add` (skills 1.10.0) against a local copy of the built /.well-known/agent-skills/ listed both skills, installed them into .claude/skills/ for Claude Code, and the installed files equalled packages/sdk/skills/hypersona/ and packages/sdk/skills/hypersona-shapes/ (ran); not yet against developer.hypersona.org, which gets the index with the next docs deploy. The skill was read at this commit (packages/sdk/skills/hypersona-shapes/SKILL.md). shapes-skill.test.ts builds its manifest and Turtle with hypersona shapes build, and PackagePublishingTest.theShapeSkillWritesAPackageThatPasses checks the result with no error and no hint (both ran on the branch that adds the skill). The copy at /skills/hypersona-shapes/SKILL.md is made by docs/skill.mjs and checked by test/site-config.test.ts (ran). Not run against staging. No cold run with a fresh agent yet. The vocabulary step (step 3, ohi.dev) was read in the skill as merged in the SDK on 11 Dec 2026; the ohi.dev search and ontology pages answered Markdown to Accept: text/markdown on 11 Dec 2026 (ran). On 13 Dec 2026 `npm pack` of @hypersona-org/sdk 0.3.0, 0.5.0 and 0.9.0 each held skills/hypersona-shapes/SKILL.md (ran)."
---

When no shape on ShapeHub fits, an agent can write one for you. The shape skill teaches the agent to write a package other apps can rely on, without you learning Turtle. It comes with `@hypersona-org/sdk`, at `skills/hypersona-shapes/SKILL.md`, and an agent can also read it on this site at `/skills/hypersona-shapes/SKILL.md`.

## What the skill teaches the agent

1. Look on ShapeHub first, and depend on a shape that fits.
2. Describe the package in `hypersona.json` under `publish`.
3. Pick the vocabulary: take the class and the fields from one other people already use, schema.org first. For a specialist field the agent looks on [ohi.dev](https://ohi.dev), a public catalog of ontologies, and sends it only general words for the kind of data, never anything about you.
4. Write the shapes, with a plain description on every shape, field and choice list.
5. Add a named example to each shape. The check validates it, and agents copy it.
6. Add skills: notes on how that kind of data is written. Anyone can read them at their address. For now `get_shape` does not give them to agents.
7. Check the package and fix every error and hint.
8. Publish it as a draft and try it in your app. Only your own apps and agents can use a draft.
9. Release it, after asking you. A released version never changes.

## Add the skill to your coding agent

The Hypersona plugin brings this skill together with the app skill. Install it in Claude Code with `/plugin marketplace add hypersona-org/plugins` and `/plugin install hypersona@hypersona`, or in Codex with `codex plugin marketplace add hypersona-org/plugins`. [Give your coding agent the Hypersona skill](../skill/#add-the-skill-to-your-coding-agent) lists every agent.

### Without a plugin

[skills](https://www.npmjs.com/package/skills) is the open installer for agent skills. It puts the skill in the skills folder of each coding agent it finds (Claude Code, Codex, Cursor, OpenCode and many more), so it loads when the task fits; add `-a claude-code` to pick the agent yourself. Use either way below. Both give you the same skill.

**From the SDK package.** Use this in an app that installs the SDK: the skill then always matches the SDK version the app uses.

```shell
npm install @hypersona-org/sdk
npx skills sync -y
```

`sync` links the skills of your installed packages, so you get both Hypersona skills, `hypersona` and `hypersona-shapes`, and updating the SDK updates them. To link them again after every install, add `skills` as a dev dependency and `"prepare": "skills sync -y"` to the scripts in `package.json`. This needs SDK 0.3.0 or later, the first with the skills in `skills/{name}/`.

**From this site.** Use this in a project without npm or before you add the SDK, or with `-g` for all your projects. It installs the latest skill this site serves.

```shell
npx skills add https://developer.hypersona.org --skill hypersona-shapes
```

It records the skill in `skills-lock.json`; commit that file, and `npx skills update` brings in a newer version. Use `--skill '*'` for both Hypersona skills.

An agent that only reads web addresses can read the skill at `/skills/hypersona-shapes/SKILL.md` on this site.

## Ask for the kind of data

Ask for the kind of data you need:

```text
My app keeps a pantry: food items, how much is left, and in which unit.
Write a Hypersona shape package for it, try it as a draft, and ask me before you release it.
The Hypersona service is https://app.hypersona.org.
```

The agent publishes with your publish key in `HYPERSONA_PUBLISH_TOKEN`. [Publish a shape package](../../shapes/publish/) says how to make one, and how to publish by hand.

The app skill, [Give your coding agent the Hypersona skill](../skill/), builds the app around the shape.
