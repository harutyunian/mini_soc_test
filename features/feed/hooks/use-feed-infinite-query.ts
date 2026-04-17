import { useInfiniteQuery } from '@tanstack/react-query';

import { getApiBaseUrl } from '@/lib/api/config';
import { FEED_PAGE_SIZE, fetchPostsPage } from '@/lib/api/posts';
import { queryKeys } from '@/lib/query/keys';

export function useFeedInfiniteQuery(userId: string) {
  const baseUrl = getApiBaseUrl();

  return useInfiniteQuery({
    queryKey: queryKeys.feed.infinite(userId, baseUrl),
    initialPageParam: undefined as string | undefined,
    queryFn: ({ pageParam }) =>
      fetchPostsPage({
        userId,
        baseUrl,
        cursor: pageParam,
        limit: FEED_PAGE_SIZE,
      }),
    getNextPageParam: (lastPage) =>
      lastPage.hasMore && lastPage.nextCursor ? lastPage.nextCursor : undefined,
  });
}
