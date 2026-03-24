import React from 'react';
import { Controller, type Control } from 'react-hook-form';
import { HStack, Text } from '@gluestack-ui/themed';
import { Switch as RNSwitch } from 'react-native';
import { useThemeStore } from '../stores/theme';
import { getAccentHex } from '../theme/gluestack';

type SwitchProps = {
  control: Control<any>;
  name: string;
  label?: string;
};

export default function Switch({ control, name, label }: SwitchProps) {
  const { accent } = useThemeStore();
  const accentColor = getAccentHex(accent) || '#3B82F6';
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => (
        <HStack alignItems="center" space="md">
          <RNSwitch
            value={!!value}
            onValueChange={onChange}
            trackColor={{ true: accentColor, false: '#D1D5DB' }}
            thumbColor={!!value ? '#ffffff' : '#f1f5f9'}
          />
          {label ? <Text>{label}</Text> : null}
        </HStack>
      )}
    />
  );
}
