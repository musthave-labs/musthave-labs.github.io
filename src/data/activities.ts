export interface Activity {
  readonly when: string;
  readonly kind: string;
  readonly title: string;
  readonly detail: string;
}

/** 홈 "최근 활동". 공개된 행사·강의만 적는다. 최신순. */
export const ACTIVITIES: readonly Activity[] = [
  {
    when: '2026.12',
    kind: 'AX 코칭',
    title: '리더 대상 바이브코딩 1DAY (Claude Code) 코치',
    detail: 'AX LABS 기업 교육 과정에서 리더들의 실습을 코칭했습니다.',
  },
  {
    when: '2026.11',
    kind: '연사',
    title: 'AI CONTENTS SUMMIT 2026',
    detail: '「같은 AI 도구를 쓰는데 왜 결과물은 달라질까」 세션 발표 · 서울 섬유센터',
  },
];
