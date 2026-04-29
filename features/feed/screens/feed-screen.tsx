import { FlashList } from '@shopify/flash-list';
import { observer } from 'mobx-react-lite';
import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, RefreshControl, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useQueryClient } from '@tanstack/react-query';

import { FeedError } from '@/features/feed/components/feed-error';
import { PostCard } from '@/features/feed/components/post-card';
import { SegmentedControl } from '@/features/feed/components/segmented-control';
import { useFeedInfiniteQuery } from '@/features/feed/hooks/use-feed-infinite-query';
import type { FeedTierUi } from '@/features/feed/stores/feed-ui-store';
import { FeedUiStore } from '@/features/feed/stores/feed-ui-store';
import { tokens } from '@/constants/tokens';
import { useAuthStore } from '@/contexts/auth-store-context';
import type { Post } from '@/lib/api/types';
import type { ListRenderItem } from '@shopify/flash-list';
import { queryKeys } from '@/lib/query/keys';

function FeedScreenInner() {
  const { userId } = useAuthStore();
  const feedUiStore = useState(() => new FeedUiStore())[0];
  const queryClient = useQueryClient();
  const tier = feedUiStore.tier;
  const {
    data,
    isPending,
    isError,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isRefetching,
  } = useFeedInfiniteQuery(userId, tier);

  const posts = useMemo(() => data?.pages.flatMap((p) => p.posts) ?? [], [data]);

  const onRefresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: queryKeys.feed.all });
    refetch();
  }, [queryClient, refetch]);

  const onEndReached = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const renderItem = useCallback<ListRenderItem<Post>>(({ item }) => <PostCard post={item} />, []);

  const ListFooter = useMemo(
    () =>
      isFetchingNextPage ? (
        <View style={styles.footer}>
          <ActivityIndicator color={tokens.color.primary} />
        </View>
      ) : null,
    [isFetchingNextPage]
  );

  const ListEmpty = useMemo(
    () =>
      !isPending ? (
        <View style={styles.empty}>
          <Text style={styles.emptyText}>Пока нет публикаций</Text>
        </View>
      ) : null,
    [isPending]
  );

  if (isPending && posts.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Лента</Text>
        </View>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={tokens.color.primary} />
        </View>
      </SafeAreaView>
    );
  }

  if (isError && posts.length === 0) {
    return (
      <SafeAreaView style={styles.safe} edges={['top']}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Лента</Text>
        </View>
        <FeedError onRetry={() => refetch()} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <Text style={styles.headerTitle}>Лента</Text>
        </View>
        <View style={styles.headerBottomRow}>
          <SegmentedControl<FeedTierUi>
            value={tier}
            onChange={(next) => feedUiStore.setTier(next)}
            accessibilityLabel="Фильтр ленты"
            options={[
              { value: 'all', label: 'Все' },
              { value: 'free', label: 'Бесплатно' },
              { value: 'paid', label: 'Платно' },
            ]}
          />
        </View>
      </View>
      <FlashList
        style={styles.list}
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.4}
        ListEmptyComponent={ListEmpty}
        ListFooterComponent={ListFooter}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching && !isFetchingNextPage}
            onRefresh={onRefresh}
            tintColor={tokens.color.primary}
            colors={[tokens.color.primary]}
          />
        }
        contentContainerStyle={posts.length === 0 ? styles.emptyList : styles.listContent}
        accessibilityLabel="Лента публикаций"
        drawDistance={250}
      />
    </SafeAreaView>
  );
}

export const FeedScreen = observer(FeedScreenInner);

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: tokens.color.surfaceMuted,
  },
  header: {
    paddingHorizontal: tokens.spacing.lg,
    paddingVertical: tokens.spacing.md,
    backgroundColor: tokens.color.surfaceMuted,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerBottomRow: {
    marginTop: tokens.spacing.sm,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: tokens.color.textPrimary,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  listContent: {
    paddingTop: tokens.spacing.sm,
    paddingBottom: tokens.spacing.xl,
  },
  footer: {
    paddingVertical: tokens.spacing.lg,
  },
  empty: {
    padding: tokens.spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: tokens.typography.body,
    color: tokens.color.textSecondary,
  },
  emptyList: {
    flexGrow: 1,
  },
  list: {
    flex: 1,
  },
});
