// 스프링 계산. DOM 을 모르는 순수 함수라 따로 테스트한다.

export const STIFFNESS = 520;
export const DAMPING = 28;
const REST_EPSILON = 0.001;

export interface Axis {
  readonly value: number;
  readonly velocity: number;
  readonly target: number;
}

export function axis(value: number): Axis {
  return { value, velocity: 0, target: value };
}

export function isResting(a: Axis): boolean {
  return Math.abs(a.target - a.value) < REST_EPSILON && Math.abs(a.velocity) < REST_EPSILON * 10;
}

/** dt 초만큼 진행한 새 상태를 돌려준다. 값과 속도가 이어지므로 목표를 도중에 바꿔도 끊기지 않는다. */
export function stepAxis(a: Axis, dt: number): Axis {
  const force = STIFFNESS * (a.target - a.value) - DAMPING * a.velocity;
  const velocity = a.velocity + force * dt;
  const next = { value: a.value + velocity * dt, velocity, target: a.target };
  return isResting(next) ? { value: a.target, velocity: 0, target: a.target } : next;
}

/** 멀어질수록 덜 따라오게 한다 (고무줄). 결과는 limit 을 넘지 않는다. */
export function rubberBand(distance: number, limit: number): number {
  const d = Math.abs(distance);
  return Math.sign(distance) * limit * (1 - 1 / (d / (limit * 3) + 1));
}
