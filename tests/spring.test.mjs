import { test } from 'node:test';
import assert from 'node:assert/strict';
import { axis, isResting, rubberBand, stepAxis } from '../src/lib/spring.ts';

const DT = 1 / 60;

function run(a, seconds) {
  let state = a;
  for (let t = 0; t < seconds; t += DT) state = stepAxis(state, DT);
  return state;
}

test('스프링은 0.5초 안에 목표에 멈춘다', () => {
  const end = run({ ...axis(1), target: 0.955 }, 0.5);
  assert.equal(end.value, 0.955);
  assert.ok(isResting(end));
});

test('stepAxis 는 입력을 바꾸지 않는다', () => {
  const start = Object.freeze({ value: 1, velocity: 0, target: 0.9 });
  const next = stepAxis(start, DT);
  assert.notEqual(next, start);
  assert.equal(start.value, 1);
});

test('움직이는 중에 목표를 바꿔도 값과 속도가 이어진다', () => {
  const mid = run({ ...axis(0.955), target: 1 }, 0.05);
  assert.ok(mid.value > 0.955 && mid.value < 1, '아직 돌아가는 중이어야 함');
  const regrabbed = { ...mid, target: 0.955 };
  const next = stepAxis(regrabbed, DT);
  assert.ok(Math.abs(next.value - mid.value) < 0.01, '값이 튀지 않아야 함');
  assert.equal(run(regrabbed, 0.6).value, 0.955);
});

test('크게 튀어 오르지 않는다 (오버슈트 3% 미만)', () => {
  let state = { ...axis(0.955), target: 1 };
  let peak = state.value;
  for (let t = 0; t < 1; t += DT) {
    state = stepAxis(state, DT);
    peak = Math.max(peak, state.value);
  }
  assert.ok(peak < 1 + 0.045 * 0.03 + 0.045, `peak ${peak}`);
  assert.ok(peak - 1 < 0.01, `overshoot ${peak - 1}`);
});

test('고무줄은 한계를 넘지 않고 방향을 지킨다', () => {
  assert.equal(rubberBand(0, 7), 0);
  assert.ok(rubberBand(10000, 7) < 7);
  assert.ok(rubberBand(30, 7) > rubberBand(10, 7));
  assert.equal(rubberBand(-30, 7), -rubberBand(30, 7));
});
