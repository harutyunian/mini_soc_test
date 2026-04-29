import { MaterialIcons } from '@expo/vector-icons';
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { BlurView } from 'expo-blur';
import Animated, { FadeInDown, useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

import { RemoteImage } from '@/components/ui/remote-image';
import { tokens } from '@/constants/tokens';
import type { Post } from '@/lib/api/types';

type Props = {
  post: Post;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function PostCardInner({ post }: Props) {
  const { author, title, preview, coverUrl, likesCount, commentsCount, tier } = post;
  const isPaid = tier === 'paid';
  const likeScale = useSharedValue(1);
  const commentScale = useSharedValue(1);

  const likeAnimatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: likeScale.value }] }));
  const commentAnimatedStyle = useAnimatedStyle(() => ({ transform: [{ scale: commentScale.value }] }));

  const header = (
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
  );

  if (isPaid) {
    return (
      <Animated.View entering={FadeInDown.duration(220)} style={styles.card}>
        {header}
        <View style={styles.paidLockedBlock} accessibilityLabel="Платная публикация">
          {coverUrl ? (
            <RemoteImage
              uri={coverUrl}
              variant="cover"
              style={styles.paidLockedImage}
              recyclingKey={`${post.id}-cover`}
              accessibilityLabel="Обложка публикации"
            />
          ) : (
            <View style={styles.paidLockedPlaceholder} />
          )}
          <BlurView intensity={42} tint="dark" style={styles.paidLockedBlur}>
            <View pointerEvents="none" style={styles.paidDim} />
            <View style={styles.paidOverlay}>
              <View style={styles.paidIconCircle} accessibilityRole="image" accessibilityLabel="Донат">
                <MaterialIcons name="attach-money" size={22} color={tokens.color.textOnPrimary} />
              </View>
              <Text style={styles.paidText}>
                Контент скрыт пользователем.{'\n'}Доступ откроется после доната.
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Отправить донат"
                style={({ pressed }) => [styles.paidButton, pressed && styles.paidButtonPressed]}
                onPress={() => {
                  // TODO: wire donate flow when backend is available
                }}
              >
                <Text style={styles.paidButtonText}>Отправить донат</Text>
              </Pressable>
            </View>
          </BlurView>
        </View>
      </Animated.View>
    );
  }

  return (
    <Animated.View entering={FadeInDown.duration(220)} style={styles.card}>
      {header}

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

      <Text style={styles.preview} numberOfLines={4}>
        {preview || post.body}
      </Text>

      <View style={styles.actions}>
        <AnimatedPressable
          style={[styles.pill, likeAnimatedStyle]}
          accessibilityRole="button"
          onPressIn={() => {
            likeScale.value = withSpring(0.96, { stiffness: 320, damping: 18 });
          }}
          onPressOut={() => {
            likeScale.value = withSpring(1, { stiffness: 320, damping: 18 });
          }}
        >
          <MaterialIcons name="favorite" size={18} color={tokens.color.like} />
          <Text style={styles.pillText}>{likesCount}</Text>
        </AnimatedPressable>
        <AnimatedPressable
          style={[styles.pillMuted, commentAnimatedStyle]}
          accessibilityRole="button"
          onPressIn={() => {
            commentScale.value = withSpring(0.96, { stiffness: 320, damping: 18 });
          }}
          onPressOut={() => {
            commentScale.value = withSpring(1, { stiffness: 320, damping: 18 });
          }}
        >
          <MaterialIcons name="chat-bubble-outline" size={18} color={tokens.color.textSecondary} />
          <Text style={styles.pillTextMuted}>{commentsCount}</Text>
        </AnimatedPressable>
      </View>
    </Animated.View>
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
  paidLockedBlock: {
    width: '100%',
    height: 260,
    borderRadius: tokens.radius.sm,
    marginBottom: tokens.spacing.md,
    overflow: 'hidden',
    backgroundColor: tokens.color.surfaceMuted,
  },
  paidLockedImage: {
    width: '100%',
    height: '100%',
  },
  paidLockedPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: tokens.color.surfaceMuted,
  },
  paidLockedBlur: {
    ...StyleSheet.absoluteFillObject,
  },
  paidDim: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.18)',
  },
  paidOverlay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: tokens.spacing.xl,
    gap: tokens.spacing.md,
  },
  paidIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: tokens.color.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  paidText: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: tokens.typography.body,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 22,
  },
  paidButton: {
    marginTop: tokens.spacing.xs,
    backgroundColor: tokens.color.primary,
    paddingVertical: 12,
    paddingHorizontal: 28,
    borderRadius: tokens.radius.button,
    alignSelf: 'center',
    alignItems: 'center',
    minWidth: 180,
  },
  paidButtonPressed: {
    backgroundColor: tokens.color.primaryPressed,
  },
  paidButtonText: {
    color: tokens.color.textOnPrimary,
    fontSize: tokens.typography.body,
    fontWeight: '700',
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
