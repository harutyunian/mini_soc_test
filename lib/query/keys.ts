export const queryKeys = {
  feed: {
    all: ['posts', 'feed'] as const,
    infinite: (userId: string, baseUrl: string) =>
      [...queryKeys.feed.all, 'infinite', userId, baseUrl] as const,
  },
} as const;
