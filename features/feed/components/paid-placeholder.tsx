import { MaterialIcons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';

import { tokens } from '@/constants/tokens';

export function PaidPlaceholder() {
  return (
    <View style={styles.wrap} accessibilityRole="text" accessibilityLabel="Закрытый контент">
      <View style={styles.iconCircle}>
        <MaterialIcons name="lock" size={22} color={tokens.color.textOnPrimary} />
      </View>
      <Text style={styles.text}>
        Контент доступен подписчикам. Оформите подписку, чтобы читать полностью.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    backgroundColor: tokens.color.surfaceMuted,
    borderRadius: tokens.radius.sm,
    padding: tokens.spacing.lg,
    alignItems: 'center',
    gap: tokens.spacing.md,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: tokens.color.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    fontSize: tokens.typography.body,
    color: tokens.color.textSecondary,
    textAlign: 'center',
    lineHeight: 22,
  },
});
