---
editUrl: false
next: false
prev: false
title: "CONNECT_ERROR_EVENT"
---

> `const` **CONNECT\_ERROR\_EVENT**: `"hypersona-connect-error"` = `"hypersona-connect-error"`

Fired when `session.start()` fails. `detail.error` is the error and `detail.problem` says it in words; the button is
usable again. The `<hypersona-connect>` element shows `detail.problem` under the button unless this event is cancelled.
