import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { GifItem } from '../components/GifItem';
import { useGifs } from '../hooks/useGifs';
import { GiphyGif } from '../types/giphy.model';

const NUM_COLUMNS = 1;

export function GifListScreen() {
  const { gifs, loading, loadingMore, error, loadMore } = useGifs();

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error && gifs.length === 0) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
        <Text style={styles.retryText} onPress={loadMore}>
          Tocá para reintentar
        </Text>
      </View>
    );
  }

  return (
    <FlatList
      style={styles.list}
      data={gifs}
      keyExtractor={(item: GiphyGif) => item.id}
      renderItem={({ item }) => <GifItem gif={item} />}
      numColumns={NUM_COLUMNS}
      contentContainerStyle={styles.listContent}
      onEndReached={loadMore}
      onEndReachedThreshold={0.5}
      ListFooterComponent={
        loadingMore ? (
          <ActivityIndicator style={styles.footerSpinner} />
        ) : null
      }
    />
  );
}

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
  },
  errorText: {
    color: '#c0392b',
    textAlign: 'center',
    marginBottom: 12,
  },
  retryText: {
    color: '#2980b9',
    fontWeight: '600',
  },
  list: {
    flex: 1,
  },
  listContent: {
    padding: 4,
  },
  footerSpinner: {
    marginVertical: 16,
  },
});
