import React from 'react';
import { VStack, HStack, Button, ButtonText, Text } from '@gluestack-ui/themed';

type Props = {
  fileName?: string;
  onPick?: () => void;
  onUpload?: () => void;
};

export default function UploadFile({ fileName, onPick, onUpload }: Props) {
  return (
    <VStack space="md">
      <Text>{fileName || 'Chưa chọn file'}</Text>
      <HStack space="md">
        <Button action="primary" variant="outline" onPress={onPick}>
          <ButtonText>Chọn file</ButtonText>
        </Button>
        <Button action="primary" onPress={onUpload}>
          <ButtonText>Upload</ButtonText>
        </Button>
      </HStack>
    </VStack>
  );
}
