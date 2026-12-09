---
editUrl: false
next: false
prev: false
title: "defineConnectButton"
---

> **defineConnectButton**(`tag?`): `void`

Defines the Connect element under `tag` (default `hypersona-connect`). Does nothing outside a browser or when the tag
is already defined. Importing this module calls it once with the default tag.

```html
<hypersona-connect></hypersona-connect>
<script type="module">
  import { OAuthSession } from '@hypersona-org/sdk'
  import '@hypersona-org/sdk/connect'
  document.querySelector('hypersona-connect').session = new OAuthSession({ ... })
</script>
```

## Parameters

### tag?

`string` = `CONNECT_ELEMENT_TAG`

## Returns

`void`
