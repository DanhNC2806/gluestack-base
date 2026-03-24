import { config as baseConfig } from '@gluestack-ui/config';
import type { Accent, RadiusMode } from '../stores/theme';

const accentTokens: Record<Accent, string> = {
  pink: '#F43F5E',
  purple: '#8B5CF6',
  cyan: '#06B6D4',
  gray: '#64748B',
};

export const radiusPresets: Record<RadiusMode, Record<string, number>> = {
  sharp: { sm: 4, md: 6, lg: 8, xl: 10, full: 12 },
  subtle: { sm: 8, md: 12, lg: 16, xl: 20, full: 9999 },
  rounded: { sm: 12, md: 16, lg: 20, xl: 24, full: 9999 },
};

export function buildThemeConfig(accent: Accent, radiusMode: RadiusMode) {
  const accentHex = accentTokens[accent];
  const colors = {
    ...(baseConfig.tokens.colors as any),
    accentPink: accentTokens.pink,
    accentPurple: accentTokens.purple,
    accentCyan: accentTokens.cyan,
    accentGray: accentTokens.gray,
  };
  const semanticAccent = {
    default: '$accentPink',
    pink: '$accentPink',
    purple: '$accentPurple',
    cyan: '$accentCyan',
    gray: '$accentGray',
  };
  const selectedSemantic = semanticAccent[accent as keyof typeof semanticAccent] || semanticAccent.default;
  const cfg: any = {
    ...baseConfig,
    tokens: {
      ...baseConfig.tokens,
      colors,
      radii: {
        ...(baseConfig.tokens.radii as any),
        ...radiusPresets[radiusMode],
      },
    },
    semanticTokens: {
      ...((baseConfig as any).semanticTokens || {}),
      colors: {
        ...((baseConfig as any).semanticTokens?.colors || {}),
        accent: selectedSemantic,
      },
    },
  };
  return cfg;
}

export function getAccentHex(accent: Accent): string {
  return accentTokens[accent] || accentTokens.pink;
}
