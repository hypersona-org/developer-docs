---
title: "Find things by their fields and words"
description: "Ask for the to-dos due this week or the notes with a word in their title, in the order you need, without loading everything first."
mode: how-to
verified:
  commit: 3748da37
  evidence: "Ran on 28 Dec 2026 against an instance of v8.6.0 in the sandbox profile with the search on, with the persona's own hs_ key as the credential: every request on this page, the JavaScript function with bearerFetch of @hypersona-org/sdk 0.17.0 over 104 to-dos (two pages), the refusals quoted, a GET on the next link (404) and another body on it (404). The instance knows the todo package by its registered address, so the requests there named that address; the @ address is the one the hosted service answers with. The rule for a grant and the visit through a share were read in code and ran in the server's FieldSearchTest. The hosted service has the search on since 28 Dec 2026, stated by the team and not run with an app's token. On 28 Dec 2026 one find with a field that to-dos do not have ran against the hosted service and answered the error that lists the fields."
---

Search a kind of data by the values and words in it: the to-dos due this week, the notes with "ghent" in their title. Hypersona does the filtering and the sorting, so your app does not load everything first.

The SDK has no function for this search yet, so this page sends the request itself. `{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the developer preview. An agent does the same with the [`find` tool](../../reference/mcp/#search-by-fields-and-words).

## Before you start

- A signed-in `session` whose grant lets your app read the kind. See [Connect with Hypersona](../connect/).
- The address of each field you search by. It is the `@id` of the field in the shape's JSON-LD context: `due` of a to-do is `https://schema.org/scheduledTime`.

You can search by the fields that the shape's package marks as searchable, and by the title in the metadata of every kind. For a to-do these are `name`, `description`, `actionStatus`, `due`, `endTime`, `starred`, `stepOf` and `tags`.

## Send the search

Post the search to `{base}/p/{personaId}/types/search` with the media type `application/vnd.hypersona.search+json`. This one finds the to-dos due in the week of 21 December, the first due first:

```shell
curl -X POST "$BASE/p/$PERSONA/types/search" -H "Authorization: Bearer $TOKEN" \
  -H 'Content-Type: application/vnd.hypersona.search+json' \
  --data '{
    "http://purl.org/dc/terms/conformsTo": ["https://shapehub.org/hypersona/todo@1#Todo"],
    "content": {
      "https://schema.org/scheduledTime": [{ "gte": "2026-12-21", "lt": "2026-12-28" }]
    },
    "sort": { "content": "https://schema.org/scheduledTime" }
  }'
```

The answer is a page of the documents that match, without their content:

```json
{"type": "ContainerPage", "totalItems": 2,
 "items": [
  {"id": "{base}/p/{personaId}/r/edf87ecc-c0e7-4cc5-96b8-b5e5b84470a8",
   "type": ["DataResource", "https://schema.org/Action"],
   "modified": "2026-12-28T09:24:21.374357Z",
   "representations": [{"format": "application/ld+json", "size": 1524}]}, …]}
```

Read each document at its `id`.

## Write the conditions

Put the fields of the document under `content`. Put the fields of its metadata at the top, beside the kind. Each field takes a list, and everything in the list must hold.

| To find | Write |
| --- | --- |
| One value | `"https://schema.org/keywords": ["work"]` |
| Both of two values | `"https://schema.org/keywords": ["work", "money"]` |
| One of several values | `"https://schema.org/keywords": [["work", "health"]]` |
| A range of a date or a number | `"https://schema.org/scheduledTime": [{ "gte": "2026-12-21", "lt": "2026-12-28" }]` |
| All these words in a text | `"https://schema.org/name": [{ "match": "invoice ghent" }]` |

A note is a file, so its searchable fields are in its metadata. This finds the notes with "ghent" in the title:

```json
{
  "http://purl.org/dc/terms/conformsTo": ["https://shapehub.org/hypersona/notes@1#Note"],
  "http://purl.org/dc/terms/title": [{ "match": "ghent" }]
}
```

The text inside a file is not searched, and of a long document only [the first 10,000 characters](../../reference/limits/#sizes) of its searchable text are. [Search by fields and words](../../reference/lws/#search-by-fields-and-words) has every rule for days, words and sorting.

## Get the next page

A page holds up to 100 documents. When there are more, the answer has a `Link` header with `rel="next"`. Send the same body to that address. A `GET` on it answers 404, because the link does not hold the search: an address ends up in logs, and a search can say what a person looks for.

This function follows the pages and returns every match:

```js
import { bearerFetch, links } from '@hypersona-org/sdk'

async function search(session, base, personaId, body) {
  const send = bearerFetch(session, base)
  const found = []
  let url = `${base}/p/${personaId}/types/search`
  while (url) {
    const response = await send(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/vnd.hypersona.search+json' },
      body: JSON.stringify(body),
    })
    if (!response.ok) {
      const problem = await response.json().catch(() => ({}))
      throw new Error(problem.detail ?? `The search answered ${response.status}`)
    }
    found.push(...(await response.json()).items)
    url = links(response.headers, 'next')[0]
  }
  return found
}
```

## If the search is refused

**HTTP 422.** The search asks something the kind cannot answer. `detail` says what to change, and for a field that is not searchable it lists the ones that are:

```json
{"title": "Unprocessable Entity", "status": 422,
 "detail": "This kind is not searched by https://schema.org/dateCreated in its content. It is searched by: content https://schema.org/actionStatus, content https://schema.org/description (match), …"}
```

To make a field of your own package searchable, [mark it](../../shapes/package-terms/#searchable-fields) in a new version.

**HTTP 404.** Your grant does not include reading the kind, or the `next` link belongs to another search.

**Nothing found right after a write.** A new or changed document turns up in this search about a second later. A search by kind alone finds it at once.
