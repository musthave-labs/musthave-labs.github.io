import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// 릴스 자료 페이지. 파일명 = 호수 (13.md → /r/13).
// keyword·dm_text·caption_cta·pinned_comment 는 배포 동선 문구를 한 곳에서 맞추기 위한 항목이다.
const r = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/r' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    keyword: z.string().optional(),
    dm_text: z.string().optional(),
    caption_cta: z.string().optional(),
    pinned_comment: z.string().optional(),
    cover: z.string().optional(),
  }),
});

export const collections = { r };
