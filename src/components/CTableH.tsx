import React from 'react';
import { HStack, Text } from '@gluestack-ui/themed';

type Column = { key: string; title: string; width?: number };

type Props = { columns: Column[] };

export default function CTableH({ columns }: Props) {
  return (
    <HStack space="md">
      {columns.map((c) => (
        <Text key={c.key} fontWeight="700" color="$accent" style={{ width: c.width }}>{c.title}</Text>
      ))}
    </HStack>
  );
}
