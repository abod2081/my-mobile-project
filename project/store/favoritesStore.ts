import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Track } from '../types/music';

interface FavoritesStore {
  favorites: Track[];
  loadFavorites: () => Promise<void>;
  addToFavorites: (track: Track) => Promise<void>;
  removeFromFavorites: (trackId: string) => Promise<void>;
  isFavorite: (trackId: string) => boolean;
}

const FAVORITES_KEY = 'music_favorites';

export const useFavoritesStore = create<FavoritesStore>((set, get) => ({
  favorites: [],

  loadFavorites: async () => {
    try {
      const stored = await AsyncStorage.getItem(FAVORITES_KEY);
      if (stored) {
        const favorites = JSON.parse(stored);
        set({ favorites });
      }
    } catch (error) {
      console.error('Error loading favorites:', error);
    }
  },

  addToFavorites: async (track) => {
    try {
      const { favorites } = get();
      const newFavorites = [...favorites, track];
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
      set({ favorites: newFavorites });
    } catch (error) {
      console.error('Error adding to favorites:', error);
    }
  },

  removeFromFavorites: async (trackId) => {
    try {
      const { favorites } = get();
      const newFavorites = favorites.filter(track => track.id !== trackId);
      await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
      set({ favorites: newFavorites });
    } catch (error) {
      console.error('Error removing from favorites:', error);
    }
  },

  isFavorite: (trackId) => {
    const { favorites } = get();
    return favorites.some(track => track.id === trackId);
  },
}));