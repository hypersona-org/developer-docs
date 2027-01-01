---
editUrl: false
next: false
prev: false
title: "fileCollection"
---

> **fileCollection**\<`D`\>(`client`, `kind`, `options?`): `Promise`\<[`Collection`](/reference/api/interfaces/collection/)\<[`FileData`](/reference/api/type-aliases/filedata/)\<`D`\>\>\>

Reads and writes files of `kind` as entities. The `etag` of an entity covers the body and the metadata.

## Type Parameters

### D

`D`

## Parameters

### client

[`Client`](/reference/api/interfaces/client/)

### kind

[`FileKind`](/reference/api/interfaces/filekind/)\<`D`\>

### options?

[`FileCollectionOptions`](/reference/api/interfaces/filecollectionoptions/)

## Returns

`Promise`\<[`Collection`](/reference/api/interfaces/collection/)\<[`FileData`](/reference/api/type-aliases/filedata/)\<`D`\>\>\>
