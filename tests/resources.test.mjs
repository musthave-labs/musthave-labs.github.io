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

test('홈에 muse 가 정한 소개와 버튼이 있다', () => {
  const html = read('index.html');
  assert.match(html, /AI로 일하고 고대 대학원 다니는 N잡러/);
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

test('연락처 페이지에 인스타 DM 링크가 있다', () => {
  assert.match(read('contact/index.html'), /ig\.me\/m\/2neoyoung/);
});
