import React from "react";
import Layout from "@fnet/react-layout-asya";

/**
 * A question that is answered with a rating: so many stars out of five.
 *
 * It is the frame (@fnet/react-layout-asya) with a row of stars in it. Picking the third
 * star fills the first three. What is about the rating is under `input`:
 *
 *   max         how many there are (5 unless given; from 2 to 10)
 *   shape       star (the default), heart, circle; or a sign of one's own
 *   value       the rating to start with
 *   required    true: no rating cannot be sent
 *   advance     true: picking a rating sends it at once
 *   labels      { low, high }: words under the two ends
 *   messages    the words to say, for another language
 *
 * The answer is the number of the star that was picked, from 1 to max.
 */

const SHAPES = { star: '★', heart: '♥', circle: '●' };

export default (props) => {
  const input = props.input || {};

  const max = Math.min(10, Math.max(2, Number.isFinite(Number(input.max)) ? Math.round(Number(input.max)) : 5));
  const ratings = React.useMemo(() => Array.from({ length: max }, (_, index) => index + 1), [max]);
  const sign = SHAPES[input.shape] || (typeof input.shape === 'string' && input.shape !== '' ? input.shape : SHAPES.star);

  // A rating to start with is rounded to a whole star (earlier releases had halves).
  const start = Math.round(Number(input.value));
  const [value, setValue] = React.useState(ratings.includes(start) ? start : undefined);

  const send = (answer) => {
    if (typeof props.actionAnswer === 'function') props.actionAnswer(answer);
    else props.actionClick?.();
  };

  const pick = (rating) => {
    setValue(rating);
    input.onChange?.({ value: rating });
    if (input.advance === true) send(rating);
  };

  // A setter for whoever holds the form object (a flow, with f::setInputValue).
  React.useEffect(() => {
    if (props.form) props.form.setInputValue = (next) => setValue(ratings.includes(Math.round(Number(next))) ? Math.round(Number(next)) : undefined);
  }, [props.form, ratings]);

  const group = React.useRef(null);
  const tabStop = value === undefined ? 0 : value - 1;
  const focusRating = (index) => group.current?.querySelectorAll('[data-option]')[index]?.focus();

  const onKeyDown = (event) => {
    const at = [...(group.current?.querySelectorAll('[data-option]') || [])].indexOf(event.target);
    if (at === -1) return;

    if (event.key === 'ArrowRight' || event.key === 'ArrowUp' || event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      const to = Math.min(max - 1, Math.max(0, at + (event.key === 'ArrowRight' || event.key === 'ArrowUp' ? 1 : -1)));
      focusRating(to);
      pick(ratings[to]);
      return;
    }

    if (event.key === ' ' || (event.key === 'Enter' && value !== ratings[at])) {
      event.preventDefault();
      pick(ratings[at]);
      return;
    }

    // A digit picks that many; 0 picks ten, when there are ten.
    if (/^\d$/.test(event.key) && !event.ctrlKey && !event.metaKey && !event.altKey) {
      const rating = event.key === '0' ? 10 : Number(event.key);
      if (ratings.includes(rating)) {
        event.preventDefault();
        focusRating(rating - 1);
        pick(rating);
      }
    }
  };

  const labels = input.labels && typeof input.labels === 'object' ? input.labels : null;

  return (
    <Layout
      {...props}
      answer={{ value, required: input.required === true, messages: input.messages, hint: input.hint }}
      actionAnswer={send}
    >
      <div
        ref={group}
        role="radiogroup"
        aria-label={typeof props.title === 'string' ? props.title : undefined}
        onKeyDown={onKeyDown}
        style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem' }}
      >
        {ratings.map((rating, index) => (
          <div
            key={rating}
            data-option=""
            role="radio"
            aria-checked={value === rating}
            aria-label={`${rating} of ${max}`}
            // Up to the picked one they are filled: said to the style by an attribute of its own,
            // because for a screen reader only the picked one is checked.
            data-filled={value !== undefined && rating <= value ? '' : undefined}
            tabIndex={index === tabStop ? 0 : -1}
            onClick={() => pick(rating)}
            style={{
              // A finger needs 44 points each way.
              minInlineSize: '2.75rem',
              minBlockSize: '2.75rem',
              display: 'grid',
              placeItems: 'center',
              borderRadius: 'var(--asya-radius)',
              fontSize: '2.25rem',
              lineHeight: 1,
              cursor: 'pointer',
              userSelect: 'none',
              WebkitTapHighlightColor: 'transparent',
              color: value !== undefined && rating <= value ? 'var(--asya-accent)' : 'var(--asya-line)',
              transition: 'color 120ms ease, transform 120ms ease'
            }}
          >
            <span aria-hidden="true">{sign}</span>
          </div>
        ))}
      </div>

      {labels && (
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '1rem', marginTop: '0.25rem', maxInlineSize: `calc(${max} * 3rem)` }}>
          <span className="asya-label" style={{ margin: 0, fontWeight: 400 }}>{labels.low}</span>
          <span className="asya-label" style={{ margin: 0, fontWeight: 400, textAlign: 'end' }}>{labels.high}</span>
        </div>
      )}
    </Layout>
  );
};
