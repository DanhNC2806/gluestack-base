import React from 'react';
import { VStack, Text, Input, InputField } from '@gluestack-ui/themed';

type Props = {
  value: string;
  onChangeText: (t: string) => void;
  label?: string;
  placeholder?: string;
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
  secureTextEntry?: boolean;
};

export default function InputBase({ value, onChangeText, label, placeholder, keyboardType, secureTextEntry }: Props) {
  return (
    <VStack space="xs">
      {label ? <Text fontWeight="600">{label}</Text> : null}
      <Input>
        <InputField value={value} onChangeText={onChangeText} placeholder={placeholder} keyboardType={keyboardType} secureTextEntry={secureTextEntry} />
      </Input>
    </VStack>
  );
}

