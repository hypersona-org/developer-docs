---
title: "When an agent asks for more"
description: "An agent that needs data outside its grant gets an approval link to hand the person. The person approves on Hypersona, and the agent's next call with the same token works."
mode: explanation
verified:
  commit: c90692f5fe8b580a115d9036ca3c574c2d29a3bd
  evidence: "Read in code at this commit (the access request on MCP tool errors, /consent/approve/{requestId}, the 24-hour expiry, adding to a live grant in ConsentConnect.applyChoice). The server side, the approval screen and the sign-in page naming the agent ran in the server's and web app's tests (THU-275: #121, #155, #174, #179). Not run against staging for this page. Updated 4 Dec 2026: the Sensitive mark on the approval page ran in the web app's tests (consent.test.ts, THU-732). Updated 8 Dec 2026: a link opened with no session goes to the sign-in page and, after a sign-in with an email code, on to the approval screen (THU-939); ran in AdmissionFlowTest and in ApprovalLinkSignInBrowserTest in Chromium on a desktop and a phone, against a local server with a fake sign-in provider. Updated 23 Dec 2026: request_access, read in code at hypersona-app 7e462560 and ran in its AskInWordsTest, AskReasonTest and, in Chromium on a desktop and a phone, SecondPersonaApprovalBrowserTest; not run against staging or production. Merge once that is live."
---

An agent never gets stuck, and never gets more than the person allows. When a tool call needs data outside the agent's grant, the answer is a link the agent hands to the person. They open it, approve or refuse on Hypersona, and the agent's next call with the same token sees the result. No new connection, no new token.

`{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the developer preview.

```mermaid
sequenceDiagram
  participant Agent
  participant MCP as Hypersona /mcp
  actor Person
  Agent->>MCP: read (a kind outside the grant)
  MCP-->>Agent: Tool error with an approval link
  Agent->>Person: "Open this link to let ... see ..."
  Person->>MCP: Approve on {base}/consent/approve/{requestId}
  Agent->>MCP: The same call, the same token
  MCP-->>Agent: The result
```

## The tool error carries the link

The text of the tool error starts with one sentence for the person and ends with the address, `{base}/consent/approve/{requestId}`:

- "Open this link to let `<agent>` see this data in `<persona>`." for a read.
- The verb follows what the agent asked to do: "see", "add", "change" or "delete", for example "Open this link to let `<agent>` change this data in `<persona>`."

The sentence names a kind of data when the agent asked for it by name, for example "see your Todo data", and says "this data" for a stored document. The server keeps the request, so the agent needs nothing else.

## An agent can ask first, and say why

An agent that knows it needs several kinds does not have to wait for a refusal. It calls `request_access` with the kinds, what it wants to do with each, and a reason, and gets one link for all of it. The person then answers once instead of at every step.

The reason is the agent's own text, so the approval page shows it under the agent's name, beside the exact list of what the person would allow. What the person allows follows from that list, never from the reason. A link that comes from a refused call shows no reason, because the agent gave none.

What the person answered in the last 24 hours is not asked again this way, even with other words. [Ask for access](../../reference/mcp/#ask-for-access) lists the arguments and the results.

## The person decides on Hypersona

The person opens the link. A browser that is not signed in shows the sign-in page first, which names the agent and offers Google or a code by email, and then goes on to the link. Signed in, the person sees the agent's name and what it asks for. Approving adds to the agent's grant: what it could already do stays. Refusing changes nothing. A sensitive kind, such as memories, is marked Sensitive on the page and named on the button, so the person allows it on purpose.

## The agent retries with the same token

The agent waits until the person says they are done, then repeats the call. The token is not replaced, and the grant it points at now answers differently.

- A link works for 24 hours. An expired link says so and approves nothing.
- After a refusal or an expiry, the agent's next ask makes a new request with a new link.
- If the call is refused again, the agent tells the person and stops asking for that data in this task.

Show the sentence and the link as they are. Do not shorten or rewrite the address. Apps over LWS get a plain refusal instead: an app asks for what it needs when it connects ([Connect with Hypersona](../../apps/connect/)).
