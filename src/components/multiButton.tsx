import React from 'react';
import { HStack, Button, ButtonText } from '@gluestack-ui/themed';

type Btn = { text: string; onPress: () => void; variant?: 'solid' | 'outline' | 'link'; action?: 'primary' | 'secondary' };

type MultiButtonProps = { buttons: Btn[]; space?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | '3xl' | '4xl' };

export default function MultiButton({ buttons, space = 'md' }: MultiButtonProps) {
  return (
    <HStack space={space}>
      {buttons.map((b, i) => (
        <Button key={`${b.text}-${i}`} onPress={b.onPress} variant={b.variant} action={b.action ?? 'primary'}>
          <ButtonText>{b.text}</ButtonText>
        </Button>
      ))}
    </HStack>
  );
}
