export interface Stage {
  readonly when: string;
  readonly place: string;
  readonly role: string;
  readonly points: readonly string[];
}

/** 홈 "경력" 축. 본인 LinkedIn 경력란 기준으로 간추림. 오래된 순. 금액은 싣지 않는다 */
export const STAGES: readonly Stage[] = [
  {
    when: '2017 — 2018',
    place: 'Dream On Agency',
    role: 'Visual Effects Artist',
    points: ['TV 광고 · 브랜드 영상 VFX · 모션그래픽'],
  },
  {
    when: '2018 — 2021',
    place: 'RD101 Studio',
    role: 'VFX Project Manager',
    points: ['영화 · 드라마 VFX 일정 · 샷 · 납품 관리', '〈철인왕후〉 〈콜〉 〈강철비2〉'],
  },
  {
    when: '2021 — 2023',
    place: 'eNgine Visual Wave',
    role: 'VFX Producer',
    points: ['〈무빙〉 7,000+ 샷 · 협력사 80여 곳 총괄', '〈콘크리트 유토피아〉 메인 PM — 27개 스튜디오 조율', '〈지옥〉 〈경성크리처〉'],
  },
  {
    when: '2023 — 2025',
    place: 'GIANTSTEP',
    role: 'VFX AI Producer · Team Lead',
    points: ['전사 프로덕션 AX 전략 수립 · 실행', '사내 영상 검색 시스템 ‘몽탕’ 기획 · 개발', '〈중증외상센터〉 〈좀비버스 2〉 〈나는 생존자다〉'],
  },
  {
    when: '2026 — Now',
    place: 'AX LABS',
    role: 'AI Transformation Coach',
    points: ['임원 · 리더 대상 생성형 AI 실습 · 현장 코칭', 'Claude Code 기반 AI 에이전트 구축 교육'],
  },
  {
    when: '2026 — Now',
    place: 'RedSceneVision',
    role: 'Executive Producer & CSO',
    points: ['AI 장편 〈스카이잭〉 기획 · 제작 · 사업화 총괄', '영화진흥위원회 AI 기반 영화 제작지원 선정작', '관객이 선택하는 인터랙티브 극장 상영 기획'],
  },
];

export interface Work {
  readonly title: string;
  readonly meta: string;
  readonly poster: string;
}

const poster = (file: string) => `/portfolio/images/${file}`;

/** 참여한 상업 영화·드라마. 대표작 먼저 */
export const WORKS: readonly Work[] = [
  { title: '무빙', meta: 'Disney+ · 드라마 · 2023', poster: poster('moving.jpg') },
  { title: '중증외상센터', meta: 'Netflix · 드라마 · 2025', poster: poster('jungjeung.jpg') },
  { title: '콘크리트 유토피아', meta: '영화 · 2023', poster: poster('concrete.jpg') },
  { title: '지옥', meta: 'Netflix · 드라마 · 2021', poster: poster('jihok.jpg') },
  { title: '경성크리처', meta: 'Netflix · 드라마 · 2023', poster: poster('gyeongseong.jpg') },
  { title: '좀비버스 2', meta: 'Netflix · 예능 · 2024', poster: poster('zombieverse2.jpg') },
  { title: '나는 생존자다', meta: 'Netflix · 다큐 · 2024', poster: poster('survivor.jpg') },
  { title: '히든페이스', meta: '영화 · 2024', poster: poster('hiddenface.jpg') },
  { title: '하이파이브', meta: '영화', poster: poster('hi5.jpg') },
  { title: '6DAYS', meta: '콘서트 필름', poster: poster('sixdays.jpg') },
  { title: '철인왕후', meta: '드라마 · 2020', poster: poster('chulwang.jpg') },
  { title: '콜', meta: 'Netflix · 영화 · 2020', poster: poster('col.jpg') },
  { title: '힘을내요, 미스터 리', meta: '영화 · 2019', poster: poster('misteri.jpg') },
];
