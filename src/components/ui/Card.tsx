import React from 'react';
import { Box } from '@gluestack-ui/themed';

type Props = React.ComponentProps<typeof Box>;

export default function Card(props: Props) {
  return (
    <Box
      bg="$background"
      borderRadius="$xl"
      borderWidth={1}
      borderColor="$muted300"
      p="$4"
      {...props}
    />
  );
}

