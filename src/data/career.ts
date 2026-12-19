export interface Stage {
  readonly when: string;
  readonly place: string;
  readonly role: string;
  readonly points: readonly string[];
}

/** 홈 "경력" 축. 기존 포트폴리오(/portfolio/#career)에 공개한 내용만 간추림. 오래된 순 */
export const STAGES: readonly Stage[] = [
  {
    when: '2017 — 2018',
    place: 'Dream On Agency',
    role: 'Visual Effects Artist',
    points: ['TVCF 광고 CG 이펙트 · 합성 · 모션 그래픽'],
  },
  {
    when: '2018 — 2021',
    place: 'Road101',
    role: 'VFX Coordinator',
    points: ['〈철인왕후〉 〈콜〉 〈강철비2〉', '일정 재수립 · 예산 추적 · 내부 프로세스 구축'],
  },
  {
    when: '2021 — 2023',
    place: 'eNgine visual wave',
    role: 'VFX Producer',
    points: ['〈무빙〉 단독 VFX 프로듀서 — 7,000+ 샷, 벤더 80여 곳', '〈콘크리트 유토피아〉 메인 PM · 〈지옥〉'],
  },
  {
    when: '2023 — 2026',
    place: 'GIANTSTEP',
    role: 'VFX AI Producer · Team Lead',
    points: ['전사 AX 리드 — 프로덕션 전 장르 AI 도입', '〈좀비버스 2〉 〈나는 생존자다〉 · 7인 프로덕션 팀 운영'],
  },
  {
    when: 'Now',
    place: 'AI Content · AX',
    role: 'Producer & Studio Strategist',
    points: ['AI 장편 〈스카이잭〉 프로듀싱', '스튜디오 전략 · 기업 AX 코칭'],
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
  { title: 'Hi5', meta: '영화 · 2024', poster: poster('hi5.jpg') },
  { title: '철인왕후', meta: '드라마 · 2020', poster: poster('chulwang.jpg') },
  { title: '콜', meta: 'Netflix · 영화 · 2020', poster: poster('col.jpg') },
  { title: '힘을내요, 미스터 리', meta: '영화 · 2019', poster: poster('misteri.jpg') },
];
