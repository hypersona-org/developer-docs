---
editUrl: false
next: false
prev: false
title: "Timed"
---

What says when an event happens: the fields of the `calendar` package's `Event` that `occurrences` reads.

## Properties

### allDay?

> `optional` **allDay?**: `boolean`

***

### end?

> `optional` **end?**: `string`

***

### exceptions?

> `optional` **exceptions?**: `string`[]

The start of each time that is skipped.

***

### recurrence?

> `optional` **recurrence?**: `string`

The value of an RRULE, such as `FREQ=WEEKLY;BYDAY=TU`.

***

### start

> **start**: `string`

***

### timeZone?

> `optional` **timeZone?**: `string`

The IANA name of the time zone the event is planned in. A repeating event keeps its hour there.
