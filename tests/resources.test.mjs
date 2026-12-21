import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;

function build(extraEnv = {}) {
  const outDir = mkdtempSync(join(tmpdir(), 'ellen-site-'));
  execFileSync('npx', ['astro', 'build', '--outDir', outDir], {
    cwd: root,
    env: { ...process.env, ASTRO_TELEMETRY_DISABLED: '1', ...extraEnv },
    stdio: 'pipe',
  });
  return outDir;
}

const dist = build();
const read = (path) => readFileSync(join(dist, path), 'utf8');

function frontmatter(file) {
  const text = readFileSync(join(root, 'src/content/r', file), 'utf8');
  return text.split('---')[1] ?? '';
}

const sources = readdirSync(join(root, 'src/content/r')).filter((f) => f.endsWith('.md'));
const drafts = sources.filter((f) => /^draft:\s*true\s*$/m.test(frontmatter(f)));
const published = sources.filter((f) => !drafts.includes(f));

test('홈에 소개 문구와 버튼이 있다', () => {
  const html = read('index.html');
  assert.match(html, /<h1[^>]*>[^<]*AI로 콘텐츠를 만들고/);
  assert.match(html, /포트폴리오/);
  assert.match(html, /연락하기/);
});

test('최신 자료 버튼은 공개된 자료가 있을 때만 나온다', () => {
  const html = read('index.html');
  assert.equal(/최신 자료 보기/.test(html), published.length > 0);
});

test('초안은 프로덕션 빌드에 나오지 않는다', () => {
  for (const file of drafts) {
    const id = file.replace(/\.md$/, '');
    assert.equal(existsSync(join(dist, 'r', id, 'index.html')), false, `초안 ${id} 이 빌드됨`);
  }
});

test('공개 자료는 /r/<호> 로 빌드된다', () => {
  for (const file of published) {
    const id = file.replace(/\.md$/, '');
    assert.ok(existsSync(join(dist, 'r', id, 'index.html')), `${id} 누락`);
  }
});

test('자료 목록 /r/ 페이지는 만들지 않는다 (비공개 유지)', () => {
  assert.equal(existsSync(join(dist, 'r', 'index.html')), false);
});

test('기존 포트폴리오가 /portfolio/ 로 옮겨졌다', () => {
  assert.ok(existsSync(join(dist, 'portfolio', 'index.html')));
  assert.ok(existsSync(join(dist, 'portfolio', 'images')));
});

test('연락은 이메일로 받고 인스타 DM 링크는 없다', () => {
  const contact = read('contact/index.html');
  assert.match(contact, /href="mailto:[^"]+@[^"]+"/);
  for (const page of ['index.html', 'contact/index.html']) {
    assert.doesNotMatch(read(page), /ig\.me\/m\//, `${page} 에 DM 링크가 남아 있음`);
  }
});

test('홈에 최근 활동과 LinkedIn 링크가 있다', () => {
  const html = read('index.html');
  assert.match(html, /AI CONTENTS SUMMIT 2026/);
  assert.match(html, /바이브코딩 1DAY/);
  assert.match(html, /linkedin\.com\/in\//);
});

test('포트폴리오 강의 내역에 서밋 연사와 AX 코칭이 들어 있다', () => {
  const html = read('portfolio/index.html');
  assert.match(html, /AI CONTENTS SUMMIT 2026/);
  assert.match(html, /AX LABS/);
});

test('홈에 스카이잭 트레일러가 유튜브 링크로 들어 있다 (자동 재생·임베드 없음)', () => {
  const html = read('index.html');
  assert.match(html, /youtube\.com\/watch\?v=9j7Kf3CxiIw/);
  assert.match(html, /스카이잭/);
  assert.doesNotMatch(html, /<iframe/);
});

test('홈의 AX 소개는 에이전트화 · As Is → To Be 구조이고 A노트·그룹웨어를 소개한다', () => {
  const html = read('index.html');
  assert.match(html, /에이전트화/);
  assert.match(html, /A노트/);
  assert.match(html, /그룹웨어/);
  assert.doesNotMatch(html, /MCA/);
  assert.match(html, /AS IS/);
  assert.match(html, /TO BE/);
});

test('홈 바이브코딩은 치킨집 앱만 소개하고 앱으로 바로 간다', () => {
  const html = read('index.html');
  assert.match(html, /href="https:\/\/sajangnim-app\.netlify\.app\/"/);
  assert.doesNotMatch(html, /Brand Content Studio/);
  assert.doesNotMatch(html, /brand-content-studio-app/);
  assert.doesNotMatch(html, /다음 프로젝트/);
});

test('홈 사례 카드는 앱 화면 캡처와 문의 버튼을 한 쌍으로 갖는다', () => {
  const html = read('index.html');
  const cases = html.split('class="case"').slice(1);
  assert.equal(cases.length, 1);
  assert.match(cases[0], /sajangnim-app\.netlify[\s\S]*우리 회사 업무 자동화 문의/);
  assert.match(cases[0], /src="\/images\/sajangnim-app\.jpg"/);
  assert.ok(existsSync(join(dist, 'images', 'sajangnim-app.jpg')));
});

test('포트폴리오 수치와 수상 문구는 확인된 항목만 쓴다', () => {
  const html = read('portfolio/index.html');
  assert.doesNotMatch(html, /30억/);
  assert.doesNotMatch(html, /BIFF 2023 6관왕/);
  assert.match(html, /KOCCA 정부 지원 사업 2024·2025 연속 수주/);
  assert.match(html, /아시아콘텐츠어워즈 &amp; 글로벌OTT어워즈 6관왕/);
});

test('예전 #vibe-coding 공유 주소는 홈의 같은 칸으로 보낸다', () => {
  const html = read('portfolio/index.html');
  assert.match(html, /location\.hash === '#vibe-coding'\) location\.replace\('\/#made'\)/);
  assert.match(read('index.html'), /id="made"/);
});

test('포트폴리오 화면은 바이브코딩을 반복하지 않고 새 주소를 공유 주소로 쓴다', () => {
  const html = read('portfolio/index.html');
  assert.doesNotMatch(html, /id="vibe-coding"/);
  assert.doesNotMatch(html, /2neoyoung-ellen\.github\.io/);
  assert.match(html, /제작 · 협업 · 강의 문의/);
});

test('글꼴은 프리텐다드를 사이트에서 직접 내려준다', () => {
  const css = readdirSync(join(dist, '_astro')).filter((f) => f.endsWith('.css'));
  const all = css.map((f) => readFileSync(join(dist, '_astro', f), 'utf8')).join('\n');
  assert.match(all, /Pretendard Variable/);
  assert.doesNotMatch(all, /cdn\.jsdelivr|fonts\.googleapis/);
});

test('홈에 경력 흐름과 참여 상업 영화·드라마가 있다', () => {
  const html = read('index.html');
  for (const name of ['GIANTSTEP', 'eNgine Visual Wave', 'RD101 Studio', 'RedSceneVision', 'AX LABS', '무빙', '중증외상센터', '콘크리트 유토피아']) {
    assert.ok(html.includes(name), `${name} 이(가) 홈에 없다`);
  }
  assert.match(html, /\/portfolio\/images\/moving\.jpg/);
  assert.ok(html.indexOf('무빙') < html.indexOf('힘을내요'), '대표작이 먼저 나와야 한다');
});

test('포트폴리오 경력이 LinkedIn 기준과 같다', () => {
  const html = read('portfolio/index.html');
  for (const text of ['RedSceneVision', 'Executive Producer &amp; CSO', 'AX LABS', 'RD101 Studio', 'eNgine Visual Wave', 'Jul 2025']) {
    assert.ok(html.includes(text), `${text} 이(가) 포트폴리오에 없다`);
  }
  assert.doesNotMatch(html, /Road101 &middot;|8년\+|8년간|Feb 2026/);
});

test('프로필·서밋 사진과 원우회장이 홈에 나온다', () => {
  const home = read('index.html');
  for (const file of ['images/ellen-profile.jpg', 'images/summit-2026-1.jpg', 'images/summit-2026-2.jpg']) {
    assert.ok(home.includes(`/${file}`), `${file} 이(가) 홈에 없다`);
    assert.ok(existsSync(join(dist, file)), `${file} 파일이 없다`);
  }
  assert.match(home, /제65대 원우회장/);
  assert.match(read('portfolio/index.html'), /제65대 원우회장/);
});

test('하지 않은 코칭 고객사 이름은 어느 화면에도 없다', () => {
  assert.doesNotMatch(read('index.html'), /두산모트롤/);
  assert.doesNotMatch(read('portfolio/index.html'), /두산모트롤/);
});

test('포트폴리오 화면에서 첫 화면으로 돌아갈 수 있다', () => {
  const html = read('portfolio/index.html');
  assert.match(html, /<a class="nav-logo" href="\/"/);
  assert.equal(html.split('<a href="/">&larr; 첫 화면</a>').length - 1, 2);
  assert.match(html, /<a class="back-btn" href="\/">/);
  assert.doesNotMatch(html, /history\.back\(\)/);
});

test('사내 포털은 회사 이름도 캡처도 없이 소개하고, 공개 가능한 것만 실었다고 밝힌다', () => {
  const html = read('index.html');
  assert.match(html, /사내 포털 직접 구축/);
  assert.doesNotMatch(html, /class="portal"|사내 포털 구축 사례/);
  assert.doesNotMatch(html, /portal-login/);
  assert.doesNotMatch(html, /mca|onrender/i);
  assert.match(html, /공개할 수 있는 곳만 적었습니다/);
  assert.match(html, /공개할 수 있는 사례만 소개합니다/);
});

test('포트폴리오 화면은 한글 단어 중간에서 줄을 바꾸지 않는다', () => {
  const html = read('portfolio/index.html');
  assert.match(html, /body \{\s*word-break: keep-all;/);
});
