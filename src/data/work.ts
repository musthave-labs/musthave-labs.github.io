export interface Film {
  readonly title: string;
  readonly kind: string;
  readonly role: string;
  readonly detail: string;
  readonly url: string;
  readonly poster: string;
}

/** 홈 "AI 콘텐츠" 대표작. 유튜브에 공개된 공식 트레일러만 */
export const FEATURED_FILM: Film = {
  title: '스카이잭',
  kind: '인터랙티브 장편 AI 영화',
  role: '총괄 프로듀싱',
  detail: 'IN:Cinema 〈스카이잭〉 공식 트레일러 · RedScene Vision',
  url: 'https://www.youtube.com/watch?v=9j7Kf3CxiIw',
  poster: 'https://i.ytimg.com/vi/9j7Kf3CxiIw/maxresdefault.jpg',
};

export interface Shift {
  readonly asIs: string;
  readonly toBe: string;
}

/** 홈 "AX" As Is → To Be 대비 */
export const SHIFTS: readonly Shift[] = [
  { asIs: '사람이 매번 손으로 반복하는 일', toBe: 'AI가 먼저 처리하고 사람은 확인하는 흐름' },
  { asIs: '담당자마다 달라지는 결과물', toBe: '누가 해도 같은 품질이 나오는 기준' },
  { asIs: '써 보다 만 AI 도구', toBe: '업무에 붙어 매일 돌아가는 시스템' },
];

export interface Build {
  readonly name: string;
  readonly detail: string;
}

/** 홈 "바이브코딩" 목록. 포트폴리오에 이미 공개한 것만 */
export const BUILDS: readonly Build[] = [{ name: '사장님', detail: '치킨집 매출 · 매입 관리 앱' }];
