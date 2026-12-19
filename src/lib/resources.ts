import { getCollection, type CollectionEntry } from 'astro:content';

export type Resource = CollectionEntry<'r'>;

/** 공개 대상 자료만 고른다. 개발 서버에서는 초안도 보여 미리보기로 컨펌할 수 있다. */
export function isVisible(entry: Pick<Resource, 'data'>, isProd: boolean): boolean {
  return !isProd || !entry.data.draft;
}

/** 최신순으로 정렬한 새 배열을 돌려준다. */
export function byNewest<T extends Pick<Resource, 'data'>>(entries: readonly T[]): T[] {
  return [...entries].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function getVisibleResources(): Promise<Resource[]> {
  const all = await getCollection('r');
  return byNewest(all.filter((e) => isVisible(e, import.meta.env.PROD)));
}
