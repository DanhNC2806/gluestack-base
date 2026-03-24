import React, { useState } from 'react';
import { Controller, type Control } from 'react-hook-form';
import { VStack, HStack, Text, Button, ButtonText } from '@gluestack-ui/themed';
import { TouchableOpacity, View } from 'react-native';

type Option = { label: string; value: string };

type SelectProps = {
  control: Control<any>;
  name: string;
  options: Option[];
  placeholder?: string;
};

export default function Select({ control, name, options, placeholder }: SelectProps) {
  const [open, setOpen] = useState(false);
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange } }) => (
        <VStack>
          <TouchableOpacity onPress={() => setOpen((o) => !o)}>
            <HStack alignItems="center" justifyContent="space-between" borderWidth={1} borderColor="#ddd" borderRadius={8} px="$3" py="$2">
              <Text>{value ? options.find((o) => o.value === value)?.label : placeholder || 'Chọn'}</Text>
              <View style={{ width: 10, height: 10, borderRightWidth: 2, borderBottomWidth: 2, borderColor: '#555', transform: [{ rotate: open ? '-135deg' : '45deg' }] }} />
            </HStack>
          </TouchableOpacity>
          {open ? (
            <VStack mt="$2" borderWidth={1} borderColor="#eee" borderRadius={8} overflow="hidden">
              {options.map((opt) => (
                <TouchableOpacity
                  key={opt.value}
                  onPress={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                >
                  <HStack px="$3" py="$2" alignItems="center" justifyContent="space-between">
                    <Text>{opt.label}</Text>
                    {value === opt.value ? (
                      <Button size="sm" action="primary">
                        <ButtonText>✓</ButtonText>
                      </Button>
                    ) : null}
                  </HStack>
                </TouchableOpacity>
              ))}
            </VStack>
          ) : null}
        </VStack>
      )}
    />
  );
}

