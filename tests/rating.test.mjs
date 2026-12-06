// Run with: frun test   (after fnode build)
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { React, lib, draw, act } from './env.mjs';

const Form = lib.default;
const h = React.createElement;

const q = (selector) => document.querySelector(selector);
const stars = () => [...document.querySelectorAll('[data-option]')];
const click = (element) => act(async () => { element.dispatchEvent(new window.MouseEvent('click', { bubbles: true })); });
const key = (element, name) => act(async () => {
  element.dispatchEvent(new window.KeyboardEvent('keydown', { key: name, bubbles: true, cancelable: true }));
});
const ok = () => click(q('.asya-button'));
const filled = () => stars().filter(element => element.hasAttribute('data-filled')).length;
const checked = () => stars().filter(element => element.getAttribute('aria-checked') === 'true').map(element => element.getAttribute('aria-label'));

async function show(input, more = {}) {
  const answers = [];
  const screen = await draw(h(Form, { title: 'How was it?', input, actionAnswer: (value) => answers.push(value), ...more }));
  return { answers, screen };
}

test('as it comes: five stars; picking the third fills three, and the answer is 3', async () => {
  const { answers, screen } = await show(undefined);

  assert.equal(q('.asya-title').textContent, 'How was it?', 'the title is the one the flow gave');
  assert.equal(stars().length, 5);
  assert.deepEqual(stars().map(element => element.textContent), ['★', '★', '★', '★', '★']);
  assert.equal(filled(), 0);

  await click(stars()[2]);
  assert.equal(filled(), 3);
  assert.deepEqual(checked(), ['3 of 5'], 'for a screen reader the picked one is checked');

  await ok();
  assert.deepEqual(answers, [3]);
  await screen.remove();
});

test('max and shape', async () => {
  let { screen } = await show({ max: 10, shape: 'heart' });
  assert.equal(stars().length, 10);
  assert.equal(stars()[0].textContent, '♥');
  await screen.remove();

  ({ screen } = await show({ max: 3, shape: '☕' }));
  assert.deepEqual(stars().map(element => element.textContent), ['☕', '☕', '☕']);
  await screen.remove();

  ({ screen } = await show({ max: 99 }));
  assert.equal(stars().length, 10, 'at most ten');
  await screen.remove();
});

test('the value to start with (a half of an earlier release is rounded), and required', async () => {
  let { answers, screen } = await show({ value: 3.5 });
  assert.equal(filled(), 4);
  await ok();
  assert.deepEqual(answers, [4]);
  await screen.remove();

  ({ answers, screen } = await show({ required: true }));
  await ok();
  assert.equal(q('.asya-message').textContent, 'Please fill this in.');
  await click(stars()[0]);
  await ok();
  assert.deepEqual(answers, [1]);
  await screen.remove();
});

test('the keyboard: a digit picks, arrows move and pick, Enter sends', async () => {
  const { answers, screen } = await show({});
  await key(stars()[0], '4');
  assert.equal(filled(), 4);
  assert.equal(document.activeElement, stars()[3]);

  await key(stars()[3], 'ArrowRight');
  await key(stars()[4], 'ArrowRight');
  assert.equal(filled(), 5, 'it stops at the end');
  await key(stars()[4], 'ArrowLeft');
  assert.equal(filled(), 4);

  await key(stars()[3], 'Enter');
  assert.deepEqual(answers, [4]);
  await screen.remove();
});

test('each star is as large as a finger needs, and one of them takes Tab', async () => {
  const { screen } = await show({});
  assert.equal(stars()[0].style.minInlineSize, '2.75rem');
  assert.equal(stars()[0].style.minBlockSize, '2.75rem');
  assert.deepEqual(stars().map(element => element.tabIndex), [0, -1, -1, -1, -1]);
  await click(stars()[4]);
  assert.equal(stars()[4].tabIndex, 0);
  await screen.remove();
});

test('labels under the ends, advance, the form object, onChange', async () => {
  const heard = [];
  const form = {};
  const { answers, screen } = await show({ labels: { low: 'Poor', high: 'Excellent' }, advance: true, onChange: (change) => heard.push(change.value) }, { form });

  assert.deepEqual([...document.querySelectorAll('.asya-label')].map(element => element.textContent), ['Poor', 'Excellent']);

  await act(async () => { form.setInputValue(2); });
  assert.equal(filled(), 2);

  await click(stars()[4]);
  assert.deepEqual(heard, [5]);
  assert.deepEqual(answers, [5], 'picking sent it at once');
  await screen.remove();
});

test('without actionAnswer sending says the step is done', async () => {
  const calls = [];
  const screen = await draw(h(Form, { title: 'Q', input: { value: 2 }, actionClick: () => calls.push('done') }));
  await ok();
  assert.deepEqual(calls, ['done']);
  await screen.remove();
});
