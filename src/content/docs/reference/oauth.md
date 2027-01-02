---
title: "OAuth endpoints and tokens"
description: "Hypersona's authorization server: discovery documents, the authorize and token endpoints, the tokens they issue, and the errors they return."
mode: reference
verified:
  commit: 091894facc12a62ce32064a3870fa45212cd6d7b
  evidence: "Phone and desktop redirects (THU-459, app 8.3.0): read in code at 59c655e7 (PrivateUseScheme, Redirects, ClientRegistrationRules) and ran there in PrivateUseSchemeTest, ClientRegistrationRulesTest, DocumentChecksTest, AuthorizationServerTest.aPhoneAppSignsInOnItsOwnSchemeAndOnAnyLoopbackPort and ConsentBrowserTest; not tried on a phone. The openid rule for ID tokens, the persona identifier document and OpenID Provider metadata (verified through discovery, as the LWS OpenID Connect suite describes) were checked against the tests of the CID slice (AuthorizationServerTest), not run against an instance. Discovery, the authorization code flow with PKCE, refresh, token exchange, and the errors ran against 34127fa with a grant inserted by hand. Pushed authorization, client registration, the owner scope, the nonce rule, and the grant check on token exchange were read in code at this commit (AuthorizationServer, ConsentConnect, ParResource, DeveloperClientsApi, ReviewedClients, TokenExchange). The lines on how a first grant is reached were updated for PR #104, the lines on your own app for the developer app review change, and the lines on plain authorize for registered apps, each checked against its tests (AuthorizationServerTest, DeveloperClientsTest), not run against an instance. The login_hint and prompt lines were checked against PersonaChoiceFlowTest (THU-421), not run against an instance. The revocation endpoint, the second use of a code, the at+jwt type, the repeated-parameter rule, the new metadata fields and the client document cache were checked against AuthorizationServerTest and RemoteClientMetadataTest (ran, 23 Nov 2026), not run against an instance. Updated 2 Dec 2026, read in code at 2dd21956 and not run: 401 for an unknown client and 400 for a bad redirect (AuthorizationServer, ConsentConnect), the state limit, the optional nonce, the client document cache, and token exchange for pre-trusted clients only with its 300-second survival (TokenExchange, ConsentTokens). Updated 10 Dec 2026 for the email scope (hypersona-app pull request 906, EmailScopeTest ran locally; not run against an instance; merge this only once that release is live). Updated 11 Dec 2026: scopes_supported lists openid only again (hypersona-app pull request 914, EmailScopeTest ran locally; not run against an instance; merge only once that release is live). Updated 14 Dec 2026 for My circle (app 7.16.0): the circle routes, their reasons and the who-can-connect rows were read in code at hypersona-app main 0ab4021 (DeveloperCircleApi, AppCircles.mayUse, RegisteredClient usableBy via ConsentClients and MintingOwner); AuthorizationServerTest.aCircleMemberConnectsAnUnreviewedAppUntilTheDeveloperTakesThemOut ran in CI. Updated 22 Dec 2026: only the words for the people a developer invites changed (hypersona-app 1140, read in code: DeveloperCircleApi and AppCircles keep the routes, the fields and the status codes). On 26 Dec 2026 a storage as login_hint ran in Chromium with SDK 0.15.0 in Folio and in Chronicle, against service version 8.5.0, for an account with two personas: after the session ended, Connect again led back to the persona that was in use. Updated 23 Dec 2026: what purpose may hold (hypersona-app branch claude/app-reason-text-thu-1227, AuthorizationDetailsParseTest ran locally; not run against an instance; in release 8.6.0). Updated 26 Dec 2026 for the switch to one identifier per person (HYPERSONA_OP_SUBJECT=person, THU-384), merge and release only once it is on in production: read in code at hypersona-app v8.5.0 (ConsentTokens, TokenExchange, AuthorizationServer, server.md 'Who a token's subject is') and in its tests PersonSubjectTokensTest, AuthorizationServerTest and PersonaHintTest; not run against production. Updated 27 Dec 2026 for services that sign in for themselves: the jwt subject token type, assignee, the exchange, a JWT used twice (with and without jti), a lifetime over ten minutes, a jti of 257 characters, a wrong aud, a clock that is off, an unknown resource and a stopped app ran against a local server at version 8.5.0 (8b74a874) with person subjects on; that ID token exchange is open only to pre-trusted clients was read in code there (ReviewedClients). Updated 28 Dec 2026: the exchange of an app's own access token ran against an instance of v8.7.0 (89f308c2) with SDK 0.17.1; its lifetime was read in code (TokenExchange). Updated 30 Dec 2026, version 8.8.0: the three metadata fields that were missing, unsupported_response_type and unsupported_grant_type ran against the hosted service. The access-request type was read in code at v8.8.0 (AuthorizationDetails, PushedRequests) and not run. Updated 1 Jan 2027, version 8.9.0, live since that day: the four names in the metadata ran against the hosted service; the two names in requests, token responses and ID tokens were read in code at v8.9.0 and ran in its AuthorizationDetailsTest and AuthorizationServerTest. Updated 2 Jan 2027, version 8.9.0, for shared_with_me (THU-1430): shared_with_me_supported ran against the hosted service on 1 Jan 2027; the field and the step ran in the server tests AuthorizationDetailsParseTest and SharedPermissionScreensTest, not against an instance. subject_token_types_supported was read from the metadata of https://app.hypersona.org on 2 Jan 2027. Updated 2 Jan 2027 for several personas in one approval, on in production since that day: multiple_personas_supported and the four subject token types were read from the metadata of https://app.hypersona.org. The field and its refusals, the page, other_personas, the exchange, its repeat within and after 30 seconds, the crossing with a refresh and a persona the approval did not name ran in the server tests ConnectTogetherApiTest and ConnectTogetherTest at hypersona-app a78e8234; not run against the hosted service."
---

Hypersona is its own OAuth authorization server. `{base}` is the address of the Hypersona service, and it is also the issuer. A token's subject, `sub`, is the person who signed in, written `{base}/cid/o/{personId}`. A storage token still opens one persona only. An agent's token for `{base}/mcp` reaches [the personas the person put on its connection](../../agents/mcp/#one-connection-can-reach-several-personas). [Which persona a token is for](#which-persona-a-token-is-for) says where to read it.

## Endpoints

| Method and path | What it is |
| --- | --- |
| `GET /.well-known/oauth-protected-resource` | Protected resource metadata. A suffix path, such as `/mcp`, is accepted. No credential. `bearer_methods_supported` is `header`: send the token in `Authorization`. |
| `GET /.well-known/oauth-authorization-server` | Authorization server metadata (RFC 8414). No credential. |
| `GET /.well-known/openid-configuration` | OpenID Provider metadata, for a verifier that starts from an ID token's `iss`. No credential. A field it shares with the authorization server metadata has the same value. |
| `POST /oauth/par` | Pushed authorization request (RFC 9126). `application/x-www-form-urlencoded`. |
| `GET /oauth/authorize` | Authorization endpoint. |
| `POST /oauth/token` | Token endpoint. `application/x-www-form-urlencoded`. |
| `POST /oauth/revoke` | Token revocation (RFC 7009). `application/x-www-form-urlencoded`. |
| `GET /jwks` | Signing keys. |
| `GET /cid/o/{personId}` | The person's identifier document. It lists the issuer whose ID tokens are accepted for that person. No credential. |
| `GET /cid/{personaId}` | The persona's identifier document. It lists the same issuer, and the persona's storage. No credential. |

## Authorization server metadata

| Field | Value |
| --- | --- |
| `issuer` | `{base}` |
| `authorization_endpoint` | `{base}/oauth/authorize` |
| `token_endpoint` | `{base}/oauth/token` |
| `pushed_authorization_request_endpoint` | `{base}/oauth/par` |
| `jwks_uri` | `{base}/jwks` |
| `revocation_endpoint` | `{base}/oauth/revoke` |
| `revocation_endpoint_auth_methods_supported` | `none` |
| `scopes_supported` | `openid`. The `owner` and `email` scopes are served to the clients allowed to ask for them but are not listed. |
| `response_types_supported` | `code` |
| `response_modes_supported` | `query` |
| `grant_types_supported` | `authorization_code`, `refresh_token`, `urn:ietf:params:oauth:grant-type:token-exchange` |
| `subject_token_types_supported` | `urn:ietf:params:oauth:token-type:id_token`, `urn:ietf:params:oauth:token-type:jwt`, `urn:ietf:params:oauth:token-type:access_token`, `urn:ietf:params:oauth:token-type:refresh_token` |
| `subject_identifier_types_supported` | `https` |
| `code_challenge_methods_supported` | `S256` |
| `prompt_values_supported` | `none`, `consent`, `select_account` |
| `authorization_details_types_supported` | `https://hypersona.org/ns/rar#persona-data` and `https://hypersona.org/ns/rar#access-request`, and both under their [earlier names](#earlier-names). See [Pushed authorization](#pushed-authorization). |
| `token_endpoint_auth_methods_supported` | `none` |
| `client_id_metadata_document_supported` | `true` |
| `authorization_response_iss_parameter_supported` | `true` |
| `share_recipients_supported` | `true`: an app may ask to see whom the person shares with. See [Pushed authorization](#pushed-authorization). |
| `shared_with_me_supported` | `true`: an app may ask to use what others share with the person. See [Pushed authorization](#pushed-authorization). |
| `multiple_personas_supported` | `true`: an app may ask for [several personas in one approval](#several-personas-in-one-approval). |

## Clients

A client is identified by the URL of its client metadata document. Clients are public: there is no client secret.

`/oauth/authorize` without `request_uri` accepts a fixed, pre-trusted list. The list is in code, not configuration:

- `https://claude.ai/oauth/mcp-oauth-client-metadata` (Claude)
- `https://claude.ai/oauth/claude-code-client-metadata` (Claude Code)
- `https://chatgpt.com/oauth/client.json` (ChatGPT)
- `https://chatgpt.com/oauth/codex/client.json` (Codex)
- `https://vscode.dev/oauth/client-metadata.json` (Visual Studio Code)
- `https://zed.dev/oauth/client-metadata.json` (Zed)
- `https://goose-docs.ai/oauth/client-metadata.json` (goose)
- `https://opencode.ai/oauth/opencode/client.json` (opencode)
- `https://cursor.com/oauth/mcp-client.json` (Cursor, also called Grok Build)
- Hypersona's own admin front end, the only client that may ask for the `owner` scope

For those clients `redirect_uri` must be one the document lists, with no query or fragment. A `http://localhost` or `http://127.0.0.1` address listed without a port also matches the same address on any port. A redirect to the person's own computer never gets a code without the person pressing Continue, even when the persona already has a grant for the client, and `prompt=none` answers `interaction_required`. VS Code's `https://vscode.dev/redirect` and Cursor's callbacks on `https://www.cursor.com` count as one, because they hand the code on to the address named in `state` or to the desktop app, which can be on the person's computer. Cursor's document also lists `https://grok.com/connectors-oauth-exchange-code/`, Grok's own server: a code for it also always needs Continue, so a grant the person gave Cursor never reaches Grok without them seeing it.

Any other client gets `401` `invalid_client` at `/oauth/par`, `/oauth/authorize` and `/oauth/token`, unless it is a [registered app](#your-own-app). A browser that opens `/oauth/authorize` sees a page that says the app cannot connect yet and that nothing was shared.

Hypersona keeps a copy of a client metadata document for the time its `Cache-Control: max-age` says, at least a minute and at most an hour. After that it fetches the document again. A redirect, a 4xx answer or a document that no longer passes the checks ends the copy at once, so for those clients removing a redirect address takes effect within the hour. While your host does not answer or answers 5xx, the last good copy is used for at most a day.

## Your own app

A signed-in, approved account can register its own client with `POST {base}/api/admin/developer/clients`: either the URL of a client metadata document, which the server fetches over HTTPS from a public address, or a name, slug, and redirect addresses for a document Hypersona hosts. A hosted document lives at `{base}/clients/{developer name}/{slug}`. You pick your developer name once, with `POST {base}/api/admin/developer/namespace` and a body `{"namespace": "..."}`, before you register a hosted app. Nobody else can take it and it cannot change. A registered client's redirect origins are allowed for cross-origin requests.

A registered app can use a pushed request (`POST {base}/oauth/par`) and then send the person to `/oauth/authorize` with the `request_uri`, or send a plain `/oauth/authorize` request. Either way `redirect_uri` must be one of the redirect addresses it registered, spelled exactly so, with no query or fragment. Only a loopback address registered without a port matches more: the same address on any port.

### Redirects of phone and desktop apps

A phone or desktop app opens the sign-in in the person's browser and gets the answer back on one of three kinds of address (RFC 8252):

| Kind | Example | Rule |
| --- | --- | --- |
| A link the app claims | `https://app.example/callback` | An ordinary `https` redirect address, opened by the app through universal links or app links. |
| The app's own scheme | `org.hypersona.app.acme.pantry-notes:/callback` | One slash after the colon, and no host, query or fragment. The scheme is the client ID's address in reverse, as below. |
| A loopback address | `http://127.0.0.1/callback` | Registered without a port, it matches any port, so a desktop app can listen on a free one. The token request names the port the code was sent to. |

Any program can claim any scheme on a device, so Hypersona accepts only the scheme that belongs to the client:

- **Hypersona hosts the document**, `{base}/clients/acme/pantry-notes`: exactly one scheme, `org.hypersona.app.acme.pantry-notes`. That is the host in reverse, the developer name and the app link name.
- **The app has its own document**, `https://app.example/client.json`: `example.app`, or that with more labels after it, such as `example.app.notes`.

Registering another scheme is refused with `400`, and the message names the right one. A code for an app's own scheme or a loopback address always needs a click from the person, also when they already gave the app access, and `prompt=none` answers `interaction_required`. An app's own scheme is not a browser origin, so it allows no cross-origin requests.

### Review

Until Hypersona reviews the app, only the account that registered it and the accounts of the people it invited see the consent screen. Any other account gets `403` and a page that says the app is not reviewed yet, with no consent form and no redirect to the app. Once Hypersona marks the app reviewed, any approved account can connect it.

`GET {base}/api/admin/developer/clients` lists your apps. Each one has `review`:

| `review` | Who can connect it |
| --- | --- |
| `unreviewed` | Your own account and the people you invited. |
| `in_review` | Your own account and the people you invited. You asked for review with `POST {base}/api/admin/developer/clients/review-requests` and a body `{"clientId": "..."}`. |
| `reviewed` | Any approved account. |

### The people you invite to an app

These are the people you let use an app before Hypersona reviews it ([Let people use your app before review](../../apps/review/#let-people-use-your-app-before-review)). The API calls them the app's circle. With a signed-in session:

- `GET {base}/api/admin/developer/circle?clientId=...` answers `members`, each with `email` and `invitedAt`, oldest first; `allowed`, how many people your plan lets each app have besides you (`-1` for no limit); and `higherPlan`, whether a higher plan allows more.
- `POST {base}/api/admin/developer/circle` with `{"clientId": "...", "email": "..."}` adds a person by the address they sign in with and answers `201`, also when you invited them before. Hypersona sends them an invitation email.
- `DELETE {base}/api/admin/developer/circle?clientId=...&email=...` takes them out and answers `204`. It turns off the app's access in every persona of theirs.
- `GET {base}/api/admin/developer/circle/overview` answers this for all your apps at once: `members` maps each app's client ID to how many people you invited (apps with nobody are left out), with `allowed` and `higherPlan`.

A refused invite is a problem with `reason`:

| Status | `reason` | Why |
| --- | --- | --- |
| `400` | `address` | Not an email address. |
| `400` | `self` | Your own verified address: you always use your app. |
| `409` | `full` | Your plan allows no more people. The people you invited stay. |
| `409` | `public` | Hypersona reviewed the app, so anyone can use it. |

Another account's app, an unknown client ID or no sign-in is `404`. Invites count against a limit of 10 a minute and 40 an hour for your account ([Limits](../limits/)).

To ask for review, the app needs a terms of service and a privacy policy: `tos_uri` and `policy_uri` in its own client ID document, or `tosUri` and `policyUri` when you register a hosted app. [Client ID document checks](../client-id-document/) lists every check a document has to pass, and how to fix each one. A changed link of a reviewed hosted app waits for a check, and people see the reviewed link until then.

Before your first review request, say who publishes your apps with `PUT {base}/api/admin/developer/publisher`: a person (`kind` `person`, with `name`, `country` and `email`) or an organisation (`kind` `organisation`, also with `companyNumber`, `address` and `website`). You state it once for your account and it covers every app. People see a person's name and country, and every detail of an organisation, on the app's page and the consent screen. Hypersona keeps a person's email and never shows it. A change waits for a check on each reviewed app, and people see the reviewed details until then.

## Authorize

`GET /oauth/authorize`. The person must be signed in to Hypersona with an approved account.

| Parameter | Rule |
| --- | --- |
| `response_type` | `code` |
| `client_id` | A pre-trusted client or a registered app. |
| `redirect_uri` | Listed in the client's metadata document, or registered for the app. |
| `code_challenge`, `code_challenge_method` | PKCE (Proof Key for Code Exchange). The method is `S256`. |
| `resource` | Optional. `{base}/p/{personaId}/storage` or `{base}/mcp`. Left out, it means the storage of the persona that connects, so an app does not need the persona's id before sign-in. See [Find the persona after sign-in](#find-the-persona-after-sign-in). |
| `state` | Required. At most 500 characters. |
| `scope` | Optional. At most 500 characters. `owner` is refused for any client but Hypersona's admin front end. `email` is refused for any client Hypersona has not allowed to ask for it: it is not open to every app. For an allowed client the approval page shows the person the email address they sign in with and that the client will see it, and the person agrees by connecting, once for each persona. |
| `nonce` | Optional. At most 128 characters. Without it, a request whose `scope` contains `openid` still passes, and the answer carries no ID token. |
| `login_hint` | Optional. A persona of the signed-in account: the address of its storage, `{base}/p/{personaId}/storage`, its identifier, `{base}/cid/{personaId}`, or the bare id. At most 600 characters. A persona the account does not own is ignored. See [Let people choose a persona](../../apps/choose-a-persona/). |
| `prompt` | Optional. `none`, `consent`, `select_account`, or `consent select_account`. `login` is ignored. `none` cannot be combined with another value. |
| `request_uri` | Instead of the parameters above: the `request_uri` from `/oauth/par`. See [Pushed authorization](#pushed-authorization). |

Success is HTTP 302 to `redirect_uri` with `code`, `state`, and `iss`.

| Outcome | Answer |
| --- | --- |
| Unknown client | HTTP 401 `{"error":"invalid_client"}`. No redirect. |
| A redirect address the client does not list | HTTP 400 `{"error":"invalid_request"}`. No redirect. |
| `prompt=none` and a page would be needed | Redirect with `error=login_required` (not signed in), `consent_required` (the persona does not allow the client yet), `account_selection_required` (several personas and no hint) or `interaction_required` (the redirect is on the person's computer, such as `http://localhost`, or an app's own scheme, so the person presses Continue first) |
| Not signed in | A browser is sent to the Hypersona sign-in page and comes back to this request after sign-in. Any other caller gets HTTP 401 `{"error":"login_required"}`, with no redirect. |
| A missing or malformed parameter | Redirect with `error=invalid_request` |
| A `response_type` other than `code` | Redirect with `error=unsupported_response_type`. `POST /oauth/par` answers `400` with the same error. |
| A `resource` that is not the storage of one of the account's personas, or `/mcp` | Redirect with `error=invalid_target` |
| Account not approved | Redirect with `error=access_denied` |
| No persona connects without a page, or `prompt` asks for one | The consent screen, as for a pushed request below. A named persona, or the only persona, with a live grant for the client connects without one, unless the redirect is not `https`, such as an app's own scheme or an address on the person's computer (`localhost`, `127.0.0.1`, `[::1]`): then the screen asks for one click on Continue. |
| `owner` or `email` scope from a client that may not ask for it | Redirect with `error=invalid_scope`. `POST /oauth/par` answers `400` `invalid_scope`. |

An error redirect also carries `state` and `iss`.

## Pushed authorization

`POST /oauth/par` accepts the pre-trusted clients, with a `redirect_uri` their metadata document lists, and registered apps, with a `redirect_uri` they registered. It takes `client_id`, `redirect_uri`, `response_type` `code`, `code_challenge` and `code_challenge_method` `S256`, `state`, `resource`, `authorization_details`, and optionally `scope`, `nonce`, `login_hint` and `prompt`, with the same rules as above. The answer is HTTP 201 with `request_uri` and `expires_in`, and `Cache-Control: no-store`.

`authorization_details` is a JSON array of entries of type `https://hypersona.org/ns/rar#persona-data`, each naming data types and actions (RFC 9396):

- The actions of an entry apply to its own data types only, so one request can ask to read one kind and to read and add another. A type named in two entries gets the actions of both.
- An entry that asks for `read`, `create`, `modify` or `delete` names at least one data type.
- Every data type is the IRI of a shape ShapeHub holds: access is given by shape. A request that names anything else, such as a bare `rdf:type`, is HTTP 400 `invalid_authorization_details`.
- All entries name the same `purpose` and `expires_in`, or leave them out.
- `purpose` is the app's reason in its own words, which the consent screen shows. Write it as plain text: line breaks and other white space become one space, and a longer text is cut at 2,000 characters. A control character, an invisible character such as a soft hyphen or a direction mark, or more than four accents on one letter is HTTP 400 `invalid_authorization_details`.
- An app that also works while the person is away sends every entry a second time, with `assignee` set to its own client ID and nothing else changed. The consent screen then asks "Works while you're away". The app's client ID document has to list a key ([below](#a-service-signs-in-for-itself)). Without one, or when the two sets ask for different things, the answer is HTTP 400 `invalid_authorization_details`.
- `"share_recipients": true` in an entry is for an app that shows [who the person shares with from it](../../apps/share/#see-who-the-person-shares-with). The consent screen then asks the person whether it may. Without the field it asks nothing about this.
- `"shared_with_me": true` in an entry is for an app that shows [what others share with the person](../../apps/shared-with-you/). The consent screen then asks the person whether it may. Without the field it asks an app's person nothing about this. An assistant that connects to `{base}/mcp` needs no field: its person is always asked.
- `"multiple_personas": true` asks for [several personas in one approval](#several-personas-in-one-approval). Entries that give it all give the same value. Anything but `true` or `false` is HTTP 400 `invalid_authorization_details`.

The consent screen switches on, for each kind, the actions asked for it.

The second type, `https://hypersona.org/ns/rar#access-request`, points at a request an agent already made. An agent whose MCP call answered with an approval link can send the person through sign-in instead of the link:

```json
[{ "type": "https://hypersona.org/ns/rar#access-request", "identifier": "req_..." }]
```

`identifier` is the `approvalRequest` of `request_access`, or the `approval_request` of a refused call. The request must belong to the same client and still wait for the person; anything else is HTTP 400 `invalid_authorization_details`.

### After the push

The person then opens `GET /oauth/authorize?client_id=...&request_uri=...`, signed in. A browser that is not signed in goes to the sign-in page first; any other caller gets HTTP 401 `login_required`.

| Situation | Answer |
| --- | --- |
| A named persona, or the only persona, has a live grant for the client | A redirect with a code. |
| Otherwise | The consent screen. Approving writes the grant and redirects with a code. Refusing redirects with `error=access_denied`. |

The request lasts 10 minutes from the moment the browser is sent to sign in, so a slow sign-in still reaches the consent screen, and the `request_uri` stays single-use. From the consent screen the person has 10 minutes to decide, whatever `expires_in` said. Past that, the decision is refused and no grant is written.

## Token

`POST /oauth/token`. Any body that is not a form, JSON included, is HTTP 400 `invalid_request`, and so is a parameter sent twice. A `grant_type` that is not in the table is HTTP 400 `unsupported_grant_type`. Every answer is `Cache-Control: no-store`.

| `grant_type` | Parameters | Answer |
| --- | --- | --- |
| `authorization_code` | `client_id`, `code`, `redirect_uri`, `code_verifier`, `resource` (the one from the authorization request; left out when that request left it out) | `access_token`, `refresh_token`, `token_type` `Bearer`, `expires_in` 300, and `authorization_details` with the grant's scope: one entry per set of actions, listing the kinds that have them, with `discover` on each entry when the grant allows discovery. Until 1 July 2027 each entry is there under [two names](#earlier-names). Each entry's `locations` holds one address, where the persona's storage is: `{base}/p/{personaId}/`. `id_token` only when the authorization request's `scope` contained `openid`. |
| `refresh_token` | `client_id`, `refresh_token`, `resource` (as for the code) | The same fields, with a new refresh token. `id_token` only when the original request's `scope` contained `openid`, with the original `nonce`. |
| `urn:ietf:params:oauth:grant-type:token-exchange` | `client_id`, `subject_token`, `subject_token_type`, `resource` (the address that answered 401, or the storage; the token's `aud` is the storage that holds it). `resource` is required, and must be in the storage of the persona the ID token's connection is for. To open what another person shares, `subject_token` is [your app's own access token](#open-another-persons-storage) and `resource` is that person's storage. | `access_token`, `token_type` `Bearer`, `expires_in` 300, `issued_token_type`. With a refresh token as `subject_token`, for [several personas](#several-personas-in-one-approval), also a `refresh_token` and `authorization_details`, as for the code. |

- **A code is used once.** When the same client sends a used code again with its `code_verifier`, the answer is `invalid_grant` and every token the first use gave is revoked, because the code may have been stolen.
- **A refresh token is replaced on each use.** An old one sent again within 30 seconds of being replaced is answered once more with new tokens, so a client whose answer was lost can repeat the request. Any other use of an old refresh token revokes the whole family, and the person signs in to that app again.
- **`grant_id` is not a parameter.** A request that sends it is `invalid_request`.

### Open another person's storage

An app trades its own access token for one on the storage of a person who shares something with its person. The parameters are `client_id`, the access token for the person's storage as `subject_token`, `subject_token_type` `urn:ietf:params:oauth:token-type:access_token`, and the other storage as `resource`. The person must have let the app see what others share. The answer is an access token for at most 300 seconds, never longer than the one traded, with no refresh token. It reads what is both shared and in the app's own grant. [Open what others share](../../apps/shared-with-you/) has the steps and the errors.

### A service signs in for itself

A server can get a token with nobody signed in, for a persona whose person let the app work while they are away. It signs a JWT with its own key, following the Linked Web Storage self-issued identity suite, and exchanges it. [Work while the person is away](../../how-to/sign-in-as-a-service/) does this with the SDK.

The app's client ID document is also its W3C Controlled Identifier document. It has `id`, the same address as `client_id`, and `authentication`, a list of up to ten `JsonWebKey` methods whose `controller` is that address. A key is public, and P-256, P-384 or RSA of 2048 bits or more. Hypersona keeps a copy of the keys for at most five minutes, or less when the document's `Cache-Control` says so.

| Part of the JWT | Rule |
| --- | --- |
| `alg` | `ES256`, `ES384`, `RS256` or `PS256` |
| `kid` | The method's `id`, or the part after its `#` |
| `iss`, `sub` | Both the client ID |
| `aud` | `{base}` |
| `iat`, `exp` | Required, at most ten minutes apart |
| `jti` | Optional. A new value for each JWT, at most 256 characters. With or without it, a JWT works once. |

Post it to `/oauth/token` with `grant_type` `urn:ietf:params:oauth:grant-type:token-exchange`, the JWT as `subject_token`, `subject_token_type` `urn:ietf:params:oauth:token-type:jwt`, and the persona's storage as `resource`. The answer is an access token for 300 seconds, with no refresh token. The token has the claims of any other access token, and `act` with the client ID as its `sub`.

| Error | Why |
| --- | --- |
| `invalid_request` | A rule in the table is broken, or the JWT has expired. |
| `invalid_target` | `resource` is in no storage of this service. |
| `invalid_grant` | The person did not let the app work while they are away, stopped it, disconnected the app, or their access ended. Also when no key in the document verifies the JWT, or the JWT was used before. The answer does not say which. |

## Several personas in one approval

An app works in one persona unless it asks for more. With `"multiple_personas": true` in an entry of `authorization_details`, the consent screen has a switch for each persona of the person, and one answer counts for every persona they switch on, ten at most. The person may switch on just one, and somebody with one persona sees the ordinary screen.

The request goes through `/oauth/par` and names the kinds it is for. Together with a `resource` that is one persona's storage it is HTTP 400 `invalid_authorization_details`. `prompt=select_account` shows the switches again, with the connected personas on, so the person can add one.

The code gives the tokens of one persona, as ever. The token response then also has `other_personas`, with an object for each other persona:

```json
{
  "access_token": "...",
  "refresh_token": "...",
  "token_type": "Bearer",
  "expires_in": 300,
  "other_personas": [
    { "resource": "{base}/p/{personaId}/", "name": "Work" }
  ]
}
```

For each of them, exchange the refresh token you just got for a connection of its own, with `POST /oauth/token`:

| Parameter | Value |
| --- | --- |
| `grant_type` | `urn:ietf:params:oauth:grant-type:token-exchange` |
| `client_id` | Your app's client ID |
| `subject_token` | The newest refresh token of the first persona |
| `subject_token_type` | `urn:ietf:params:oauth:token-type:refresh_token` |
| `resource` | The `resource` of the other persona. Its storage is `storage` under that address. |

The answer has an `access_token` and a `refresh_token` for that storage, and no ID token. Its `authorization_details` say what the person allows there, which can be less or more than in the first persona. From then on each persona's connection is refreshed, turned off and revoked by itself. When the person was connected there already, revoke the refresh token that this one replaces: a new approval does not end it.

- **Within ten minutes of the approval, once for each persona.** Later is `invalid_grant`. When an answer is lost, repeat the request once, within 30 seconds. A second repeat, or a later one, looks as if two hold the token: it is `invalid_grant` and ends every connection of that approval. So never put this request in a retry loop.
- **Refresh and exchange one after the other.** An exchange with a refresh token that was replaced less than 30 seconds ago is `invalid_grant` and ends nothing: send it again with the newest one. With one that was replaced longer ago, it ends every connection of that approval.
- **A `resource` that the approval did not name** is `invalid_target`, whether or not that persona exists.

The SDK does all of this with `multiplePersonas: true`: see [Work in several personas](../../apps/several-personas/).

## Revocation

Call `POST /oauth/revoke` when the person signs out of your app or disconnects it. It takes `client_id`, `token` and optionally `token_type_hint` (`refresh_token` or `access_token`), and answers HTTP 200 with no body, also for a token that is unknown, expired or already revoked.

- It ends the token's whole family: every refresh token that came from the same code, every access token minted from them, and any later exchange of their ID tokens.
- An access token already obtained by token exchange stays valid until it expires, at most 300 seconds.
- A token issued to another client is `invalid_request` and stays valid.
- It does not end the person's grant. The next authorization request connects again without asking, unless the person disconnects the app in Hypersona.

## Tokens

All tokens are JWTs signed with ES256. Verify them with the keys at `/jwks`. Access tokens carry `typ` `at+jwt` (RFC 9068). ID tokens are signed with ES256 only. OpenID Connect Discovery asks every provider to offer RS256 as well; Hypersona does not, so a client library that accepts only RS256 cannot verify its ID tokens.

| Token | Claims | Lifetime |
| --- | --- | --- |
| Access token from the code flow, `typ` `at+jwt` | `iss`, `sub`, `aud`, `client_id`, `grant_id`, `iat`, `exp`, `jti` | 300 seconds |
| Access token from token exchange, `typ` `at+jwt` | `iss`, `sub`, `aud`, `client_id`, `grant_id`, `iat`, `exp`, `jti` | 300 seconds |
| ID token, only for `scope` with `openid` | `iss`, `sub`, `aud` and `azp` (the client), `nonce` when one was sent, `name` (the name the person chose to be shown by, absent when they chose none), `https://hypersona.org/ns/claims#persona_name` (the name of the persona), `iat`, `exp`, `jti`. With the `email` scope, for an allowed client and after the person connected on a page that showed the address: `email` and `email_verified` (always `true`: an address the identity provider did not verify is never given). | 300 seconds |

An ID token is not accepted on storage or `/mcp`. Present the access token there.

`sub` is the same for every app and every persona of one person. Two connections with the same `sub` can be for two personas, so never use `sub` as the key of the data you keep. Use the persona's storage.

Before 27 December 2026 `sub` named the persona, `{base}/cid/{personaId}`. Tokens from before that day are refused, so each app and agent connects once more. If your app kept data under the old `sub`, take the persona id from the storage address to find it again.

### Which persona a token is for

| Token | Where the persona is |
| --- | --- |
| Access token for storage | `aud`, `{base}/p/{personaId}/storage` |
| Access token for `{base}/mcp` | The grant behind `grant_id`. The `whoami` tool names the personas it reaches, the default first. |
| ID token | Not in the token as an address. The token response beside it says it, in the `locations` of `authorization_details`. |

### Earlier names

Until 1 January 2027 the types of `authorization_details` and the ID token claim for the name of the persona started with `https://hypersona.app/ns/`. They now start with `https://hypersona.org/ns/`. Until 1 July 2027 the service knows both:

- A pushed request may use either name, also both in one request.
- A token response lists each `persona-data` object twice with the same contents, first under the new name and then under the earlier one. Read the objects of one name only.
- An ID token carries the claim under both names.

Use the new names in new code, and change existing code before that day. The TypeScript SDK reads both names since 0.19.0.

## Identifier documents

A person and a persona each have an identifier, and a `GET` of it answers a W3C Controlled Identifier document. Neither holds a name, an email address or a key, and neither links to the other. An unknown identifier is HTTP 404.

| Field | Person, `{base}/cid/o/{personId}` | Persona, `{base}/cid/{personaId}` |
| --- | --- | --- |
| `@context` | `https://www.w3.org/ns/cid/v1`, `https://www.w3.org/ns/lws/v1` | The same |
| `id` | The address itself, the `sub` of this person's tokens | The address itself |
| `service` | One entry of type `https://www.w3.org/ns/lws#OpenIdProvider` whose `serviceEndpoint` is `{base}` | The same entry, and one of type `https://www.w3.org/ns/lws#Storage` whose `serviceEndpoint` is `{base}/p/{personaId}/storage` |

A verifier follows the LWS OpenID Connect authentication suite: it dereferences the ID token's `sub`, finds the `OpenIdProvider` service whose `serviceEndpoint` equals `iss`, and reads `{base}/.well-known/openid-configuration` for `jwks_uri`, where the signing key is.

### Find the persona after sign-in

An app does not know which persona a person will connect, so it can leave `resource` out of the authorization request.

1. Send the authorization request with no `resource`. Add `scope=openid` and a `nonce` when you also want an ID token.
2. Exchange the code at `/oauth/token`, again with no `resource`. The access token is for that persona's storage.
3. Read `locations` from an entry of `authorization_details` in the token response. It holds one address, `{base}/p/{personaId}/`, the same in every entry.
4. Add `storage` to that address. `{base}/p/{personaId}/storage` is the persona's storage, and the `aud` of the access token. A `GET` of it returns the storage description, which lists the storage root, the Type Index, Type Search and the notification service.

A request that leaves `resource` out never gets a token for `{base}/mcp`. That place has to be named.

| `aud` | Accepted on |
| --- | --- |
| `{base}/p/{personaId}/storage` | LWS (Linked Web Storage) for that persona |
| `{base}/mcp` | MCP (Model Context Protocol) |

The `grant_id` points at the grant record. The record, not the token, holds the permissions, so a change to the grant applies to tokens already issued. Exchanging an ID token is open only to the pre-trusted clients; any other client gets `invalid_client`. A registered app exchanges [a JWT it signed itself](#a-service-signs-in-for-itself), or [its own access token](#open-another-persons-storage). A token from token exchange carries the `grant_id` of the client's live grant and is limited by it. With no live grant, the exchange answers `invalid_grant`.

## Sign-in is separate

`/sign-in`, `/login` and `/oidc/callback` sign a person in to Hypersona through an upstream identity provider. They are not OAuth endpoints for clients, and a token from the upstream provider is never accepted on storage or `/mcp`.
