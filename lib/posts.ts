import type { ComponentType } from 'react';
import type { SiteImage } from './images';
import UploadPost, { meta as uploadMeta } from '@/content/posts/what-happens-when-you-upload-a-recording';
import InterviewPost, { meta as interviewMeta } from '@/content/posts/transcribing-confidential-interviews';
import ModelsPost, { meta as modelsMeta } from '@/content/posts/whisper-models-tiny-base-small-medium';
import SubtitlesPost, { meta as subtitlesMeta } from '@/content/posts/srt-vs-vtt';
import LecturePost, { meta as lectureMeta } from '@/content/posts/record-and-search-a-lecture-offline';

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO date. */
  date: string;
  minutes: number;
  tag: string;
  image: SiteImage;
  sources: { label: string; url: string }[];
};

export type Post = PostMeta & { Body: ComponentType };

export const posts: Post[] = [
  { ...uploadMeta, Body: UploadPost },
  { ...interviewMeta, Body: InterviewPost },
  { ...modelsMeta, Body: ModelsPost },
  { ...subtitlesMeta, Body: SubtitlesPost },
  { ...lectureMeta, Body: LecturePost },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}
