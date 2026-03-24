import React from 'react';
import { ActivityIndicator, View, StyleSheet } from 'react-native';
import { useThemeStore } from '../stores/theme';
import { getAccentHex } from '../theme/gluestack';

type LoadingProps = {
  size?: number | 'small' | 'large';
  color?: string;
  fullScreen?: boolean;
};

export default function Loading({ size = 'large', color, fullScreen }: LoadingProps) {
  const { accent } = useThemeStore();
  const accentColor = color ?? getAccentHex(accent) ?? '#3B82F6';
  if (fullScreen) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size={size} color={accentColor} />
      </View>
    );
  }
  return <ActivityIndicator size={size} color={accentColor} />;
}

const styles = StyleSheet.create({
  center: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
