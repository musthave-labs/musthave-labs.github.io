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
    detail: 'AX LABS 기업 교육 · 두산밥캣 · 두산모트롤 리더들의 실습을 코칭했습니다.',
  },
  {
    when: '2026.11',
    kind: '연사',
    title: 'AI CONTENTS SUMMIT 2026',
    detail: '「같은 AI, 다른 영화: AI 영화 제작 관리와 시스템」 세션 발표 · 서울 섬유센터',
  },
];

export interface Photo {
  readonly src: string;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

/** AI CONTENTS SUMMIT 2026 현장 사진. 본인이 보내 준 것만 쓴다. */
export const SUMMIT_PHOTOS: readonly Photo[] = [
  { src: '/images/summit-2026-1.jpg', alt: 'AI CONTENTS SUMMIT 2026 무대에서 발표하는 최인영', width: 1400, height: 933 },
  { src: '/images/summit-2026-2.jpg', alt: 'AI CONTENTS SUMMIT 2026 무대 전경과 발표 중인 최인영', width: 1400, height: 933 },
];
