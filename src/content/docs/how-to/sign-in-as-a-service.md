---
title: "Sign in as a service"
description: "Let your app's server read and write a person's data while they are away, with its own key and the LWS self-issued CID suite."
mode: how-to
verified:
  commit: pending
  evidence: "Written against hypersona-app PR 994 (head e1bb0c0, ServiceSignInTest, RemoteServiceKeysTest, ran), PR 1002 (the assignee ask, WorksWhileAwayTest, ran) and hypersona-org/sdk PR 27 (test/service.test.ts, ran against a fake issuer). Not run against app.hypersona.org: merges only once both are released and the consent screen offers background use."
---

Get a storage token for a person's data from your server, with no person signed in, for example to sync a calendar each night. Your server proves who it is with its own key, following the Linked Web Storage self-issued CID authentication suite. It works only for a persona whose person let your app work while they are away.

## Before you start

- A registered app whose client id is an `https` address you control, for example `https://digest.example/cid`.
- A person who connected your app and left **Works while you're away** switched on, on the approval page. Without it, every attempt answers `invalid_grant`. The approval page shows that switch only when your app asks for it at Connect: pass `whileAway: true` next to `access` to `OAuthSession`. On the wire, each object of `authorization_details` is then sent a second time with `"assignee"` set to your client id, which asks for the same access for your app itself. Hypersona refuses the request when your document from step 2 lists no key yet, so publish it first.
- The address of that persona's storage, `{base}/p/{personaId}/storage`, which your app learned when the person connected. `{base}` is the address of the Hypersona service, `https://app.hypersona.org` during the developer preview.

## Steps

1. To make a key pair, generate a P-256 key on your server and keep the private half in its secret store:

   ```js
   const pair = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify'])
   const publicJwk = await crypto.subtle.exportKey('jwk', pair.publicKey)
   const privateJwk = await crypto.subtle.exportKey('jwk', pair.privateKey)   // never commit or log this
   ```

2. To publish your identity, serve a controlled identifier document at your client id. Its `id` is that address, and it lists the public key under `authentication`:

   ```json
   {
     "@context": ["https://www.w3.org/ns/cid/v1"],
     "id": "https://digest.example/cid",
     "authentication": [{
       "id": "https://digest.example/cid#key-1",
       "type": "JsonWebKey",
       "controller": "https://digest.example/cid",
       "publicKeyJwk": { "kty": "EC", "crv": "P-256", "x": "…", "y": "…" }
     }]
   }
   ```

   Hypersona accepts P-256, P-384 and RSA keys of 2048 bits or more, never a key with private parts. It keeps a copy for up to five minutes, so a key you add or remove can take that long to count.

3. To get a token, create a `ServiceSession` with the private key and pass it to the client:

   ```js
   import { ServiceSession, createClient } from '@hypersona-org/sdk'

   const storage = 'https://app.hypersona.org/p/{personaId}/storage'
   const session = new ServiceSession({
     issuer: 'https://app.hypersona.org',
     clientId: 'https://digest.example/cid',
     storage,
     key: privateJwk,
     keyId: 'key-1',
   })
   const client = createClient({ storage, auth: session })
   ```

   The session signs a one-minute token, exchanges it for a five-minute storage token, and does that again before it expires. Each signed token is used once.

## Without the SDK

Sign a JWT with header `{"alg": "ES256", "kid": "key-1"}` and claims `iss` and `sub` set to your client id, `aud` set to `{base}`, `iat`, `exp` at most ten minutes later, and a fresh `jti`. Post it to `{base}/oauth/token`:

| Parameter | Value |
| --- | --- |
| `grant_type` | `urn:ietf:params:oauth:grant-type:token-exchange` |
| `subject_token` | The signed JWT |
| `subject_token_type` | `urn:ietf:params:oauth:token-type:jwt` |
| `resource` | `{base}/p/{personaId}/storage`, or any address under it |

## If it is refused

| Answer | Why |
| --- | --- |
| `invalid_request` | The JWT itself: another algorithm, `iss` and `sub` that differ, a wrong `aud`, an expired token or one that lives longer than ten minutes. |
| `invalid_target` | `resource` names no storage on this service. |
| `invalid_grant` | The person has not let your app work while they are away, turned it off or disconnected your app; the key does not match your document; or the JWT was used before. |

The token reads and writes only what the person granted, like any token your app gets. See [Token exchange for LWS storage](../../patterns/token-exchange/) for how the token is limited.
