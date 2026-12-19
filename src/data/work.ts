export interface Practice {
  readonly step: string;
  readonly title: string;
  readonly detail: string;
}

/** 홈 "하는 일" 세 칸 */
export const PRACTICES: readonly Practice[] = [
  {
    step: '01 — Produce',
    title: 'AI 장편을 프로듀싱합니다',
    detail: 'VFX 현장 10년의 경험으로 AI 장편 제작을 기획부터 납품까지 이끕니다.',
  },
  {
    step: '02 — Strategize',
    title: '스튜디오 전략을 설계합니다',
    detail: 'AI 스튜디오가 무엇을 만들고 어떻게 성장할지 함께 정합니다.',
  },
  {
    step: '03 — Coach',
    title: '기업의 AX를 코칭합니다',
    detail: '리더와 실무자가 AI로 직접 만들어 보도록 교육 현장에서 돕습니다.',
  },
];

export interface Build {
  readonly name: string;
  readonly detail: string;
}

/** 홈 "바이브코딩" 목록. 포트폴리오에 이미 공개한 것만 */
export const BUILDS: readonly Build[] = [
  { name: '사장님', detail: '치킨집 매출 · 매입 관리 앱' },
  { name: 'Brand Content Studio', detail: '브랜드 분석부터 콘텐츠 생성까지' },
];
