# @fnet/form-rating

The Flownet form for a question that is answered with a rating: so many stars out of five.

```yaml
- visit:
    form: npm:@fnet/form-rating
    props:
      title: How was your visit?
      input:
        required: true
        labels: { low: Poor, high: Excellent }
    result: stars            # a number from 1 to 5
```

- `max` says how many (2 to 10); `shape` is `star`, `heart`, `circle` or a sign of your own.
- Picking the third fills the first three; the answer is 3, as the result of the step.
- Each star is as large as a finger needs. At a desk: a digit picks, arrows move, Enter
  sends.

The reference:
[.justai/expert/reference/form-rating.md](https://github.com/fnetai/form-rating/blob/main/.justai/expert/reference/form-rating.md).
