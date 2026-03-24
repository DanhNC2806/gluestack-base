import React from 'react';
import { VStack, HStack, Text } from '@gluestack-ui/themed';

type Column = { key: string; title: string; width?: number };

type TableProps<T extends Record<string, any>> = {
  columns: Column[];
  data: T[];
};

export default function Table<T extends Record<string, any>>({ columns, data }: TableProps<T>) {
  return (
    <VStack space="sm">
      <HStack space="md">
        {columns.map((c) => (
          <Text key={c.key} fontWeight="700" color="$accent" style={{ width: c.width }}>{c.title}</Text>
        ))}
      </HStack>
      {data.map((row, idx) => (
        <HStack key={idx} space="md">
          {columns.map((c) => (
            <Text key={c.key} style={{ width: c.width }}>{String(row[c.key] ?? '')}</Text>
          ))}
        </HStack>
      ))}
    </VStack>
  );
}
