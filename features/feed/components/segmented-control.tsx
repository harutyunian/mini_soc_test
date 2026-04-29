import { memo, useEffect, useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View, type LayoutChangeEvent } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { tokens } from '@/constants/tokens';

export type SegmentedOption<T extends string> = {
  value: T;
  label: string;
};

type Props<T extends string> = {
  value: T;
  options: readonly SegmentedOption<T>[];
  onChange: (value: T) => void;
  accessibilityLabel?: string;
};

function SegmentedControlInner<T extends string>({
  value,
  options,
  onChange,
  accessibilityLabel,
}: Props<T>) {
  const [rootWidth, setRootWidth] = useState(0);
  const selectedIndex = useMemo(() => Math.max(0, options.findIndex((o) => o.value === value)), [options, value]);
  const indexSv = useSharedValue(selectedIndex);

  useEffect(() => {
    indexSv.value = withTiming(selectedIndex, { duration: 180 });
  }, [indexSv, selectedIndex]);

  const tabWidth = rootWidth > 0 ? (rootWidth - styles.root.padding * 2) / options.length : 0;

  const indicatorStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: indexSv.value * tabWidth }],
    };
  }, [tabWidth]);

  const onRootLayout = (e: LayoutChangeEvent) => {
    setRootWidth(e.nativeEvent.layout.width);
  };

  return (
    <View
      style={styles.root}
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      onLayout={onRootLayout}
    >
      {rootWidth > 0 ? (
        <Animated.View
          pointerEvents="none"
          style={[
            styles.indicator,
            { width: tabWidth },
            indicatorStyle,
          ]}
        />
      ) : null}
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            accessibilityRole="tab"
            accessibilityState={{ selected }}
            style={styles.tab}
          >
            <Text style={[styles.tabText, selected && styles.tabTextSelected]}>{opt.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export const SegmentedControl = memo(SegmentedControlInner) as typeof SegmentedControlInner;

const styles = StyleSheet.create({
  root: {
    flexDirection: 'row',
    backgroundColor: tokens.color.surface,
    borderRadius: tokens.radius.pill,
    padding: 4,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: tokens.color.border,
    overflow: 'hidden',
  },
  indicator: {
    position: 'absolute',
    top: 4,
    bottom: 4,
    left: 4,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.color.surfaceMuted,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: tokens.radius.pill,
  },
  tabText: {
    fontSize: tokens.typography.caption,
    fontWeight: '600',
    color: tokens.color.textSecondary,
  },
  tabTextSelected: {
    color: tokens.color.textPrimary,
  },
});

