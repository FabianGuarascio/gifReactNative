import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import { GiphyGif } from '../types/giphy.model';

interface Props {
  gif: GiphyGif;
}

function GifItemComponent({ gif }: Props) {
  const { url, width, height } = gif.images.fixed_width;
  const aspectRatio = Number(width) / Number(height);

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: url }}
        style={[styles.image, { aspectRatio }]}
        resizeMode="cover"
      />
    </View>
  );
}

export const GifItem = React.memo(GifItemComponent);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 4,
  },
  image: {
    width: '100%',
    borderRadius: 8,
    backgroundColor: '#e1e1e1',
  },
});
