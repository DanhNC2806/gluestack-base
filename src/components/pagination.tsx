import React from 'react';
import { HStack, Button, ButtonText, Text } from '@gluestack-ui/themed';

type Props = {
  page: number;
  total: number;
  onChange: (page: number) => void;
};

export default function Pagination({ page, total, onChange }: Props) {
  return (
    <HStack alignItems="center" space="md">
      <Button action="primary" variant="outline" isDisabled={page <= 1} onPress={() => onChange(page - 1)}>
        <ButtonText>Prev</ButtonText>
      </Button>
      <Text>{page} / {total}</Text>
      <Button action="primary" variant="outline" isDisabled={page >= total} onPress={() => onChange(page + 1)}>
        <ButtonText>Next</ButtonText>
      </Button>
    </HStack>
  );
}
