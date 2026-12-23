# Set up Hypersona in this app

You are a coding agent. The person you work for wants this app to keep its data in their own Hypersona: a store they own, instead of a database of the app's. Their apps reach it over Linked Web Storage, and every write is checked against a shared shape. This file is the setup, in order. Follow it from the top, and tell the person what you are doing as you go.

## Start here

1. Read the Hypersona agent skill at https://developer.hypersona.org/skill/SKILL.md. It has the code for every step below: the Connect button, reading and writing, and the answer to every refusal. Where this file and the skill differ on a command, follow this file. If your tool installs plugins, the Hypersona plugin brings the skill: in Claude Code `/plugin marketplace add hypersona-org/plugins` and `/plugin install hypersona@hypersona`, then `claude mcp add --transport http hypersona https://app.hypersona.org/mcp` for the Hypersona MCP server; in Codex `codex plugin marketplace add hypersona-org/plugins`, which brings the MCP server too. Otherwise, if your tool installs skills, `npx skills add https://developer.hypersona.org --skill hypersona` keeps a copy in the project.
2. The Hypersona service is https://app.hypersona.org. Use it unless the person names another.
3. Change nothing yet. Look at the project first, then tell the person your plan in a few lines and wait for their yes.

## How to work with the person

- Use plain words and short messages. Say what you will do before you do it.
- Ask before you add a dependency, change the app's data model, or delete anything.
- The person does a few steps by hand: signing in, registering the app, approving access, and trying it out. An app with a kind of its own adds one: making a publish key. Tell them exactly where to go, what to choose and what to send back, then wait.
- Never ask for a password, a sign-in code or an access token, and never print one. A publish key goes in an environment variable the person sets, never in the chat or in source control.
- Use made-up data in examples, tests and seed data.
- When Hypersona refuses a request, tell the person what the refusal means. Never work around it.

## 1. Look at the app

Find out, from the code:

- the framework and the bundler;
- the address the development server serves the app at, such as `http://localhost:5173/`, and the public `https` address it is deployed at, if there is one;
- which records the app stores (to-dos, notes, recipes and so on) and where it keeps them now.

Tell the person which records you plan to keep in Hypersona. Keep state that only matters to the app, such as sort order or window size, where it is.

## 2. Pick a shape

A shape says what one kind of record is, for every app that uses it. Reuse a shape that exists, so the person's records work in other apps too.

The `hypersona` command comes with the SDK. Install it first (you asked about the dependency in your plan), then search:

```shell
npm install @hypersona-org/sdk
npx hypersona search <words>
```

Never run `npx hypersona` in a project without the SDK: npm then looks for a package named `hypersona`, which is not Hypersona's. To search before you install, run `npx -p @hypersona-org/sdk hypersona search <words>`.

`<words>` describe the record, such as `todo`. Each line is a package, its newest version and its kinds. Pick the package whose kind fits, even loosely: leave out fields you do not need, and do not reject a shape because a field is named differently. Fitting loosely is not the same as being another thing. Ask: would the person expect to see this record in every other app of that kind? A shopping item is a to-do, so it belongs in their to-do apps. A book on a reading list is not, and showing it in every to-do app would surprise them. When you cannot tell, ask the person. Tell the person which one you picked and why. Then add it:

```shell
npx hypersona add <package> <Kind>
```

For example, `npx hypersona add todo Todo`. It writes `hypersona.json`, `hypersona.lock.json` and a typed binding, `src/kinds/<Kind>.ts`, that exports `<kind>Shape` and the `<Kind>` type. Commit all three.

A shape is shared: the app reads every record of that kind the persona keeps, from every app. When the app should show only its own records, such as one list among the person's to-dos, keep them in a folder of the app's own, as step 4 shows. Do not invent a tag or a field to tell them apart.

Only when no listed shape describes the record at all, tell the person which shapes you looked at and why none fits, and ask whether to make a package of their own. Say that it takes a developer name and a publish key, which they make by hand. If they agree, follow "A shape of your own" at the end of this file.

## 3. Have the person register the app

Hypersona shows every app by name on its consent screen, so the app is registered before anyone connects it. Ask the person to:

1. Sign in at https://app.hypersona.org/sign-in. The first sign-in makes an account.
2. Open https://app.hypersona.org/admin/developer. The first time, it asks for a developer name. It names their apps and cannot change.
3. Choose **Register an app**, then one of:
   - For an app that runs on their own computer: **Hypersona hosts the client ID document**. Fill in **Name**, **App link name** (such as `pantry-notes`) and **Redirect URI 1**: the exact development address from step 1, with its trailing slash. The client ID is `https://app.hypersona.org/clients/<developer name>/<app link name>`.
   - For an app deployed at a public `https` address: serve a client ID document at `/client.json` from the app first (the skill's step 3 has it), then choose **I host my own document** and paste its address. The client ID is that address.
4. Send you the client ID. It is not a secret.

Put a client ID that Hypersona hosts in the configuration of the development server only, such as `VITE_CLIENT_ID` in `.env.development` for a Vite app. In `.env` it would end up in the deployed app too, and connecting there would fail. The deployed app uses the address of its own `client.json`: `import.meta.env.VITE_CLIENT_ID ?? new URL('client.json', new URL(import.meta.env.BASE_URL, location.origin)).href`.

Some tools publish the app themselves and show it in a preview, such as Lovable, Bolt, v0 and Replit. There, use the second way with the published address, not the preview's: Hypersona does not open inside a preview, and a preview's address is not the registered one. Have the person publish, register and test on the published address, in its own browser tab.

Tell the person plainly: until Hypersona reviews the app, only their own account and the few people they invite to its circle can connect it. Anyone else sees a Hypersona page that says the app is not reviewed yet. https://developer.hypersona.org/apps/review/ explains review.

## 4. Connect, read and write

Follow the skill's steps 5 to 7:

- Create one `OAuthSession` with the client ID, the redirect URI from step 3, and in `access.datatypes` the `iri` from the binding you added. Ask for the fewest actions the app needs, and write `purpose` in the person's words: the consent screen shows it.
- Add one **Connect with Hypersona** button with `<hypersona-connect>`. Keep the label word for word.
- Keep every `await` inside a function, such as an `async function start()` the page calls once. A bundler's default build, such as Vite's, refuses `await` at the top level of a module.
- Read and write with `client.shape(<kind>Shape)`, or with `openSync` from `@hypersona-org/sdk/sync` when the app should work offline. Replace the app's own storage for those records.
- When the app keeps only its own records of a shared kind (step 2), make a titled folder inside the kind's home once, with `client.createContainer(collection.container, '<title>')`, and use `collection.in(folder.container)`: its `list` reads that folder only, and other apps still find the records:

  ```js
  const todos = await client.shape(todoShape)
  const folder = (await client.containers(todos.container)).find(found => found.title === 'Groceries')
    ?? await client.createContainer(todos.container, 'Groceries')
  const groceries = todos.in(folder.container)      // create and list here
  ```
- Handle every refusal by its code, as the skill's step 7 lists.

## 5. Check it with the person

Run the type check, the tests and `npx hypersona pull --check`. Then start the development server and ask the person to:

1. Open the app and press **Connect with Hypersona**.
2. Sign in, pick a persona and approve on the consent screen. It names the app and lists what it asks for.
3. Add a record with made-up content, then reload the page. The record is still there.
4. Open https://app.hypersona.org/admin. The persona's Overview lists the kind with the new record, and Activity shows the app's write.

If a step fails, ask for the exact message on screen or in the browser console, and find its code in the skill's step 7 or at https://developer.hypersona.org/reference/errors/.

## 6. Before other people use it

Tell the person what is left before anyone else can connect. Deploy the app at a public `https` address, serve its own `client.json` with `tos_uri` and `policy_uri`, and register that client ID. Then the person invites a few people by email under **My circle** on the app's page in the developer area, or asks for review there to open the app to everyone. https://developer.hypersona.org/apps/put-online/ has each step, with a recipe for GitHub Pages and one for Vercel.

## Finish

Tell the person, in a few lines: the shape you picked, the files you changed, what they did by hand, what you ran and what you could not run, and the next step.

## A shape of your own

Only when step 2 found nothing that fits, and the person agreed:

1. Before you write any shape, ask the person for two things. The app gets typed code for its own kinds only from a draft on ShapeHub, and saving a draft needs both:
   - A developer name. They sign in at https://app.hypersona.org/admin/developer, where the first visit asks for it. It is part of every address they publish and cannot change. They tell you the name.
   - A publish key, made at https://app.hypersona.org/admin/developer/publish-keys and set in `HYPERSONA_PUBLISH_TOKEN` in the shell you run commands in. A variable set after you started may not reach you: then they start you again from a shell that has it. It can check and publish packages under their name and cannot read anyone's data.
2. While they do that, read the shape skill at https://developer.hypersona.org/skills/hypersona-shapes/SKILL.md and follow it.
3. `npx hypersona init --publish <package> --developer <developer name>` adds the package to `hypersona.json` and writes `shapes/<package>.ttl`. Write its shapes there, name its kinds under `generate` in `hypersona.json` as the shape skill shows, then run `npx hypersona check`.
4. `npx hypersona publish --draft` saves a draft that only the person's own apps and agents can use. `npx hypersona pull` then writes its bindings, so you can try it in the app.
5. Releasing is publication: a released version never changes. Ask the person before you run `npx hypersona release`.
