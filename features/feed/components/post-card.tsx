import { MaterialIcons } from '@expo/vector-icons';
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { RemoteImage } from '@/components/ui/remote-image';
import { tokens } from '@/constants/tokens';
import { PaidPlaceholder } from './paid-placeholder';
import type { Post } from '@/lib/api/types';

type Props = {
  post: Post;
};

function PostCardInner({ post }: Props) {
  const { author, title, preview, coverUrl, likesCount, commentsCount, tier } = post;
  const isPaid = tier === 'paid';

  return (
    <View style={styles.card}>
      <View style={styles.authorRow}>
        <RemoteImage
          uri={author.avatarUrl}
          variant="avatar"
          style={styles.avatar}
          recyclingKey={`${post.id}-avatar`}
          accessibilityLabel={`Аватар: ${author.displayName}`}
        />
        <Text style={styles.authorName} numberOfLines={1}>
          {author.displayName}
        </Text>
      </View>

      {coverUrl ? (
        <RemoteImage
          uri={coverUrl}
          variant="cover"
          style={styles.cover}
          recyclingKey={`${post.id}-cover`}
          accessibilityLabel="Обложка публикации"
        />
      ) : null}

      <Text style={styles.title} numberOfLines={2}>
        {title}
      </Text>

      {isPaid ? (
        <PaidPlaceholder />
      ) : (
        <Text style={styles.preview} numberOfLines={4}>
          {preview || post.body}
        </Text>
      )}

      <View style={styles.actions}>
        <Pressable style={styles.pill} accessibilityRole="button">
          <MaterialIcons name="favorite" size={18} color={tokens.color.like} />
          <Text style={styles.pillText}>{likesCount}</Text>
        </Pressable>
        <Pressable style={styles.pillMuted} accessibilityRole="button">
          <MaterialIcons name="chat-bubble-outline" size={18} color={tokens.color.textSecondary} />
          <Text style={styles.pillTextMuted}>{commentsCount}</Text>
        </Pressable>
      </View>
    </View>
  );
}

export const PostCard = memo(PostCardInner);

const styles = StyleSheet.create({
  card: {
    backgroundColor: tokens.color.surface,
    borderRadius: tokens.radius.card,
    padding: tokens.spacing.lg,
    marginHorizontal: tokens.spacing.lg,
    marginBottom: tokens.spacing.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: tokens.color.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: tokens.spacing.sm,
    marginBottom: tokens.spacing.md,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: tokens.color.surfaceMuted,
  },
  authorName: {
    flex: 1,
    fontSize: tokens.typography.name,
    fontWeight: '600',
    color: tokens.color.textPrimary,
  },
  cover: {
    width: '100%',
    height: 200,
    borderRadius: tokens.radius.sm,
    marginBottom: tokens.spacing.md,
    backgroundColor: tokens.color.surfaceMuted,
  },
  title: {
    fontSize: tokens.typography.title,
    fontWeight: '700',
    color: tokens.color.textPrimary,
    marginBottom: tokens.spacing.sm,
  },
  preview: {
    fontSize: tokens.typography.body,
    color: tokens.color.textSecondary,
    lineHeight: 22,
    marginBottom: tokens.spacing.md,
  },
  actions: {
    flexDirection: 'row',
    gap: tokens.spacing.sm,
  },
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: tokens.color.surfaceMuted,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: tokens.radius.pill,
  },
  pillMuted: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: tokens.color.surfaceMuted,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: tokens.radius.pill,
  },
  pillText: {
    fontSize: tokens.typography.caption,
    fontWeight: '600',
    color: tokens.color.textPrimary,
  },
  pillTextMuted: {
    fontSize: tokens.typography.caption,
    fontWeight: '600',
    color: tokens.color.textSecondary,
  },
});
