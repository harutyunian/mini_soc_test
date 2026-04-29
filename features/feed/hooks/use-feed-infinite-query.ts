import { useInfiniteQuery } from '@tanstack/react-query';

import { getApiBaseUrl } from '@/lib/api/config';
import { FEED_PAGE_SIZE, fetchPostsPage } from '@/lib/api/posts';
import type { PostTier } from '@/lib/api/types';
import { queryKeys } from '@/lib/query/keys';

export type FeedTier = 'all' | PostTier;

export function useFeedInfiniteQuery(userId: string, tier: FeedTier) {
  const baseUrl = getApiBaseUrl();

  return useInfiniteQuery({
    queryKey: queryKeys.feed.infinite(userId, baseUrl, tier),
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) =>
      fetchPostsPage({
        userId,
        baseUrl,
        cursor: pageParam,
        limit: FEED_PAGE_SIZE,
        tier: tier === 'all' ? undefined : tier,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.hasMore && lastPage.nextCursor ? lastPage.nextCursor : undefined,
  });
}
