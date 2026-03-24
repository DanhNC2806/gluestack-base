import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useThemeStore } from '../stores/theme';
import { usePosts, type Post } from '../api/example';
import { getAccentHex, radiusPresets } from '../theme/gluestack';

export default function ApiScreen() {
  const { mode, accent, radiusMode } = useThemeStore();
  const { data, isLoading, isError, refetch, isFetching } = usePosts();
  const accentHex = getAccentHex(accent);

  return (
    <View className={mode === 'dark' ? 'flex-1 px-5 py-4 bg-neutral-900' : 'flex-1 px-5 py-4 bg-white'}>
      <View className="flex-row items-center justify-between">
        <Text className={mode === 'dark' ? 'text-white text-2xl font-semibold' : 'text-neutral-900 text-2xl font-semibold'}>API</Text>
        <Pressable
          disabled={isFetching}
          onPress={() => refetch()}
          className="px-4 py-2"
          style={{ borderRadius: radiusPresets[radiusMode].md, borderWidth: 1, borderColor: accentHex }}
        >
          <Text className={mode === 'dark' ? 'text-white' : 'text-neutral-900'}>Reload</Text>
        </Pressable>
      </View>
      {isLoading ? <Text className={mode === 'dark' ? 'text-white' : 'text-neutral-900'}>Loading...</Text> : null}
      {isError ? <Text className="text-red-500">Có lỗi khi tải dữ liệu</Text> : null}
      <View className="gap-3 mt-2">
        {data?.map((p: Post) => (
          <View key={p.id} className="flex-row gap-2">
            <Text className={mode === 'dark' ? 'text-white' : 'text-neutral-900'}>- {p.title}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}
