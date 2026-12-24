---
title: "About the beta"
description: "Hypersona is in beta: what that means for your data, the limits that apply, and where to ask for help."
mode: reference
verified:
  commit: 7010965c10587867bd2b2e234a190a118220756f
  evidence: "Read in code at this commit: the storage quota defaults (HypersonaConfig, 1 GB and 100,000 resources), the persona limit (3), the request limits in application.properties, the export at /api/admin/export, and the Beta label in the web app. The help address follows the legal drafts at d670c17 (support@hypersona.org). Get help: read in code at 506b2e3f (HelpPage.vue, HelpView.vue, HelpMail, the error page link) and ran there in HelpTest, ErrorPageTest, help.test.ts and PublicApp.test.ts, 24 Dec 2026."
---

Hypersona is in beta. The service works and you can keep real data in it, but it is still changing, and it can lose data. Every signed-in page shows a **Beta** label that links here.

## Your data can be lost

A release or an incident can lose or damage stored documents. Keep your own copy of anything that matters to you:

- **Export your account.** In the web app, open **Your data** and download everything as one zip. You can do that at any time, also before you agree to new terms.
- **Keep the originals.** Files you upload are safest when the original also stays on your own device.

## Limits

| Limit | Value |
| --- | --- |
| Personas per account | 3, the first one included. |
| Storage per persona | 1 GB of documents and metadata, and 100,000 documents. |
| Requests | Each app, agent and network address has a limit per minute. Over it, the answer is `429` with `Retry-After`. |

[Limits and quotas](../reference/limits/) has every number.

## Terms

You agree to the Terms of Service when you make your account. When a new version applies, you are asked once at your next sign-in. If you don't agree, you can still take your data out or delete your account. The version you agreed to is in your export.

## Help

Open [Get help](https://app.hypersona.org/help), choose what it is about and write what happened. It works without signing in too. You get a reference, and a person answers by email, usually within two working days. The **Get help** link on an error page adds that page's correlation ID for you.

You can also write to `support@hypersona.org`.
