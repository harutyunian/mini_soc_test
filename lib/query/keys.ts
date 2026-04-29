export const queryKeys = {
  feed: {
    all: ['posts', 'feed'] as const,
    infinite: (userId: string, baseUrl: string, tier: 'all' | 'free' | 'paid') =>
      [...queryKeys.feed.all, 'infinite', userId, baseUrl, tier] as const,
  },
} as const;
