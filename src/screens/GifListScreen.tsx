import React from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { GifItem } from '../components/GifItem';
import { useGifs } from '../hooks/useGifs';
import { GiphyGif } from '../types/giphy.model';

const NUM_COLUMNS = 1;

export function GifListScreen() {
  const { gifs, loading, loadingMore, error, query, setQuery, loadMore } =
    useGifs();

  const searchBar = (
    <TextInput
      style={styles.searchInput}
      placeholder="Buscar GIFs..."
      value={query}
      onChangeText={setQuery}
      autoCorrect={false}
      autoCapitalize="none"
      clearButtonMode="while-editing"
    />
  );

  if (loading) {
    return (
      <View style={styles.container}>
        {searchBar}
        <View style={styles.centered}>
          <ActivityIndicator size="large" />
        </View>
      </View>
    );
  }

  if (error && gifs.length === 0) {
    return (
      <View style={styles.container}>
        {searchBar}
        <View style={styles.centered}>
          <Text style={styles.errorText}>{error}</Text>
          <Text style={styles.retryText} onPress={loadMore}>
            Tocá para reintentar
          </Text>
        </View>
      </View>
    );
  }

  if (gifs.length === 0 && query.trim() !== '') {
    return (
      <View style={styles.container}>
        {searchBar}
        <View style={styles.centered}>
          <Text style={styles.errorText}>
            No se encontraron GIFs para "{query.trim()}"
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {searchBar}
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
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchInput: {
    margin: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#dcdcdc',
    borderRadius: 8,
    fontSize: 16,
  },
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
