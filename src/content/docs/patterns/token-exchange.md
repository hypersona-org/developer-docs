---
title: "Token exchange for LWS storage"
description: "A client that holds a Hypersona ID token can exchange it for a short-lived storage access token. That token is limited by the client's grant."
mode: explanation
verified:
  commit: 091894facc12a62ce32064a3870fa45212cd6d7b
  evidence: "The exchange ran against 34127fa. The resource as the requested address and its realm as aud ran in TokenExchangeTest of hypersona-app THU-1127 (LWS OAuth profile, w3c/lws-protocol 44b0657). The grant check and the grant_id claim were read in code at this commit (TokenExchange, ConsentTokens.issueExchange)."
---

Token exchange turns an ID token into a five-minute access token for one persona's storage. It follows RFC 8693, and the token it returns is an RFC 9068 `at+jwt`. It exists because the LWS (Linked Web Storage) protocol authenticates clients this way.

```mermaid
sequenceDiagram
  participant Client
  participant AS as Hypersona authorization server
  participant Store as LWS storage
  Client->>AS: /oauth/token (token exchange, ID token, resource)
  AS-->>Client: at+jwt access token, 300 seconds
  Client->>Store: LWS request with the access token
  Store-->>Client: Resource
```

## The exchange takes an ID token and the address you asked for

The client posts to `{base}/oauth/token` with:

| Parameter | Value |
| --- | --- |
| `grant_type` | `urn:ietf:params:oauth:grant-type:token-exchange` |
| `subject_token` | An ID token whose subject is the persona |
| `subject_token_type` | `urn:ietf:params:oauth:token-type:id_token` |
| `resource` | The address that answered 401, such as `{base}/p/{personaId}/r/{id}`, or the storage `{base}/p/{personaId}/storage` |
| `client_id` | The client the ID token was issued to |

The server maps `resource` to its realm, the storage that holds it, and puts that storage in the token's `aud`. Before you use the token, check that `aud` includes the `realm` of the 401 challenge, as the LWS OAuth profile requires. An address outside any storage of the service is `invalid_target`.

The ID token must come from an issuer the persona's identifier document lists. Today that is Hypersona itself, so the ID token is the one a client received from the authorization code flow with `openid` in `scope`.

The answer is an access token with `token_type` `Bearer`, `expires_in` 300, and `issued_token_type` `urn:ietf:params:oauth:token-type:access_token`. There is no refresh token.

## The exchanged token is limited by the grant

The client must have a live grant for the persona. Without one, the exchange answers `invalid_grant`. The exchanged token carries that grant's `grant_id`, and the server filters every call by it, as it does for a token from the authorization code flow. [Grants and consent](../../understand/grants/) describes the record.

## Where to look things up

Endpoints and metadata fields are in [OAuth endpoints and tokens](../../reference/oauth/).
