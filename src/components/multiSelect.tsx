import React from 'react';
import { Controller, type Control } from 'react-hook-form';
import { VStack, HStack, Text, Box } from '@gluestack-ui/themed';
import { TouchableOpacity } from 'react-native';

type Option = { label: string; value: string };

type MultiSelectProps = {
  control: Control<any>;
  name: string;
  options: Option[];
};

export default function MultiSelect({ control, name, options }: MultiSelectProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value = [], onChange } }) => (
        <VStack space="sm">
          {options.map((opt) => {
            const selected = Array.isArray(value) && value.includes(opt.value);
            return (
              <TouchableOpacity
                key={opt.value}
                onPress={() => {
                  const set = new Set<string>(value || []);
                  if (selected) set.delete(opt.value);
                  else set.add(opt.value);
                  onChange(Array.from(set));
                }}
              >
                <HStack alignItems="center" space="md">
                  <Box w={18} h={18} borderRadius={6} borderWidth={2} borderColor="$muted400" bgColor={selected ? '$accent' : 'transparent'} />
                  <Text>{opt.label}</Text>
                </HStack>
              </TouchableOpacity>
            );
          })}
        </VStack>
      )}
    />
  );
}
