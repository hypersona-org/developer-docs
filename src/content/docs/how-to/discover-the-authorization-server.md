---
title: "Discover the authorization server"
description: "Start from a storage or MCP address and find the authorization endpoint and token endpoint without configuring them by hand."
mode: how-to
verified:
  commit: 34127fa9151c101c1bcbc07a1368da7e9d80cbc1
  evidence: "Ran against an instance of this commit with sign-in required (JDK 25, PostgreSQL 16, a stand-in identity provider in place of Google). The challenge and both metadata documents were requested, and the responses are the ones received. The SDK function was read in code. The section on a request with no token was updated on 19 Nov 2026 against 16b7edf: a POST to /mcp with no credential answered 401 with resource_metadata in WWW-Authenticate, in AuthorizationServerTest and PublicDiscoveryTest at 7efc6c6 and against the staging service. The public storage description, and a presented bad token still getting 401 there, are read in PublicStorageDescriptionTest (#354), not run. subject_token_types_supported was read from the metadata of https://app.hypersona.org on 2 Jan 2027."
---

Find Hypersona's authorization and token endpoints starting from a resource address, so your client does not hard-code them. Discovery needs no account. It is not access to any document.

## Steps

1. To get the challenge, call the resource with a token the server will reject:

   ```shell
   curl -i -H 'Authorization: Bearer none' "$BASE/p/$PERSONA/storage"
   ```

   ```http
   HTTP/1.1 401 Unauthorized
   WWW-Authenticate: Bearer realm="{base}/p/{personaId}/storage", resource_metadata="{base}/.well-known/oauth-protected-resource/p/{personaId}/storage", error="invalid_token"
   ```

   `realm` is the audience a token for this address carries: the persona's storage for anything under `{base}/p/{personaId}`. For an agent, the resource and the realm are `{base}/mcp` and the metadata address ends in `/mcp`.

2. To find the authorization server, `GET` the `resource_metadata` address:

   ```json
   {"resource": "{base}/p/{personaId}/storage", "authorization_servers": ["{base}"]}
   ```

3. To find the endpoints, `GET {base}/.well-known/oauth-authorization-server`:

   ```json
   {"issuer": "{base}",
    "authorization_endpoint": "{base}/oauth/authorize",
    "token_endpoint": "{base}/oauth/token",
    "jwks_uri": "{base}/jwks",
    "response_types_supported": ["code"],
    "grant_types_supported": ["authorization_code", "refresh_token", "urn:ietf:params:oauth:grant-type:token-exchange"],
    "subject_token_types_supported": ["urn:ietf:params:oauth:token-type:id_token", "urn:ietf:params:oauth:token-type:jwt", "urn:ietf:params:oauth:token-type:access_token"],
    "subject_identifier_types_supported": ["https"],
    "code_challenge_methods_supported": ["S256"],
    "token_endpoint_auth_methods_supported": ["none"],
    "client_id_metadata_document_supported": true,
    "authorization_response_iss_parameter_supported": true}
   ```

Your client now has what it needs for the authorization code flow. See [OAuth endpoints and tokens](../../reference/oauth/).

## If you send no token at all

A request that carries no credential gets HTTP 401 on `/mcp` and on a storage resource, with a `WWW-Authenticate` header whose `resource_metadata` names the metadata document. For `/mcp` that is `{base}/.well-known/oauth-protected-resource/mcp`. Continue from step 2 with that address. The storage description itself is public: with no credential it answers 200 and no challenge, so send the rejected token of step 1 to get the challenge there.

## With the TypeScript SDK

The SDK's `discover` function performs steps 2 and 3: it reads the protected-resource metadata, then the authorization-server document.

[Discovery](../../understand/discovery/) explains why finding the server is public and finding documents is not.
