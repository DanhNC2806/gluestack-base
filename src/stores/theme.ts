import { Appearance } from 'react-native';
import { create } from 'zustand';

export type ThemePreference = 'system' | 'light' | 'dark';
export type ThemeMode = 'light' | 'dark';
export type Accent = 'pink' | 'purple' | 'cyan' | 'gray';
export type RadiusMode = 'sharp' | 'subtle' | 'rounded';

type ThemeState = {
  preference: ThemePreference;
  mode: ThemeMode;
  accent: Accent;
  radiusMode: RadiusMode;
  setPreference: (preference: ThemePreference) => void;
  setAccent: (accent: Accent) => void;
  setRadiusMode: (mode: RadiusMode) => void;
};

const initialScheme = Appearance.getColorScheme() ?? 'light';

export const useThemeStore = create<ThemeState>()((set) => ({
  preference: 'system',
  mode: initialScheme,
  accent: 'pink',
  radiusMode: 'rounded',
  setPreference: (preference: ThemePreference) => {
    if (preference === 'system') {
      const scheme = Appearance.getColorScheme() ?? 'light';
      set({ preference, mode: scheme });
    } else {
      set({ preference, mode: preference });
    }
  },
  setAccent: (accent: Accent) => set({ accent }),
  setRadiusMode: (mode: RadiusMode) => set({ radiusMode: mode }),
}));

Appearance.addChangeListener(({ colorScheme }) => {
  const { preference } = useThemeStore.getState();
  if (preference === 'system') {
    useThemeStore.setState({ mode: colorScheme ?? 'light' });
  }
});
