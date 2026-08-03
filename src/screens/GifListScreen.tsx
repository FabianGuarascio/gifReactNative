import React from 'react';
import { ActivityIndicator, FlatList, Text, TextInput, View } from 'react-native';
import { GifItem } from '../components/GifItem';
import { useGifs } from '../hooks/useGifs';
import { GiphyGif } from '../types/giphy.model';

const NUM_COLUMNS = 1;

export function GifListScreen() {
  const { gifs, loading, loadingMore, error, query, setQuery, loadMore } =
    useGifs();

  const searchBar = (
    <TextInput
      className="m-2 px-3 py-2 border border-[#dcdcdc] rounded-lg text-base"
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
      <View className="flex-1">
        {searchBar}
        <View className="flex-1 items-center justify-center p-4">
          <ActivityIndicator size="large" />
        </View>
      </View>
    );
  }

  if (error && gifs.length === 0) {
    return (
      <View className="flex-1">
        {searchBar}
        <View className="flex-1 items-center justify-center p-4">
          <Text className="text-[#c0392b] text-center mb-3">{error}</Text>
          <Text className="text-[#2980b9] font-semibold" onPress={loadMore}>
            Tocá para reintentar
          </Text>
        </View>
      </View>
    );
  }

  if (gifs.length === 0 && query.trim() !== '') {
    return (
      <View className="flex-1">
        {searchBar}
        <View className="flex-1 items-center justify-center p-4">
          <Text className="text-[#c0392b] text-center mb-3">
            No se encontraron GIFs para "{query.trim()}"
          </Text>
        </View>
      </View>
    );
  }

  return (
    <View className="flex-1">
      {searchBar}
      <FlatList
        className="flex-1"
        data={gifs}
        keyExtractor={(item: GiphyGif) => item.id}
        renderItem={({ item }) => <GifItem gif={item} />}
        numColumns={NUM_COLUMNS}
        contentContainerClassName="p-1"
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loadingMore ? (
            <View className="my-4">
              <ActivityIndicator />
            </View>
          ) : null
        }
      />
    </View>
  );
}
