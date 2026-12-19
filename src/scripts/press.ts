// 누르는 즉시 반응하고, 돌아가는 중에도 다시 잡을 수 있는 누름 동작.
// CSS 전환 대신 스프링으로 직접 그린다. 값과 속도가 이어지므로 애니메이션 도중에 눌러도 끊기지 않는다.

import { axis, isResting, rubberBand, stepAxis, type Axis } from '../lib/spring';

const PRESS_SCALE = 0.955;
const PRESS_JUMP = 0.985; // 누른 첫 프레임에 바로 줄어드는 크기
const MAX_FOLLOW_PX = 7; // 손가락을 따라가는 최대 거리
const MAX_STEP_S = 1 / 30;

interface PressState {
  scale: Axis;
  x: Axis;
  y: Axis;
  originX: number;
  originY: number;
  pointerId: number | null;
}

const states = new WeakMap<HTMLElement, PressState>();
const active = new Set<HTMLElement>();
let frame = 0;
let last = 0;

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function stateOf(el: HTMLElement): PressState {
  const existing = states.get(el);
  if (existing) return existing;
  const created: PressState = { scale: axis(1), x: axis(0), y: axis(0), originX: 0, originY: 0, pointerId: null };
  states.set(el, created);
  return created;
}

function paint(el: HTMLElement, s: PressState): void {
  el.style.transform = `translate3d(${s.x.value.toFixed(2)}px, ${s.y.value.toFixed(2)}px, 0) scale(${s.scale.value.toFixed(4)})`;
}

function tick(now: number): void {
  const dt = Math.min((now - last) / 1000, MAX_STEP_S);
  last = now;
  for (const el of active) {
    const s = stateOf(el);
    s.scale = stepAxis(s.scale, dt);
    s.x = stepAxis(s.x, dt);
    s.y = stepAxis(s.y, dt);
    const done = isResting(s.scale) && isResting(s.x) && isResting(s.y);
    paint(el, s);
    if (done && s.pointerId === null) {
      active.delete(el);
      el.style.transform = '';
    }
  }
  frame = active.size > 0 ? requestAnimationFrame(tick) : 0;
}

function run(el: HTMLElement): void {
  active.add(el);
  if (frame === 0) {
    last = performance.now();
    frame = requestAnimationFrame(tick);
  }
}

function setShine(el: HTMLElement, event: PointerEvent): void {
  const rect = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  el.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

function pressable(target: EventTarget | null): HTMLElement | null {
  return target instanceof Element ? target.closest<HTMLElement>('[data-press]') : null;
}

function onDown(event: PointerEvent): void {
  if (event.pointerType === 'mouse' && event.button !== 0) return;
  const el = pressable(event.target);
  if (!el) return;
  const s = stateOf(el);
  s.pointerId = event.pointerId;
  s.originX = event.clientX;
  s.originY = event.clientY;
  // 첫 프레임을 기다리지 않고 지금 줄인다. 이미 움직이는 중이면 그 값에서 이어간다.
  s.scale = { ...s.scale, target: PRESS_SCALE, value: Math.min(s.scale.value, PRESS_JUMP) };
  el.dataset.pressed = '';
  setShine(el, event);
  paint(el, s);
  if (!reducedMotion.matches) run(el);
}

function onMove(event: PointerEvent): void {
  const el = pressable(event.target);
  if (!el) return;
  setShine(el, event);
  const s = states.get(el);
  if (!s || s.pointerId !== event.pointerId || reducedMotion.matches) return;
  s.x = { ...s.x, target: rubberBand(event.clientX - s.originX, MAX_FOLLOW_PX) };
  s.y = { ...s.y, target: rubberBand(event.clientY - s.originY, MAX_FOLLOW_PX) };
}

function release(event: PointerEvent): void {
  for (const el of document.querySelectorAll<HTMLElement>('[data-pressed]')) {
    const s = states.get(el);
    if (!s || s.pointerId !== event.pointerId) continue;
    s.pointerId = null;
    s.scale = { ...s.scale, target: 1 };
    s.x = { ...s.x, target: 0 };
    s.y = { ...s.y, target: 0 };
    delete el.dataset.pressed;
    if (reducedMotion.matches) {
      s.scale = axis(1);
      el.style.transform = '';
    } else {
      run(el);
    }
  }
}

document.addEventListener('pointerdown', onDown, { passive: true });
document.addEventListener('pointermove', onMove, { passive: true });
document.addEventListener('pointerup', release, { passive: true });
document.addEventListener('pointercancel', release, { passive: true });
