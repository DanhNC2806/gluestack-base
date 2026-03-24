import React from 'react';
import { HStack, Text } from '@gluestack-ui/themed';

type Props = {
  label: string;
  value: string | number | null | undefined;
};

export default function TextInfo({ label, value }: Props) {
  return (
    <HStack space="md" alignItems="center">
      <Text fontWeight="600">{label}</Text>
      <Text>{value != null ? String(value) : '-'}</Text>
    </HStack>
  );
}

