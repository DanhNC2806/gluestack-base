import React from 'react';
import { VStack, HStack, Button, ButtonText, Text, Image } from '@gluestack-ui/themed';

type Props = {
  uri?: string;
  onPick?: () => void;
  onUpload?: () => void;
};

export default function UploadImage({ uri, onPick, onUpload }: Props) {
  return (
    <VStack space="md">
      {uri ? <Image source={{ uri }} alt="preview" w={200} h={200} /> : <Text>Chưa chọn ảnh</Text>}
      <HStack space="md">
        <Button action="primary" variant="outline" onPress={onPick}>
          <ButtonText>Chọn ảnh</ButtonText>
        </Button>
        <Button action="primary" onPress={onUpload}>
          <ButtonText>Upload</ButtonText>
        </Button>
      </HStack>
    </VStack>
  );
}
