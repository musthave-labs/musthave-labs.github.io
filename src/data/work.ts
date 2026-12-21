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
  detail: 'IN:Cinema 〈스카이잭〉 공식 트레일러',
  url: 'https://www.youtube.com/watch?v=9j7Kf3CxiIw',
  poster: 'https://i.ytimg.com/vi/9j7Kf3CxiIw/maxresdefault.jpg',
};

export interface Shift {
  readonly asIs: string;
  readonly toBe: string;
}

/** 홈 "AX" As Is → To Be 대비 */
export const SHIFTS: readonly Shift[] = [
  { asIs: '사람이 매번 손으로 반복하는 일', toBe: '에이전트가 먼저 처리하고 사람은 확인만' },
  { asIs: '회의가 끝나면 흩어지는 메모', toBe: '기록되고 쌓여서 키워드 하나로 찾는 회의록' },
  { asIs: '써 보다 만 AI 도구', toBe: '업무에 붙어 매일 돌아가는 시스템' },
];

export interface Tool {
  readonly name: string;
  readonly kind: string;
  readonly detail: string;
}

/** 직접 만들어 현장에서 쓰는 도구. 회사 이름·내부 화면은 싣지 않는다 */
export const TOOLS: readonly Tool[] = [
  { name: 'A노트', kind: '회의 노트', detail: '녹음하고, 회의록 초안을 만들고, 쌓인 회의를 키워드 하나로 찾습니다.' },
  { name: '그룹웨어', kind: '사내 포털', detail: '프로젝트 · 업무 · 주간 보고를 한 화면에서 운영합니다.' },
  { name: 'Agent', kind: '업무 에이전트', detail: '반복 업무를 에이전트가 먼저 처리하고, 사람은 확인합니다.' },
];

/** AX 교육·코칭으로 함께한 곳. 본인이 공개하기로 한 이름만 */
export const AX_CLIENTS: readonly string[] = [
  '삼성SDS',
  '삼성에스코어',
  '두산밥캣',
  '두산모트롤',
  '한화손해보험',
  'IBK기업은행',
  '한무컨벤션',
];

export interface Build {
  readonly name: string;
  readonly detail: string;
  /** 입력 → 결과. 이미 공개한 설명에서만 가져온다 */
  readonly flow: string;
  readonly url: string;
}

/** 홈 "바이브코딩" 목록. 카드는 앱으로 바로 연결한다 */
export const BUILDS: readonly Build[] = [
  {
    name: '사장님',
    detail: '치킨집 매출 · 매입 관리 앱',
    flow: '영수증 사진 → AI가 식재료 인식 → 매출 · 매입 정리',
    url: 'https://sajangnim-app.netlify.app/',
  },
  {
    name: 'Brand Content Studio',
    detail: 'AI 브랜드 콘텐츠 생성',
    flow: '브랜드 URL → 카드뉴스 · 릴스 · LinkedIn 콘텐츠',
    url: 'https://brand-content-studio-app.netlify.app/',
  },
];

export interface Inquiry {
  readonly label: string;
  readonly subject: string;
}

/** 사례 바로 아래 문의 버튼. 메일 제목만 다르다 */
export const INQUIRIES: readonly Inquiry[] = [
  { label: '브랜드 콘텐츠 제작 문의', subject: '브랜드 콘텐츠 제작 문의' },
  { label: '우리 회사 업무 자동화 문의', subject: '업무 자동화 문의' },
];
