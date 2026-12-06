---
tags:
  - form-rating
  - flownet
  - index
  - form
  - ux

summary: |
  The index for `@fnet/form-rating` (repo `fnetai/form-rating`): the Flownet form for a
  question answered with a rating, so many stars out of five. It names the reference document,
  the tests and the demo page.

queries:
  # Questions
  - "What is the fnetai/form-rating repo?"
  - "Where is the documentation of @fnet/form-rating?"
  - "Which version of @fnet/form-rating do these documents describe?"

  # Noun/keyword phrases
  - "Index of @fnet/form-rating documents"
  - "fnetai/form-rating documents"

  # Imperative/task forms
  - "Find the document for a star rating in a form"
---

# `@fnet/form-rating`

The Flownet form for a question that is answered with a rating: so many stars out of five
(or hearts, or out of ten). Picking the third fills the first three, and the answer is 3. It
is the frame of a screen (`@fnet/react-layout-asya`) with a row of stars in it.

The documents describe `@fnet/form-rating` 0.2.11, on `@fnet/react-layout-asya` 0.2.3, built
with the Flownet CLI after 1.28.0.

## Documents

| Document | Holds |
| --- | --- |
| `expert/reference/form-rating.md` | the reference: the step in a flow and its result, every key of `input`, the shapes, the keyboard, the form object, what changed from 0.2.10, limits, symptoms |

## Sources

| Folder | Holds |
| --- | --- |
| `src/` | `index.js`: the form |
| `tests/` | `rating.test.mjs`: stars picked with the mouse and the keyboard in a DOM |
| `app/` | a demo page with three ratings |
