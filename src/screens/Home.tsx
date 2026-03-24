import React from 'react';
import { View, Text } from 'react-native';
import { useThemeStore } from '../stores/theme';

export default function HomeScreen() {
  const { mode } = useThemeStore();
  return (
    <View className={mode === 'dark' ? 'flex-1 px-5 py-4 bg-neutral-900' : 'flex-1 px-5 py-4 bg-white'}>
      <Text className={mode === 'dark' ? 'text-white text-2xl font-semibold' : 'text-neutral-900 text-2xl font-semibold'}>Home</Text>
      <Text className={mode === 'dark' ? 'text-white mt-2' : 'text-neutral-900 mt-2'}>Xin chào 👋 Đây là gluestack-base.</Text>
    </View>
  );
}
