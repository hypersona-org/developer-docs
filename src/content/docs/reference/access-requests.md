---
title: "Access requests"
description: "The access request service of a storage over HTTP: the fields of a request to share something or to ask for access, the answers, the approval page and handle lookup."
mode: reference
verified:
  commit: 2bef45ffef739e03ce16b0595233c8b3a8716c7d
  evidence: "Ran on 31 Dec 2026 in a temporary test on v8.8.0, the version on the hosted service that day: both requests and their 201, the list, one request, DELETE by an app (403) and by its person (204, then 404), the 400, 401, 403, 404, 413, 415 and 429 answers, the list of grants, one grant and its DELETE by an app (403), and a handle lookup that finds someone and one that does not. A target of a folder, of kinds and of some kinds in a folder, one with two shapes, and the storage root without a refinement (400) ran in the review of this page on the same version. The way back after Cancel and the limits other than 5 open requests were read in code and in ShareRequestsTest, ShareSheetApiTest and AskSheetApiTest. Against the hosted service only a handle lookup that finds nobody (404) and a request without a credential (401) ran. A service that posts a request for itself is switched off on the hosted service and is left out."
---

An app posts an access request for its person: to share something of theirs with someone, or to ask someone else for access. The person confirms or cancels on a Hypersona page. [Share with other people](../../apps/share/) and [Ask for access to someone's thing](../../apps/ask-for-access/) show the steps, and the SDK's `client.share` posts the first kind for you.

`{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the beta. The service follows the drafts [LWS access](https://w3c.github.io/lws-protocol/lws10-access/) and its [ODRL profile](https://w3c.github.io/lws-protocol/lws10-odrl-profile/), which may still change. The storage description does not list it.

## Paths

| Request | Result |
| --- | --- |
| `POST /p/{personaId}/access/requests` | Starts a request. HTTP 201. |
| `GET /p/{personaId}/access/requests` | An LWS container of the requests that still wait. |
| `GET /p/{personaId}/access/requests/{id}` | One waiting request, as it was posted. |
| `DELETE /p/{personaId}/access/requests/{id}` | Declines a request. HTTP 204 for the person, 403 for an app. |
| `GET /p/{personaId}/access/grants` | An LWS container of the grants of this storage. |
| `GET /p/{personaId}/access/grants/{id}` | One grant: its kinds, actions and end date. |
| `DELETE /p/{personaId}/access/grants/{id}` | Turns the app off. HTTP 204 for the person, 403 for an app. |

An app posts with the token of its own grant on this storage. It sees the grant its token belongs to and the requests made under it, and nothing of other apps. A request that was answered, declined or has ended is HTTP 404. Documents are `application/ld+json; profile="https://www.w3.org/ns/lws/v1"` with `Cache-Control: no-store`.

## The request

The body is JSON-LD, `application/ld+json` or `application/json`, at most 16 KB:

```json
{
  "@context": ["https://www.w3.org/ns/lws/v1", "https://hypersona.org/ns/v1", "https://www.w3.org/ns/lws/odrl/v1"],
  "type": ["AccessRequest"],
  "storage": "{base}/p/{personaId}/storage",
  "returnTo": "https://myapp.example/",
  "state": "8f14e45f",
  "access": [{
    "type": ["Request"],
    "profile": "https://www.w3.org/TR/lws10-odrl-profile/",
    "permission": [{
      "action": ["read"],
      "target": {"type": "Asset", "uid": "{base}/p/{personaId}/r/{id}"},
      "assignee": "acct:noor@hypersona.org"
    }]
  }]
}
```

| Field | Value |
| --- | --- |
| `storage` | The storage the request is posted to. |
| `returnTo` | Required. One of the app's registered redirect addresses, spelled exactly the same. |
| `state` | The app's own value, at most 500 characters. Comes back in the way back. Always send a new random one. |
| `access` | One `Request` with its permissions. |
| `action` | `["read"]`, or `["read", "modify"]` to suggest changing too. The hosted service lets people share to look only. |
| `target` | What the request is about, see the next table. |
| `assignee` | To share: the person to share with, the same in every permission. Leave it out to let the person type it. |
| `assigner` | To ask: required, the person who keeps the thing. Not allowed when sharing. |

A person is written `acct:{handle}@hypersona.org`. An email address or another domain is HTTP 400. Whether anyone has the handle is not checked and not told.

| Target | Written as |
| --- | --- |
| One document | `{"type": "Asset", "uid": "<address>"}` |
| A folder with what is in it | `{"type": "AssetCollection", "source": "<address>"}` |
| Kinds, anywhere in the storage | An `AssetCollection` whose `source` is the storage root, with a `refinement` |
| Some kinds in a folder | An `AssetCollection` whose `source` is the folder, with a `refinement` |

A refinement names 1 to 20 shapes, with the operator `eq` for one and `isAnyOf` for several:

```json
"refinement": [{
  "leftOperand": "https://hypersona.org/ns#shape",
  "operator": "eq",
  "rightOperand": [{"id": "https://shapehub.org/hypersona/todo@1#Todo"}]
}]
```

The address of the target decides which kind of request it is:

| | Share | Ask |
| --- | --- | --- |
| Target | In the storage the request is posted to | In another person's storage on Hypersona |
| Permissions | 1 to 20 | Exactly 1 |
| Person | `assignee`, optional | `assigner`, required |
| Refinement | Allowed | Not allowed |
| Checked before the 201 | That the app's grant reads every target | Nothing. A made-up address gets the same answer |

A constraint, a `description` or an `inbox` in the request is HTTP 400.

## The answer

```http
HTTP/1.1 201 Created
Location: {base}/p/{personaId}/access/requests/d291c377-0efe-449d-b8e1-e002619adbb2
Link: <{base}/admin/share-requests/{value}>; rel="https://hypersona.org/ns#approval"
Content-Type: application/json
Cache-Control: no-store

{"code":"confirmation_required","detail":"Nothing is shared yet. Send the person to the address in the Link header with rel https://hypersona.org/ns#approval: they confirm or cancel there.","expires":"2026-12-31T19:39:07.420Z"}
```

Send the person to the address in the `Link` header with the relation `https://hypersona.org/ns#approval`. It is given once, works for 10 minutes and only for the person whose storage this is, so do not store or log it. Another `Link` header, with the relation `https://www.w3.org/ns/lws#storage`, names the storage. A script in a browser can read `Link` and `Location`.

## The way back

The page leads back to `returnTo` with three parameters:

| Parameter | Value |
| --- | --- |
| `outcome` | `sent` when the person confirmed, `cancelled` when they did not |
| `state` | The `state` of the request. Missing when the request had none |
| `iss` | `{base}`. Refuse the way back when it differs |

It does not say with whom something was shared, what the person took off, or what the other person does with it. For a share, `GET /p/{personaId}/shared-by-me` [says whether they accepted](../../apps/share/#4-show-what-your-app-shared).

## Refusals

The body is `application/problem+json` with a `detail`.

| Status | Cause |
| --- | --- |
| 400 | The request is not written as this page says. `detail` names the field. |
| 401 | No token, one that ended, or one for another storage. |
| 403 | The caller is not an app with a grant here, for example the person's own session. |
| 404 | A target of a share is not something the app can read. The answer is the same whether it does not exist, is another person's or is of a kind the grant leaves out, and one such target refuses the whole request. |
| 413 | The body is larger than 16 KB. |
| 415 | The media type is not JSON-LD or JSON. |
| 429 | Too many requests. `Retry-After` says how many seconds to wait. See [Limits and quotas](../limits/#request-rates). |

## Handle lookup

`GET {base}/.well-known/webfinger?resource=acct:noor@hypersona.org` ([RFC 7033](https://www.rfc-editor.org/rfc/rfc7033)) needs no token, and a page on any site may read it:

```json
{"subject": "acct:noor@hypersona.org",
 "aliases": ["{base}/cid/o/{personId}"],
 "links": [{"rel": "self", "type": "application/json", "href": "{base}/cid/o/{personId}"}]}
```

A handle that nobody has and one its owner hides are both HTTP 404 without a body. The SDK's `findHandle` makes this call.
