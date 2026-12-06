---
tags:
  - form-rating
  - form
  - question
  - rating
  - stars
  - ux
  - typeform
  - flownet
  - reference

summary: |
  The reference for `@fnet/form-rating`: the Flownet form for a question that is answered
  with a rating, so many stars out of five. Picking the third star fills the first three and
  the answer is 3. The document covers the step in a flow and its result, every key of
  `input`, the shapes, the keyboard, what changed from 0.2.10, the limits and the symptoms.

queries:
  # Questions
  - "How do I ask for a star rating in a flow?"
  - "What is @fnet/form-rating?"
  - "How do I ask for a rating out of ten?"
  - "How do I use hearts instead of stars in a rating?"
  - "How do I get the rating that was given into a variable?"
  - "Can a rating be given with the keyboard?"
  - "Which Typeform question type is the rating form?"

  # Noun/keyword phrases
  - "@fnet/form-rating"
  - "form: npm:@fnet/form-rating"
  - "star rating question"
  - "input max shape"
  - "five stars"

  # Imperative/task forms
  - "Ask for a rating from one to five stars"
  - "Branch a flow on a rating"
  - "Show a rating that was given before"

  # Symptoms
  - "the rating form shows the title Rating instead of my question"
  - "the rating is 3.5"
  - "the answer of the rating is undefined"
---

# `@fnet/form-rating`

The reference for `@fnet/form-rating` 0.2.11, on `@fnet/react-layout-asya` 0.2.3, built with
the Flownet CLI after 1.28.0 and run with React 18.3. Each statement is a test in
`tests/rating.test.mjs`, which picks stars in a DOM.

## What it is for

A rating is the quickest answer there is: one tap, and it says how good. The form is the
frame of a screen (`@fnet/react-layout-asya`) with a row of stars in it. Picking a star
fills it and every star before it.

## In a flow

```yaml
main:
  steps:
    - visit:
        form: npm:@fnet/form-rating
        props:
          title: How was your visit?
          input:
            required: true
            labels:
              low: Poor
              high: Excellent
        result: stars                  # a number from 1 to 5
```

The person picks, then sends with the button or with Enter. The answer is the number of the
star that was picked, as the result of the step (`result:`, from the Flownet CLI after
1.28.0).

## `input`

| Key | Is |
| --- | --- |
| `max` | how many there are: `5` unless given, from 2 to 10 |
| `shape` | `star` (the default), `heart`, `circle`, or a sign of one's own (`☕`) |
| `value` | the rating to start with |
| `required` | `true`: no rating cannot be sent |
| `advance` | `true`: picking a rating sends it at once |
| `labels` | `{ low, high }`: words under the two ends |
| `messages` | the words to say (`required`), for another language |
| `hint` | the words beside the button, or `false` for none |

Each star is 44 points wide and high, which is what a finger needs. The filled ones are in
the accent of the frame (`--asya-accent`), the others in its line colour.

## The keyboard

| Key | Does |
| --- | --- |
| a digit | picks that many (`0` picks ten, when there are ten) |
| Arrow right, up | one more; it stops at the end |
| Arrow left, down | one less |
| Space | picks the star that has the focus |
| Enter | sends. On a star that is not the picked one it picks first; the next Enter sends |

For a screen reader the stars are a `radiogroup` of `radio`, each named `3 of 5`, and the
picked one is checked.

## The form object

`f::setInputValue` sets the rating of a form that is on the screen, from a step of the flow.

## What changed from 0.2.10

0.2.10 was the Material UI rating with fixed words: its title was always `Rating` and its
description `Rating component from Material-UI`, whatever the flow gave.

| | 0.2.10 | 0.2.11 |
| --- | --- | --- |
| the title and description | fixed | the ones the flow gives |
| the answer | through `input.onChange` only | the result of the step; `input.onChange({ value })` is still called |
| halves | `input.precision` (0.5 unless given) | whole stars; a value like 3.5 to start with is rounded to 4 |
| how many | 5 | `max` |
| new | | `max`, `shape`, `required`, `advance`, `labels`, `messages`, the keyboard |

`input.onChange` now gets `{ value }`, as the other forms give it; in 0.2.10 it got the
event and the value of the Material UI rating.

## Limits

- **Whole stars.** There are no halves.
- **From 2 to 10.** A longer scale is `@fnet/form-net-promote-score`.
- **No answer cannot be given back.** Once a star is picked, a lower one can be picked but
  not none.
- Not measured: a real phone, a screen reader.

## Symptoms

| Symptom | Cause | Do |
| --- | --- | --- |
| the result is `undefined` | nothing was picked and the answer is not required; or the flow was built with a CLI up to 1.28.0 | `required: true`; build with a later CLI |
| the title says `Rating` | the form is 0.2.10 or earlier | update `@fnet/form-rating` |
| a sign of one's own looks different on another device | it is a character, drawn by the typeface of the device | use `star`, `heart` or `circle` |

## Looking at it

| Command | Does |
| --- | --- |
| `fnode build`, then `frun test` | `tests/rating.test.mjs` on the built package |
| `frun look` | serves the demo page; `?show=stars`, `hearts`, `ten` |
