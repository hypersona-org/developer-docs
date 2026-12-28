---
editUrl: false
next: false
prev: false
title: "occurrences"
---

> **occurrences**(`event`, `range`): [`Occurrence`](/reference/api/interfaces/occurrence/)[]

Each time the event happens within the range, in order. A time that began before the range and has not ended is
included. An event without a rule happens once. A rule that cannot be read, or that takes more work than any
calendar's, counts as no rule, so the event still shows at its start.

## Parameters

### event

[`Timed`](/reference/api/interfaces/timed/)

### range

[`Range`](/reference/api/interfaces/range/)

## Returns

[`Occurrence`](/reference/api/interfaces/occurrence/)[]
