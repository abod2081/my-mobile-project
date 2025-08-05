import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { Track } from '../types/music';
import { usePlayerStore } from '../store/playerStore';
import { useTrackPlayer } from '../hooks/useTrackPlayer';

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const { setQueue, setCurrentIndex, setCurrentTrack } = usePlayerStore();
  const { addTracks, play } = useTrackPlayer();

  // Mock search function
  const searchTracks = async (query: string): Promise<Track[]> => {
    if (!query.trim()) return [];
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockResults: Track[] = [
      {
        id: 'search-1',
        title: `نتيجة البحث: ${query}`,
        artist: 'فنان البحث',
        duration: 180,
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
        artwork: 'https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg?auto=compress&cs=tinysrgb&w=300',
      },
      {
        id: 'search-2',
        title: `أغنية تحتوي على: ${query}`,
        artist: 'مطرب مشهور',
        duration: 220,
        url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
        artwork: 'https://images.pexels.com/photos/1644888/pexels-photo-1644888.jpeg?auto=compress&cs=tinysrgb&w=300',
      },
    ];
    
    return mockResults;
  };

  const { data: searchResults = [], isLoading } = useQuery({
    queryKey: ['search', searchQuery],
    queryFn: () => searchTracks(searchQuery),
    enabled: searchQuery.length > 0,
  });

  const playTrack = async (track: Track, index: number) => {
    try {
      setQueue(searchResults);
      setCurrentIndex(index);
      setCurrentTrack(track);
      await addTracks(searchResults);
      await play();
    } catch (error) {
      console.error('Error playing track:', error);
    }
  };

  const formatDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderTrack = ({ item, index }: { item: Track; index: number }) => (
    <TouchableOpacity
      style={styles.trackItem}
      onPress={() => playTrack(item, index)}
    >
      <Image source={{ uri: item.artwork }} style={styles.trackArtwork} />
      <View style={styles.trackInfo}>
        <Text style={styles.trackTitle} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={styles.trackArtist} numberOfLines={1}>
          {item.artist}
        </Text>
      </View>
      <View style={styles.trackMeta}>
        <Text style={styles.trackDuration}>
          {formatDuration(item.duration)}
        </Text>
        <TouchableOpacity style={styles.playButton}>
          <Ionicons name="play" size={20} color="#3B82F6" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="search" size={64} color="#64748B" />
      <Text style={styles.emptyTitle}>ابحث عن الموسيقى</Text>
      <Text style={styles.emptySubtitle}>
        اكتب اسم الأغنية أو الفنان للبحث
      </Text>
    </View>
  );

  const renderLoadingState = () => (
    <View style={styles.loadingState}>
      <Text style={styles.loadingText}>جاري البحث...</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Search Input */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color="#64748B" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="ابحث عن الأغاني والفنانين..."
            placeholderTextColor="#64748B"
            value={searchQuery}
            onChangeText={setSearchQuery}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity
              onPress={() => setSearchQuery('')}
              style={styles.clearButton}
            >
              <Ionicons name="close-circle" size={20} color="#64748B" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Results */}
      <View style={styles.resultsContainer}>
        {searchQuery.length === 0 ? (
          renderEmptyState()
        ) : isLoading ? (
          renderLoadingState()
        ) : searchResults.length === 0 ? (
          <View style={styles.noResults}>
            <Ionicons name="musical-notes-outline" size={48} color="#64748B" />
            <Text style={styles.noResultsText}>لا توجد نتائج</Text>
            <Text style={styles.noResultsSubtext}>
              جرب البحث بكلمات مختلفة
            </Text>
          </View>
        ) : (
          <FlashList
            data={searchResults}
            renderItem={renderTrack}
            keyExtractor={(item) => item.id}
            estimatedItemSize={80}
            showsVerticalScrollIndicator={false}
          />
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  searchContainer: {
    padding: 20,
    paddingBottom: 10,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    paddingHorizontal: 16,
    height: 48,
  },
  searchIcon: {
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#F8FAFC',
  },
  clearButton: {
    marginLeft: 8,
  },
  resultsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginTop: 16,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
  },
  loadingState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#94A3B8',
  },
  noResults: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  noResultsText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#F8FAFC',
    marginTop: 16,
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  trackArtwork: {
    width: 50,
    height: 50,
    borderRadius: 8,
    marginRight: 12,
  },
  trackInfo: {
    flex: 1,
  },
  trackTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 4,
  },
  trackArtist: {
    fontSize: 14,
    color: '#94A3B8',
  },
  trackMeta: {
    alignItems: 'flex-end',
  },
  trackDuration: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 8,
  },
  playButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SearchScreen;