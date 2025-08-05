import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryProvider } from './providers/QueryProvider';
import { useFavoritesStore } from './store/favoritesStore';
import { useTrackPlayer } from './hooks/useTrackPlayer';
import MainNavigator from './navigation/MainNavigator';

export default function App() {
  const { loadFavorites } = useFavoritesStore();
  useTrackPlayer();

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  return (
    <SafeAreaProvider>
      <QueryProvider>
        <MainNavigator />
        <StatusBar style="light" backgroundColor="#1E293B" />
      </QueryProvider>
    </SafeAreaProvider>
  );
}