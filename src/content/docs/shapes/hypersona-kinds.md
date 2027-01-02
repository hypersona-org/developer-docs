---
title: "Hypersona's own kinds"
description: "Every kind of data that comes with Hypersona, by package: what it is for, and which ones are sensitive."
mode: reference
verified:
  commit: 89f308c2f04486b42d3ea6560792adfe02796743
  evidence: "The packages, versions and kinds were read from https://shapehub.org (production, app 8.7.0) on 28 Dec 2026. What each kind is for, the units of a measurement, and the kinds stored inside another were read in the shipped packages at this commit; the sensitive kinds in hypersona.consent.sensitive-types. Ran the same day in Chromium against a local server of the app's main branch: an app saved and read a food Recipe and a wellbeing Measurement, and the consent page marked Measurements as Sensitive. On 31 Dec 2026 StartingStatus and its four instances were read from https://shapehub.org/hypersona/todo/1.6.0. On 2 Jan 2027 todo 1.7.0, docs 1.3.0, calendar 1.3.0 and tables 1.0.0 were read from https://shapehub.org (production, app 8.10.0), and the other versions were checked to be the newest there."
---

These kinds come with Hypersona, and any app or agent may use them. Look here before you make a kind of your own: data in a shared kind follows the person from one app to the next.

A kind's address is `https://shapehub.org/hypersona/{package}@{version}#{Kind}`, such as `https://shapehub.org/hypersona/food@1.0.0#Recipe`. An app that reads every 1.x version asks for `food@1#Recipe`. Each package's page on [ShapeHub](https://shapehub.org) lists the fields, with an example. The versions below are the newest on 2 January 2027. Kinds that are written inside another, such as an ingredient of a recipe, are left out.

## Everyday things

| Package | Kind | What it is for |
| --- | --- | --- |
| [`todo`](https://shapehub.org/hypersona/todo) 1.7.0 | `Todo` | Something to do, with an optional due date, steps, tags and who does it. |
| | `Status` | A status the person made for a list, shown as a column on its board. |
| | `StartingStatus` | One of the four statuses every list starts with: Not started, In progress, Waiting and Done. They [come with the package](../../apps/choices-and-instances/#offer-what-the-package-publishes), so an app links to them and never writes one. |
| [`habits`](https://shapehub.org/hypersona/habits) 1.0.0 | `Habit` | Something to do again and again, such as reading before bed. |
| | `CheckIn` | One time the person did a habit, on one day. |
| | `Goal` | Something to reach, such as running 10 km. |
| [`calendar`](https://shapehub.org/hypersona/calendar) 1.3.0 | `Event` | Something that happens at a time, such as an appointment or a weekly class. |
| | `SyncedCalendar` | A calendar kept somewhere else, which an app keeps in step here. Sensitive. |
| [`bookings`](https://shapehub.org/hypersona/bookings) 1.0.0 | `FlightBooking` | One or more flights booked together. |
| | `Stay` | A night or more in a hotel, a holiday home or a campsite. |
| | `TableBooking` | A table in a restaurant or a café. |
| [`belongings`](https://shapehub.org/hypersona/belongings) 1.0.0 | `Item` | Something the person owns, with its purchase and warranty. |

## People and places

| Package | Kind | What it is for |
| --- | --- | --- |
| [`people`](https://shapehub.org/hypersona/people) 1.2.0 | `Person` | Someone the person knows, with the fields of a contact card. Sensitive. |
| | `Group` | People who belong together, such as a family or a choir. |
| | `Organization` | A company, a school, a club or a doctor's practice. |
| [`places`](https://shapehub.org/hypersona/places) 1.0.0 | `Place` | Somewhere the person goes or wants to go, such as a café or a park. |

## Food and wellbeing

| Package | Kind | What it is for |
| --- | --- | --- |
| [`food`](https://shapehub.org/hypersona/food) 1.0.0 | `Recipe` | How to make a dish or a drink: ingredients, utensils and steps. |
| | `FoodItem` | Something to eat or drink that the person buys or logs, and what is in it. |
| [`wellbeing`](https://shapehub.org/hypersona/wellbeing) 1.0.0 | `Mood` | How the person felt at one moment, on a scale of five. Sensitive. |
| | `Sleep` | One night or one nap. Sensitive. |
| | `Measurement` | One number, such as a weight or a heart rate. Sensitive. |
| | `Activity` | A stretch of moving, such as a walk or a swim. |
| | `MindfulSession` | A moment of meditation, breathing or quiet. |
| | `Meal` | What the person ate or drank at one moment. |

A `Measurement` has a kind, a number and a time. The number has no unit of its own, because each kind has one unit:

| Kind of measurement | Unit |
| --- | --- |
| `BodyWeight` | Kilograms |
| `BodyHeight` | Centimetres |
| `HeartRate` | Beats a minute |
| `SystolicPressure`, `DiastolicPressure` | Millimetres of mercury |

Each kind of measurement names its LOINC code, so health software can recognise it.

## Writing, reading and watching

| Package | Kind | What it is for |
| --- | --- | --- |
| [`notes`](https://shapehub.org/hypersona/notes) 1.2.0 | `Note` | Something written down to keep, in Markdown. |
| | `Memory` | One thing an assistant should remember about the person. Sensitive. |
| | `AgentSkill` | Instructions an assistant follows for one kind of task. |
| [`journal`](https://shapehub.org/hypersona/journal) 1.1.0 | `Entry` | A journal entry, in Markdown. |
| | `Photo` | A picture in the journal. |
| | `Trip` | A journey that entries and photos belong to. |
| [`docs`](https://shapehub.org/hypersona/docs) 1.3.0 | `Document` | A page of writing in Markdown, such as a plan or a letter. |
| | `Deck` | A set of slides in one Markdown file. |
| | `Suggestion` | A change someone proposes to a document or a deck. |
| [`tables`](https://shapehub.org/hypersona/tables) 1.0.0 | `Table` | A table the person made, with columns of their own, for things that have no kind yet. |
| | `Row` | One row of a table. Each row is a document of its own that links to its table, so two people can change two rows at once. |
| [`bookmarks`](https://shapehub.org/hypersona/bookmarks) 1.0.0 | `Bookmark` | A link to a web page, with why the person kept it. |
| [`media`](https://shapehub.org/hypersona/media) 1.0.0 | `Book`, `Film`, `Series`, `Album`, `Podcast` | What the person reads, watches and listens to, or wants to. |
| [`reviews`](https://shapehub.org/hypersona/reviews) 1.0.0 | `Review` | What the person thinks of a book, a film, a place or anything else, from 1 to 5. |

`docs` also holds the pictures, videos and PDFs used on slides.

## Files

A file saved without a shape gets the kind of its media type from [`files`](https://shapehub.org/hypersona/files) 1.1.0.

| Kind | Files it is for |
| --- | --- |
| `Markdown`, `PlainText`, `Html` | Text and saved pages. |
| `Pdf` | PDF files. |
| `Image`, `Video`, `Audio` | Pictures, videos and recordings. |
| `Csv`, `Json` | Exports and other data with no kind of its own. |
| `TextDocument`, `Spreadsheet`, `Presentation` | Office files. |
| `ContactFile` | Contacts in a `.vcf` file. Sensitive. |
| `CalendarFile` | Events in an `.ics` file. |

## Sensitive kinds

Seven kinds are sensitive: `Memory`, `Person`, `ContactFile`, `SyncedCalendar`, `Mood`, `Sleep` and `Measurement`. The consent screen marks each one as Sensitive, and an agent starts without them. Make your app work when the person leaves one off.

## Licence of the LOINC codes

This material contains content from LOINC (<https://loinc.org>). LOINC is copyright Regenstrief Institute, Inc. and the Logical Observation Identifiers Names and Codes (LOINC) Committee and is available at no cost under the license at <https://loinc.org/license>. LOINC is a registered United States trademark of Regenstrief Institute, Inc.
