import React from 'react';
import { Controller, type Control } from 'react-hook-form';
import { HStack, Button, ButtonText, Input, InputField } from '@gluestack-ui/themed';

type NumberProps = {
  control: Control<any>;
  name: string;
  min?: number;
  max?: number;
  step?: number;
};

export default function NumberInput({ control, name, min, max, step = 1 }: NumberProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value = 0, onChange } }) => (
        <HStack alignItems="center" space="md">
          <Button size="sm" variant="outline" onPress={() => onChange(Math.max(min ?? -Infinity, Number(value) - step))}>
            <ButtonText>-</ButtonText>
          </Button>
          <Input w={120}>
            <InputField
              value={String(value ?? '')}
              onChangeText={(t) => {
                const n = Number(t);
                if (!Number.isNaN(n)) onChange(n);
              }}
              keyboardType="numeric"
            />
          </Input>
          <Button size="sm" variant="outline" onPress={() => onChange(Math.min(max ?? Infinity, Number(value) + step))}>
            <ButtonText>+</ButtonText>
          </Button>
        </HStack>
      )}
    />
  );
}

