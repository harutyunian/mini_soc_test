import { getApiBaseUrl } from '@/lib/api/config';
import type { PostsResponse, PostTier } from '@/lib/api/types';

export const FEED_PAGE_SIZE = 10;

export async function fetchPostsPage(params: {
  userId: string;
  cursor?: string;
  limit?: number;
  tier?: PostTier;
  baseUrl?: string;
}): Promise<PostsResponse['data']> {
  const baseUrl = params.baseUrl ?? getApiBaseUrl();
  const limit = params.limit ?? FEED_PAGE_SIZE;
  const search = new URLSearchParams();
  search.set('limit', String(limit));
  if (params.cursor) {
    search.set('cursor', params.cursor);
  }
  if (params.tier) {
    search.set('tier', params.tier);
  }

  const url = `${baseUrl.replace(/\/$/, '')}/posts?${search.toString()}`;
  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${params.userId}`,
      Accept: 'application/json',
    },
  });

  const json = (await res.json()) as PostsResponse | { ok: false };

  if (!res.ok || !json.ok || !('data' in json)) {
    throw new Error('FETCH_POSTS_FAILED');
  }

  return json.data;
}
