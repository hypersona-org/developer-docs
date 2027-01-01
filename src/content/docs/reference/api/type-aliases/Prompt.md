---
editUrl: false
next: false
prev: false
title: "Prompt"
---

> **Prompt** = `"none"` \| `"consent"` \| `"select_account"`

What the request asks the server to show. `select_account` always asks which persona, for a switch persona button.
`consent` always shows the consent screen, so the person can review what the app may do. `none` shows nothing:
the answer is a code or `login_required`, `consent_required` or `account_selection_required`.
