import React from 'react';
import { Controller, type Control } from 'react-hook-form';
import { HStack, Text, Box } from '@gluestack-ui/themed';
import { TouchableOpacity } from 'react-native';

type CheckboxProps = {
  control: Control<any>;
  name: string;
  label?: string;
};

export default function Checkbox({ control, name, label }: CheckboxProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => (
        <TouchableOpacity onPress={() => onChange(!value)}>
          <HStack alignItems="center" space="md">
            <Box
              w={18}
              h={18}
              borderRadius={6}
              borderWidth={2}
              borderColor="$muted400"
              bgColor={value ? '$accent' : 'transparent'}
            />
            {label ? <Text>{label}</Text> : null}
          </HStack>
        </TouchableOpacity>
      )}
    />
  );
}
