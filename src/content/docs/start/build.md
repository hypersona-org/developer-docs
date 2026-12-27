---
title: "Make an app with Hypersona Build"
description: "Describe a small app in a sentence and Hypersona Build writes it, builds it and puts it online, with its data in your own Hypersona. No code, no server, no database."
mode: how-to
verified:
  commit: 969cb538b8dbadeb6a92761394e5ace2d3ffbfc9
  evidence: "Read in code in Build at release 0.5.0 (969cb53, 11 Dec 2026): its README sections How a turn works, What Hypersona pays for (20 builds and 100 questions a person a month, EUR 200 ceiling), Where a built app lives ({label}.hypersona.eu, draft note, default terms and privacy). Ran 11 Dec 2026: https://build.hypersona.org answers, and its served page offers Connect with Hypersona, Describe a change, Details, History, the Code and Shapes tabs, Download source; https://hypersona.eu shows the page about apps made with Build. Not run end to end on production from a new account by this page's author. The one working day for apps made with Build during its preview is the owner's decision of 11 Dec 2026 (THU-961). Share section read in code in Build PR 131 (branch claude/build-share-v184, Figma v184, THU-1064): PublishPanel.vue step 0 (Only me, My circle, Public; Invite; remove at once; public note), src/server/publish.ts invite and uninvite through Hypersona's /api/developer/apps/circle (circle size from the plan, the invite mail sent by Hypersona), legal/privacy.md 1.10 (Build keeps no invited address) and legal/terms.md 1.1 (invite only people who expect it). Merge this page once a Build release with Share is live. Updated 22 Dec 2026: Build's Share panel says People you invite instead of My circle, read in code and looked at in a browser on the built page (hypersona-org/build 192). Read in code at Build 0.16.0 (d31b271, deployed 26 Dec 2026): StartScreen.vue and ConnectScreen.vue (describe first, then Connect with Hypersona), DeveloperNameStep.vue, CodePanel.vue (Edit on a wide screen, none of the month's builds), the usage card in BuildScreen.vue. Ran 27 Dec 2026 against https://build.hypersona.org: the front page opens on the prompt with Build it, and its script holds People you invite and no My circle. Nothing signed in was run."
---

Hypersona Build turns a sentence into a small app that keeps its data in your own Hypersona. You describe the app, a model writes it, and Build builds it and puts it online at an address of its own. You write no code and run no server.

Build is for apps for yourself: a plant log, a packing list, a reading tracker. It is a free limited preview at `https://build.hypersona.org`.

## Before you start

You need a Hypersona account. If you have none, the first sign-in makes one, as in [Try it with an agent](../agent/#1-sign-in).

Use made-up data while you try things out. What your app saves is stored in your Hypersona like any other app's data, and you can see and delete it there.

## Make your first app

1. Open `https://build.hypersona.org`, describe the app in one sentence, or tap one of the ideas, and press **Build it**.
2. If you are not signed in, press **Connect with Hypersona**. Hypersona shows its approval page for Build. Build asks to register your apps and publish their kinds of data in your name, so it can put each app online as yours. Pick a persona and approve. Build starts on your sentence when you come back.
3. With your first app, pick a developer name. People see it when one of your apps asks them for access, and you cannot change it later.
4. Build shows what the model does while it works: the files it writes, the shapes it picks or makes, and the build. A first build takes a minute or two.
5. When the build passes, the preview shows your app at its own address, such as `https://plant-care-k3v9qa.hypersona.eu`. Press its **Connect with Hypersona** button and approve the app on Hypersona's approval page, as you would for any app.

Your app now reads and writes your own data. An assistant you connected to Hypersona sees the same records, if you let it use that kind of data.

## Change your app

Type what to change under **Describe a change**, for example "Add a note to each watering". Each build that passes is kept in **History**, where you can go back to an earlier version.

- **Shapes** shows the kinds of data the app keeps. They are ShapeHub shapes, or kinds the app made for itself.
- **Code** shows the app's files. On a computer, press **Edit** to change them yourself. Saving checks the app and keeps it as a new version, and uses none of your month. On a phone the files are read only.
- **Details** holds the app's name, description, icon and its terms and privacy texts. Build writes default texts for every app.
- **Download source** gives you the app's code, to keep or to grow with your own coding agent. [Set up your app with a prompt](../prompt/) continues from there.

## Share your app

Press **Share** to choose who can use your app. There are three choices:

| Choice | Who can use the app | Review |
| --- | --- | --- |
| Only me | Only you. Anyone else who opens its address sees that it is a draft. | None |
| People you invite | You and the people you invite by email, up to the number your plan allows. | None |
| Public | Anyone with a Hypersona account. | Hypersona reviews it first |

To share with a few people you know:

1. Press **Share** and pick **People you invite**.
2. Type a person's email address and press **Invite**. Hypersona sends them an email with the app's address. Build keeps no copy of the address. Invite only people who know you and expect your invitation.
3. They connect with their own Hypersona. The approval page tells them that Hypersona has not reviewed the app yet. Remove a person from the list and they lose access at once; what they stored stays theirs.

To let anyone use it:

1. Press **Share**, pick **Public**, then check the name, icon and legal texts it shows.
2. Press **Ask for review**. Hypersona checks the app as it checks every app: [Get your app reviewed](../../apps/review/) says what it looks at. While Build is in preview, Hypersona reviews an app made with Build within one working day. The people you invited keep using the app meanwhile.
3. After the review, share the address. Each person connects with their own Hypersona and keeps their own data. Nobody sees anyone else's records, including you.

## Limits

Build is free because Hypersona pays for the model within fixed limits: a number of builds for each person each month, and a ceiling for everyone together. Build shows how much of your month you have used. Builds and questions both count, and a short question that changes no file uses less than a build. When your month is used up, building stops until the next month.

The model can be wrong. Try your app before you rely on it, and do not use it for health, money or safety. Build's own terms and privacy notice are linked at the foot of `https://build.hypersona.org`.
