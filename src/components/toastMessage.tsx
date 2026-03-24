import React from 'react';
import { VStack, Text } from '@gluestack-ui/themed';

type Props = { visible: boolean; message: string; variant?: 'info' | 'success' | 'error' };

export default function ToastMessage({ visible, message, variant = 'info' }: Props) {
  if (!visible) return null;
  const bg = variant === 'success' ? '#22C55E' : variant === 'error' ? '#EF4444' : undefined;
  return (
    <VStack position="absolute" bottom={20} left={20} right={20} bgColor={bg ?? '$accent'} borderRadius={8} px="$4" py="$3">
      <Text color="white">{message}</Text>
    </VStack>
  );
}
