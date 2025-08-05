import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryProvider } from '../providers/QueryProvider';
import { useFavoritesStore } from '../store/favoritesStore';
import { useFrameworkReady } from '../hooks/useFrameworkReady';
import MiniPlayer from '../components/MiniPlayer'
import { useFrameworkReady } from '@/hooks/useFrameworkReady';

export default function RootLayout() {
  useFrameworkReady();
  const { loadFavorites } = useFavoritesStore();

  useEffect(() => {
    loadFavorites();
  }, [loadFavorites]);

  return (
    <SafeAreaProvider>
      <QueryProvider>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="player" />
          <Stack.Screen name="sections" />
          <Stack.Screen name="settings" />
        </Stack>
        <MiniPlayer />
        <StatusBar style="light" backgroundColor="#065F46" />
      </QueryProvider>
    </SafeAreaProvider>
  );
}