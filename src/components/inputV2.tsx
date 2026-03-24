import React from 'react';
import { VStack, Text, Input, InputField, HStack } from '@gluestack-ui/themed';
import { ReactNode } from 'react';

type Props = {
  value: string;
  onChangeText: (t: string) => void;
  label?: string;
  placeholder?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
};

export default function InputV2({ value, onChangeText, label, placeholder, leftIcon, rightIcon }: Props) {
  return (
    <VStack space="xs">
      {label ? <Text fontWeight="600">{label}</Text> : null}
      <HStack alignItems="center" borderWidth={1} borderColor="#ddd" borderRadius={8} px="$3" py="$2" space="md">
        {leftIcon}
        <Input flex={1} variant="underlined">
          <InputField value={value} onChangeText={onChangeText} placeholder={placeholder} />
        </Input>
        {rightIcon}
      </HStack>
    </VStack>
  );
}

