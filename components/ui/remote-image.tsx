import { MaterialIcons } from '@expo/vector-icons';
import { Image, type ImageContentFit } from 'expo-image';
import { useCallback, useState } from 'react';
import { StyleSheet, View, type ImageStyle, type StyleProp } from 'react-native';

import { tokens } from '@/constants/tokens';

const NON_IMAGE_EXT = /\.(webm|mp4|mov|m4v|mkv)(\?|#|$)/i;

const IMAGE_REQUEST_HEADERS = {
  Accept: 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
  'User-Agent': 'MecenateMobile/1.0 (Expo; like ReactNative)',
};

export type RemoteImageVariant = 'avatar' | 'cover';

type Props = {
  uri: string | null | undefined;
  style?: StyleProp<ImageStyle>;
  contentFit?: ImageContentFit;
  recyclingKey?: string;
  variant?: RemoteImageVariant;
  accessibilityLabel?: string;
};

function canDecodeAsImage(uri: string): boolean {
  const trimmed = uri.trim();
  if (!trimmed) return false;
  return !NON_IMAGE_EXT.test(trimmed.toLowerCase());
}

export const RemoteImage = ({
  uri,
  style,
  contentFit = 'cover',
  recyclingKey,
  variant = 'cover',
  accessibilityLabel,
}: Props) => {
  const [failed, setFailed] = useState(false);
  const resolved = uri?.trim() ?? '';
  const shouldTry = canDecodeAsImage(resolved) && !failed;

  const onError = useCallback(() => {
    setFailed(true);
  }, []);

  if (!shouldTry) {
    return (
      <View
        style={[style, styles.fallback, variant === 'avatar' && styles.fallbackAvatar]}
        accessibilityLabel={accessibilityLabel ?? 'Изображение недоступно'}
        accessibilityRole="image">
        <MaterialIcons
          name={variant === 'avatar' ? 'person' : 'image'}
          size={variant === 'avatar' ? 22 : 28}
          color={tokens.color.iconMuted}
        />
      </View>
    );
  }

  return (
    <Image
      source={{ uri: resolved, headers: IMAGE_REQUEST_HEADERS }}
      style={style}
      contentFit={contentFit}
      transition={180}
      cachePolicy="memory-disk"
      recyclingKey={recyclingKey ?? resolved}
      onError={onError}
      accessibilityLabel={accessibilityLabel}
    />
  );
};

const styles = StyleSheet.create({
  fallback: {
    backgroundColor: tokens.color.surfaceMuted,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  fallbackAvatar: {
    borderRadius: 999,
  },
});
