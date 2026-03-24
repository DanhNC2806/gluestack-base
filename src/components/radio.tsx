import React from 'react';
import { Controller, type Control } from 'react-hook-form';
import { HStack, VStack, Text, Box } from '@gluestack-ui/themed';
import { TouchableOpacity } from 'react-native';

type Option = { label: string; value: string };

type RadioProps = {
  control: Control<any>;
  name: string;
  options: Option[];
  direction?: 'row' | 'column';
};

export default function Radio({ control, name, options, direction = 'column' }: RadioProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => {
        const Container = direction === 'row' ? HStack : VStack;
        return (
          <Container space="md">
            {options.map((opt) => (
              <TouchableOpacity key={opt.value} onPress={() => onChange(opt.value)}>
                <HStack alignItems="center" space="md">
                  <Box
                    w={18}
                    h={18}
                    borderRadius={18}
                    borderWidth={2}
                    borderColor="$muted400"
                    alignItems="center"
                    justifyContent="center"
                  >
                    <Box w={10} h={10} borderRadius={10} bgColor={value === opt.value ? '$accent' : 'transparent'} />
                  </Box>
                  <Text>{opt.label}</Text>
                </HStack>
              </TouchableOpacity>
            ))}
          </Container>
        );
      }}
    />
  );
}
