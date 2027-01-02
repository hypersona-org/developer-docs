---
title: "Client ID document checks"
description: "The checks Hypersona runs on an app's client ID document, what each one needs, and how to fix it."
mode: reference
verified:
  commit: c1dc9a1a1026549877f74f3f6a724954d2a4053d
  evidence: "Phone and desktop redirects (THU-459, app 8.3.0): read in code at 59c655e7 (PrivateUseScheme, Redirects, ClientRegistrationRules) and ran there in PrivateUseSchemeTest, ClientRegistrationRulesTest, DocumentChecksTest, AuthorizationServerTest.aPhoneAppSignsInOnItsOwnSchemeAndOnAnyLoopbackPort and ConsentBrowserTest; not tried on a phone. Every check, its order and its message were read in code (ClientMetadataDocument, RemoteClientMetadata, DeveloperClients) and run in DocumentChecksTest, RemoteClientMetadataTest and DeveloperClientLinksTest (THU-585), and review-owner in DeveloperClientOwnershipTest (THU-856), not run against an instance. Updated 27 Dec 2026: a document with id and authentication registered, and one without client_id was refused, on a local server at version 8.5.0 (8b74a874). Updated 31 Dec 2026: who sees an uploaded logo before the review (HYP-464, hypersona-app 1428, merged as 254b79c2, for release 8.10.0) ran in AuthorizationServerTest.onlyItsMakerSeesTheLogoOfAnAppBeforeTheReview and ConnectTogetherApiTest."
---

Your app's client ID is the address of its client ID document, a small JSON file that describes the app. Hypersona checks that document in thirteen steps. The first ten must pass to register the app. All of them must pass to ask for review.

`GET {base}/api/admin/developer/clients/checks?clientId=...` runs every check now, for one of your own apps, and answers with each result. A check that could not run because an earlier one failed says so. Each result has `id`, `group`, `key` (the field of the document it reads, if any), `passed`, `detail` and `help`, a link to its section below. A failing [`review-owner`](#review-owner) also has `line`, the line to add to your document.

If Hypersona hosts the document for you, the address, reading and contents checks pass by construction. You still add the two review links, and there is no `review-owner` check.

A good document looks like this:

```json
{
  "client_id": "https://app.example/client.json",
  "client_name": "Weekly Plate",
  "redirect_uris": ["https://app.example/callback"],
  "token_endpoint_auth_method": "none",
  "tos_uri": "https://app.example/terms",
  "policy_uri": "https://app.example/privacy",
  "logo_uri": "https://app.example/logo.png"
}
```

An app whose server [works while the person is away](../../how-to/sign-in-as-a-service/) adds `id`, the same address as `client_id`, and its public keys under `authentication`. An `id` that names another address makes the document unreadable.

## Address

### `address-https`

The address starts with `https://`, names a host, and that host resolves to a public address. Hypersona does not fetch from private, local or reserved addresses.

### `address-plain`

The address has no user name, no query (the part after `?`) and no fragment (the part after `#`).

### `address-path`

The address points at the file itself, such as `/client.json`, not at a folder ending in `/`.

## Reading

### `reading-answers`

A `GET` of the address answers `200 OK` within 5 seconds. Hypersona does not follow redirects, so publish the document at the exact address you registered.

### `reading-size`

The document is at most 5 KB.

### `reading-json`

The document is one JSON object.

## Contents

### `contents-client-id`

`client_id` is the exact address of the document, character for character.

### `contents-name`

`client_name` is set and at most 200 characters. People see it on the consent screen.

### `contents-redirect-uris`

`redirect_uris` lists at least one address. Each one uses `https` on a public host, `http` on `localhost` or `127.0.0.1` for an app on the person's own machine, or the app's own scheme for a phone or desktop app. That scheme is the document's host in reverse: `example.app:/callback` for a document on `app.example` ([Redirects of phone and desktop apps](../oauth/#redirects-of-phone-and-desktop-apps)). No address has a user name or a fragment.

### `contents-public-client`

`token_endpoint_auth_method` is `none`. Hypersona only accepts apps that sign in without a client secret, with PKCE.

## Review

These are optional to register and required to ask for review.

### `review-tos`

`tos_uri` is the address of your terms of service. It uses `https` on a public host, is at most 500 characters, and the page answers a `GET` with a 2xx or 3xx status.

### `review-policy`

`policy_uri` is the address of your privacy policy, with the same rules as `tos_uri`.

### `review-owner`

`hypersona_verification` holds the value of your account. Anyone can register the address of a public document, so this line shows that the client ID you host is yours: only someone who can change the document can add it.

Your app's page and **Ask for review** show the line to copy. Add it to the document as it is:

```json
"hypersona_verification": "hsv_0123456789abcdef01234567"
```

- The value belongs to your account and is the same for all your apps. It is not a secret.
- Keep it in the document. Hypersona reads it when you ask for review and again when a reviewer marks the app reviewed.
- An app that is already reviewed keeps working without it. If its review is taken back, the next one needs the line.
- An app you made with Hypersona Build, or whose document Hypersona hosts, does not have this check.

## Logo

`logo_uri` is optional and is not one of the checks. When it is an `https` address on a public host and Hypersona has reviewed your app, Hypersona shows that picture for your app on the consent screen, in Apps & assistants and on ShapeHub. Without it, or when the picture is refused, people see Hypersona's own tile for the app.

- Hypersona fetches the picture itself and serves it from `{base}/client-logo?client_id=...`. People's browsers never load it from your host.
- It is fetched like the document: no redirects, 5 seconds, from a public address only.
- PNG, JPEG, GIF or WebP, or an SVG with no script, event handler, embedded document or entity. The type is read from the file, not from your `Content-Type`.
- At most 256 KB. A square picture of at least 192 by 192 pixels shows best.
- Hypersona keeps a copy for up to 6 hours, and tries a refused or missing picture again after 10 minutes.

### When Hypersona hosts your document

Upload the logo on your app's page in the developer section instead. Hypersona checks the picture as you upload it, with the same rules, and it must be square and at least 192 by 192 pixels. A reviewer then checks it: a logo uploaded before review is checked with your app, and a new logo on a reviewed app shows once a reviewer approved it. Until then people keep seeing your current logo, or the tile. You are the exception: while your app is not reviewed, the consent screen and Apps & assistants show you the logo you uploaded, unless a reviewer refused it. Nobody else sees it there, not even the people you invite. Once everyone sees it, your document names it as `logo_uri`.

The page sends the picture as the body of `PUT {base}/api/admin/developer/clients/logo?clientId=...`. A picture the checks refuse answers `422` with `reason`: `too_large`, `not_a_picture`, `svg_not_plain`, `too_small`, `not_square` or `empty`. `DELETE` on the same address removes the logo.

## When a check fails

- Registering an app whose document fails one of the first ten checks answers `400`. `detail` names the first failure, and `checks` lists every result.
- `POST {base}/api/admin/developer/clients/review-requests` for an app with a failing check answers `409`, with `checks`.
- For a hosted app, set the links with `POST {base}/api/admin/developer/clients/links` and a body `{"clientId": "...", "tosUri": "...", "policyUri": "..."}`. An empty value removes a link. An app with its own document sets `tos_uri` and `policy_uri` there.
- A changed link of a reviewed hosted app waits for a check, and people see the reviewed link until then.
