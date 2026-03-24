import React, { useState } from 'react';
import { Controller } from 'react-hook-form';
import { Input, InputField, HStack, Text } from '@gluestack-ui/themed';
import { Eye, EyeOff } from 'lucide-react-native';
import { TouchableOpacity } from 'react-native';

type Props = {
  control: any;
  name: string;
  label?: string;
  placeholder?: string;
  rules?: { [key: string]: any };
  isPassword?: boolean;
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  keyboardType?: 'default' | 'email-address' | 'numeric' | 'phone-pad';
};

export default function FormInput({ control, name, label, placeholder, rules, isPassword, autoCapitalize, keyboardType }: Props) {
  const [secure, setSecure] = useState<boolean>(!!isPassword);

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onChange, onBlur, value }, fieldState: { error } }) => (
        <>
          {label ? <Text fontWeight="600" mb="$1">{label}</Text> : null}
          <Input>
            <InputField
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              placeholder={placeholder}
              autoCapitalize={autoCapitalize}
              keyboardType={keyboardType}
              secureTextEntry={secure}
            />
            {isPassword ? (
              <TouchableOpacity onPress={() => setSecure((s) => !s)} style={{ position: 'absolute', right: 12, height: '100%', justifyContent: 'center' }}>
                {secure ? <Eye size={18} color="#888" /> : <EyeOff size={18} color="#888" />}
              </TouchableOpacity>
            ) : null}
          </Input>
          {error ? (
            <HStack mt="$1" alignItems="center" space="sm">
              <Text color="red.500" fontSize={12}>{error.message || 'Trường này không hợp lệ'}</Text>
            </HStack>
          ) : null}
        </>
      )}
    />
  );
}

