import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useThemeStore, type ThemePreference, type Accent, type RadiusMode } from '../stores/theme';
import { useAuth } from '../stores/auth';
import { getAccentHex, radiusPresets } from '../theme/gluestack';

const accents: Accent[] = ['pink', 'purple', 'cyan', 'gray'];
const radiusModes: RadiusMode[] = ['sharp', 'subtle', 'rounded'];

export default function SettingsScreen() {
  const { preference, mode, accent, radiusMode, setPreference, setAccent, setRadiusMode } = useThemeStore();
  const { signOut } = useAuth();
  const accentHex = getAccentHex(accent);

  const setPref = (p: ThemePreference) => setPreference(p);

  return (
    <View className={mode === 'dark' ? 'flex-1 px-5 py-4 bg-neutral-900' : 'flex-1 px-5 py-4 bg-white'}>
      <Text className={mode === 'dark' ? 'text-white text-2xl font-semibold' : 'text-neutral-900 text-2xl font-semibold'}>Settings</Text>
      <View className="gap-3 mt-2">
        <View className="gap-2">
          <Text className={mode === 'dark' ? 'text-white font-semibold' : 'text-neutral-900 font-semibold'}>Chế độ giao diện</Text>
          <View className="flex-row gap-2">
            <Pressable
              onPress={() => setPref('system')}
              className="px-4 py-2"
              style={{
                borderRadius: radiusPresets[radiusMode].md,
                borderWidth: 1,
                borderColor: accentHex,
                backgroundColor: preference === 'system' ? accentHex : 'transparent',
              }}
            >
              <Text className={preference === 'system' ? 'text-white' : mode === 'dark' ? 'text-white' : 'text-neutral-900'}>System</Text>
            </Pressable>
            <Pressable
              onPress={() => setPref('light')}
              className="px-4 py-2"
              style={{
                borderRadius: radiusPresets[radiusMode].md,
                borderWidth: 1,
                borderColor: accentHex,
                backgroundColor: preference === 'light' ? accentHex : 'transparent',
              }}
            >
              <Text className={preference === 'light' ? 'text-white' : mode === 'dark' ? 'text-white' : 'text-neutral-900'}>Light</Text>
            </Pressable>
            <Pressable
              onPress={() => setPref('dark')}
              className="px-4 py-2"
              style={{
                borderRadius: radiusPresets[radiusMode].md,
                borderWidth: 1,
                borderColor: accentHex,
                backgroundColor: preference === 'dark' ? accentHex : 'transparent',
              }}
            >
              <Text className={preference === 'dark' ? 'text-white' : mode === 'dark' ? 'text-white' : 'text-neutral-900'}>Dark</Text>
            </Pressable>
          </View>
        </View>
        <View className="gap-2">
          <Text className={mode === 'dark' ? 'text-white font-semibold' : 'text-neutral-900 font-semibold'}>Accent color</Text>
          <View className="flex-row gap-2">
            {accents.map((a) => (
              <Pressable
                key={a}
                onPress={() => setAccent(a)}
                className="px-4 py-2"
                style={{
                  borderRadius: radiusPresets[radiusMode].full,
                  borderWidth: 1,
                  borderColor: accentHex,
                  backgroundColor: accent === a ? accentHex : 'transparent',
                }}
              >
                <Text className={accent === a ? 'text-white' : mode === 'dark' ? 'text-white' : 'text-neutral-900'}>{a}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <View className="gap-2">
          <Text className={mode === 'dark' ? 'text-white font-semibold' : 'text-neutral-900 font-semibold'}>Corner radius</Text>
          <View
            className={mode === 'dark' ? 'flex-row p-1 gap-1 bg-neutral-700' : 'flex-row p-1 gap-1 bg-neutral-200'}
            style={{ borderRadius: radiusPresets[radiusMode].full }}
          >
            {radiusModes.map((rm) => (
              <Pressable
                key={rm}
                onPress={() => setRadiusMode(rm)}
                className="px-4 py-2"
                style={{
                  borderRadius: radiusPresets[radiusMode].full,
                  backgroundColor: radiusMode === rm ? accentHex : 'transparent',
                }}
              >
                <Text className={radiusMode === rm ? 'text-white' : mode === 'dark' ? 'text-white' : 'text-neutral-900'}>{rm}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <View>
          <Pressable
            onPress={() => signOut()}
            className="px-4 py-2"
            style={{
              borderRadius: radiusPresets[radiusMode].md,
              borderWidth: 1,
              borderColor: accentHex,
            }}
          >
            <Text className={mode === 'dark' ? 'text-white' : 'text-neutral-900'}>Đăng xuất</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}
