---
editUrl: false
next: false
prev: false
title: "TitledContainer"
---

A container and the title its metadata gives it, when it has one.

## Properties

### container

> **container**: `string`

***

### holds?

> `optional` **holds?**: `string`[]

The shapes the documents in this folder declare, at any depth below it, as the server lists them. Absent
when it holds none. It follows the server's index, so it can be a moment behind a write.

***

### homeOf?

> `optional` **homeOf?**: `string`[]

The shapes this folder is the home of, as the server marks it. Absent for a plain collection: a folder
the person or an app made, or one from before homes.

***

### title?

> `optional` **title?**: `string`
