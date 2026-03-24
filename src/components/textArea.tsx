import React from 'react';
import { Controller, type Control } from 'react-hook-form';
import { VStack, Text, Input, InputField } from '@gluestack-ui/themed';

type TextAreaProps = {
  control: Control<any>;
  name: string;
  label?: string;
  placeholder?: string;
};

export default function TextArea({ control, name, label, placeholder }: TextAreaProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur } }) => (
        <VStack space="xs">
          {label ? <Text fontWeight="600">{label}</Text> : null}
          <Input>
            <InputField
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder={placeholder}
              multiline
              style={{ minHeight: 100, textAlignVertical: 'top' }}
            />
          </Input>
        </VStack>
      )}
    />
  );
}

