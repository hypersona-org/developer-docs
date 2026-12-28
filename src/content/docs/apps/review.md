---
title: "How app review works"
description: "What Hypersona checks before other people can connect your app, what happens when you change a reviewed app, how long it takes, and where to ask for help."
mode: explanation
verified:
  commit: 9305ab1ad20dd8a52f3b2e1fd6dec6a66b9e2cdb
  evidence: "Read in code at this commit: ReviewState (unreviewed, in_review, reviewed), DeveloperClients.requestReview (publisher details and passing checks first), markReviewed (the client ID document must still match, a waiting logo must be the one the reviewer saw), sendBack (a note of 1 to 1000 characters, the app becomes a draft), undoReview and backToReview (publisher details, a terms or privacy link change, or an added redirect URI of a hosted app; setRedirectUris), RegisteredClient.usableBy and MintingOwner (an app that is not reviewed gets no token for another account), ConsentClients (redirects must be registered ones), the reviewer's checklist in AppReviewDetails.vue, the app page in DeveloperAppView.vue and the ask page in DeveloperAskReviewView.vue. DeveloperClientsTest and the developerReview and reviews web tests ran in CI. Not run on staging for this page. The wait is the owner's wording on THU-314; support@hypersona.org is live (THU-613). Updated 2 Dec 2026: the refused refresh while the app waits for review was read in code at 2dd21956 (AuthorizationServer requireMintable), and the reconnect in the SDK (oauth.ts), not run. Updated 3 Dec 2026: the optional company or VAT number in any format was read in code (PublisherDetails.valid) and ran in PublisherRulesTest and the developerReview web tests on its branch. The one working day for apps made with Build during its preview is the owner's decision of 11 Dec 2026 (THU-961). Build's Publish panel is to say it too (Figma v182, in review, not built). Updated 14 Dec 2026 for My circle (THU-1064, app 7.16.0, app PRs 945, 947, 949): read in code at main 0ab4021: AppCircles (mayUse by verified email, invite, remove, overview), DeveloperCircleApi (reasons address, self, full, public; allowed -1 for no limit), CircleForgetting (turns grants off), MailOutbox (one invite per address and app in 30 days, 10 invite mails a day per developer), the plan values app-users-unreviewed (Free 1, Plus 5, Pro 25) in application.properties, WhoCanUse.vue and appStage.ts (Only me, My circle, In review, Public). Ran in CI: AuthorizationServerTest.aCircleMemberConnectsAnUnreviewedAppUntilTheDeveloperTakesThemOut, ConsentBrowserTest.someoneInvitedToAnAppsCircleSeesWhoMadeItAndConnects, MyCircleBrowserTest. Build's Share is left out until its release. Updated 22 Dec 2026: My circle is called People you invite, and Pro allows 10 people per app instead of 25. Read in code in the server pull request that makes the change (hypersona-app 1140: WhoCanUse, DeveloperAppsView, application.properties); its browser test MyCircleBrowserTest ran. Updated 24 Dec 2026 for changes to a reviewed app (THU-819, THU-790, hypersona-app 1232, merged as 4979b54, in release 8.6.0): the reviewed values stay in force and the change waits, read in code (DeveloperClients, PublisherDetails, ClientReview) and ran in DeveloperClientRedirectsTest, DeveloperClientLinksTest, ApprovalRaceTest, AuthorizationServerTest and ReviewDescriptionBrowserTest. On 27 Dec 2026 the one-line description, asked for and checked when it changes, was read in code at hypersona-app v8.6.0 (DeveloperClients)."
---

Review is how Hypersona makes sure people know who they are giving their data to. Your app works for your own account from the moment you register it, and for the people you invite. After a person at Hypersona has reviewed it, anyone can connect it, and the consent screen says "Reviewed by Hypersona".

Review looks at who publishes the app and whether it is what it says it is. It is not a security audit of your code, and it does not mean Hypersona endorses your app.

## Who can use your app

**Your apps** in the Developer area shows each app at one of four stages, and the app's page opens with **Who can use it**:

| Stage | Who can connect |
| --- | --- |
| Only me | Only the account that registered it. Every app starts here. |
| People you invite | You and the people you invited by email. No review is needed. |
| In review | You and the people you invited. You asked Hypersona to review the app. |
| Public | Anyone with a Hypersona account. Hypersona reviewed the app. |

While an app is not reviewed, anyone you did not invite who tries to connect sees a Hypersona page that says the app is not reviewed yet. They get no consent form and are not sent back to your app, and Hypersona issues no token for their account.

## Let people use your app before review

You can invite the few people you make an app for: a partner, a friend, a small club. On your app's page, choose **People you invite** under Who can use it, type the email address the person signs in to Hypersona with, and choose **Invite**. Before it goes, the page shows what they will see. Hypersona then sends them an email that names the app and you, and says that Hypersona has not reviewed it.

- **They use their own account.** Each person connects the app with their own Hypersona and approves its kinds of data on the consent screen, as for any app. The consent screen tells them you invited them and that Hypersona has not reviewed the app. An invitation shares no data between people.
- **The address must be verified.** A person counts as invited when the account they sign in with has that email address and Hypersona verified it at their latest sign-in.
- **How many people.** Your plan sets how many people each app can have besides you: 3 on Free for now, 5 on Plus and 10 on Pro. When you cannot invite more people, the page says so; the people you invited stay.
- **One invitation email.** Hypersona sends one email per person and app. Taking someone out and inviting them again within 30 days sends none, and Hypersona sends at most 10 invitation emails a day for your account. The person can use the app either way.
- **Taking someone out** ends their access at once: Hypersona turns off the app's access in every persona of theirs, the way Turn off does. What they stored stays theirs. Choosing **Only me** takes everyone out, after the page asks.

The people you invited keep using the app while it waits for review. Once Hypersona has reviewed the app, anyone can connect it, so you cannot invite anyone more.

## What you send

Open your app's page and choose **Ask for review**. The page asks for these things:

- **Who publishes your apps.** You say this once for your account: a private person, or an organisation. For an organisation, give its legal name, address, country, contact email address and website, and if you like its company or VAT number, in any format (for example `DE123456789`). For a private person, give a name and a country. People see the publisher on the consent screen and on ShapeHub. For a private person they see only the name and the country. To change it later, open **Developer profile** in the Developer section of the sidebar, or under More on a phone.
- **A one-line description** of the app, which ShapeHub shows under its name.
- **A terms of service link and a privacy policy link** for this app. Both must open a page. If Hypersona hosts your client ID document, you type them here. If you host your own, they are `tos_uri` and `policy_uri` in it.
- **Proof that you own your client ID**, if you host your own client ID document. The page shows one line to add to the document. Publish it, then choose **Check now**. The line is the same for all your apps, and [it is not a secret](../../reference/client-id-document/#review-owner).
- **A client ID document that passes every check**, if you host your own. The page lists any check that fails, and you can fix it and check again. A document Hypersona hosts passes by construction. The checks are in [Client ID document](../../reference/client-id-document/).

Hypersona does not accept the request until all of them are in order, so a reviewer never sees an app that is not ready.

## What a reviewer checks

A reviewer opens your app's details, its client ID document and both links. Before they can mark it reviewed, they confirm each of these:

- Both links open a real terms page and a real privacy policy.
- The privacy policy names the publisher you gave.
- For an organisation: its legal name, address and any number you gave match a public source.
- The app does what its name and page say.
- The logo, if you uploaded one, is your app's own brand, with no Hypersona mark in it.

Hypersona also reads your client ID document again at that moment. If its name, redirect URIs, terms or privacy link no longer match what you registered, or the line that proves you own the client ID is gone, the app cannot be marked reviewed.

The same rules apply to every app. The [rules for developers](https://hypersona.org/legal/terms) in the terms of service say what an app must do, such as ask only for the kinds of data it needs, tell the truth in its name and links, and follow its own privacy policy.

## How it ends

A review ends one of two ways:

- **Reviewed.** Anyone can connect your app, and the consent screen shows "Reviewed by Hypersona".
- **Sent back.** The reviewer writes a short note that says what to fix. Your app's page shows "Hypersona sent {your app} back on {date}", the note, and "Fix it, then ask for review again." The app is a draft again, and it works for your own account and the people you invited, as before.

Neither outcome changes what people already allowed. Grants stay as they were.

## How long it takes

Usually within a few days. An app made with Hypersona Build is reviewed within one working day while Build is in preview. A person at Hypersona reviews each app by hand, and the list they work from puts the app that asked first at the top. If you have heard nothing after a week, write to support.

## Change a reviewed app

A reviewed app keeps working while you change it. People keep using the version Hypersona reviewed, and your change waits until a reviewer has checked it. These changes wait:

- **New publisher details.** They wait on every reviewed app you publish, since the details belong to your account. The consent screen keeps showing the reviewed ones.
- **A new redirect URI** on an app whose document Hypersona hosts. It works for nobody until it is checked, you and the people you invited included. The reviewed ones keep working. To test a new address first, register a second app for it.
- **A new terms or privacy link** on an app whose document Hypersona hosts. People see the reviewed link until then. An app with its own document must keep the links it was reviewed with.

Removing a redirect URI needs no check, as long as a reviewed one is left. When you remove one and add another in the same save, both wait together, so the old address works until the new one does.

Your app's page says what waits. If you change it again before the check, the reviewer sees the latest version. If the reviewer sends it back, the page shows their note, the waiting addresses and links are dropped, and people keep the reviewed version. Fix it and save the change again. For publisher details, choose **Ask again**.

Hypersona can also take a review back, for example after a report that the app breaks the rules. Then only your own account and the people you invited can connect it, and Hypersona issues no new token to anyone else until the app is reviewed again. The grants people gave stay.

A new logo and a new description wait in the same way: a reviewer checks them, and people keep seeing your current ones until they are approved. An app without a logo shows Hypersona's tile. A refused logo is never shown.

## What you cannot change on a registered app

The name is fixed when you register. So are the redirect URIs of an app with its own client ID document: they are what the reviewer saw, and a sign-in to any other redirect URI is refused. To change them, register the app again: it gets a new client ID, needs its own review, and people approve it again.

An app whose document Hypersona hosts can change its redirect URIs on its page under **Your apps**: add an address, or remove one as long as one is left. Each new address gets the same checks as at registration, so its host must already resolve in DNS. The client ID stays the same, so people keep their grants. On a reviewed app a new address works [once Hypersona has checked it](#change-a-reviewed-app).

## Delete an app

Delete an app you no longer run from its page under **Your apps**: **Delete app** at the bottom. Everyone who connected it loses its access at once, and its sign-ins stop working. A reviewed app leaves ShapeHub. People keep everything they stored with it. You can't undo it: to use the same client ID again, register it again, and it needs its own review, and people approve it again.

## Where to get help

Write to [support@hypersona.org](mailto:support@hypersona.org) with your app's client ID. Write to [security@hypersona.org](mailto:security@hypersona.org) if a credential leaks or your app has a security incident that affects Hypersona users.

## Shape packages are reviewed too

A shape package you publish can be used at once by anyone with its address. ShapeHub lists it for everyone after a reviewer has checked that its names and labels say what the data is, that it does not copy another package, and that nothing in it looks like a trick to collect data. [Publish a shape package](../../shapes/publish/) says more.
