import { Pressable, StyleSheet, Text, View } from 'react-native';

import { tokens } from '@/constants/tokens';

type Props = {
  onRetry: () => void;
};

export function FeedError({ onRetry }: Props) {
  return (
    <View style={styles.wrap}>
      <Text style={styles.title}>Не удалось загрузить публикации</Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={onRetry}
        accessibilityRole="button"
        accessibilityLabel="Повторить загрузку">
        <Text style={styles.buttonText}>Повторить</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: tokens.spacing.xl,
    paddingVertical: tokens.spacing.xl * 2,
    gap: tokens.spacing.lg,
    alignSelf: 'stretch',
  },
  title: {
    fontSize: tokens.typography.title,
    fontWeight: '600',
    color: tokens.color.textPrimary,
    textAlign: 'center',
  },
  button: {
    backgroundColor: tokens.color.primary,
    paddingVertical: 14,
    paddingHorizontal: 32,
    borderRadius: tokens.radius.button,
    alignSelf: 'stretch',
    alignItems: 'center',
  },
  buttonPressed: {
    backgroundColor: tokens.color.primaryPressed,
  },
  buttonText: {
    color: tokens.color.textOnPrimary,
    fontSize: tokens.typography.body,
    fontWeight: '600',
  },
});
