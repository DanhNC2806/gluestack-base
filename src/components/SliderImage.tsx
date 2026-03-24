import React from 'react';
import { ScrollView, Image, View } from 'react-native';

type Item = { uri: string; width?: number; height?: number };
type Props = { images: Item[]; gap?: number };

export default function SliderImage({ images, gap = 12 }: Props) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {images.map((img, i) => (
        <View key={`${img.uri}-${i}`} style={{ marginRight: i === images.length - 1 ? 0 : gap }}>
          <Image source={{ uri: img.uri }} style={{ width: img.width ?? 240, height: img.height ?? 160, borderRadius: 8 }} resizeMode="cover" />
        </View>
      ))}
    </ScrollView>
  );
}

