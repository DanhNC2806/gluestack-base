import React from 'react';
import Svg, { Defs, LinearGradient, Stop, Text as SvgText } from 'react-native-svg';
import { useThemeStore } from '../stores/theme';
import { getAccentHex } from '../theme/gluestack';

type Props = {
  text: string;
  width?: number;
  height?: number;
  colors?: [string, string];
  fontSize?: number;
  fontWeight?: string | number;
};

export default function GradientText({ text, width = 300, height = 60, colors, fontSize = 32, fontWeight = '700' }: Props) {
  const { accent } = useThemeStore();
  const c1 = getAccentHex(accent) || '#3B82F6';
  const c2 = colors?.[1] ?? c1;
  const used = colors ?? [c1, c2];
  return (
    <Svg width={width} height={height}>
      <Defs>
        <LinearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
          <Stop offset="0" stopColor={used[0]} />
          <Stop offset="1" stopColor={used[1]} />
        </LinearGradient>
      </Defs>
      <SvgText
        fill="url(#grad)"
        fontSize={fontSize}
        fontWeight={fontWeight}
        x={0}
        y={fontSize}
      >
        {text}
      </SvgText>
    </Svg>
  );
}
