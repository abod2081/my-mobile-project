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
import { Track } from '../../types/music';
import { usePlayerStore } from '../../store/playerStore';
import { useTrackPlayer } from '../../hooks/useTrackPlayer';

const SearchScreen = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const { setQueue, setCurrentIndex, setCurrentTrack } = usePlayerStore();
  const { addTracks, play } = useTrackPlayer();

  const filters = [
    { id: 'all', name: 'الكل', icon: 'apps' },
    { id: 'audiobooks', name: 'كتب صوتية', icon: 'book' },
    { id: 'lectures', name: 'محاضرات', icon: 'mic' },
    { id: 'explanations', name: 'شروحات', icon: 'school' },
  ];

  // Mock search function
  const searchContent = async (query: string): Promise<Track[]> => {
    if (!query.trim()) return [];
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const mockResults: Track[] = [
      {
        id: 'search-1',
        title: `مجموع الفتاوى - ${query}`,
        artist: 'ابن تيمية',
        duration: 3600,
        url: 'https://example.com/audio1.mp3',
        artwork: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
      },
      {
        id: 'search-2',
        title: `شرح العقيدة الواسطية - ${query}`,
        artist: 'الشيخ محمد بن عثيمين',
        duration: 2400,
        url: 'https://example.com/audio2.mp3',
        artwork: 'https://images.pexels.com/photos/1181248/pexels-photo-1181248.jpeg?auto=compress&cs=tinysrgb&w=300',
      },
      {
        id: 'search-3',
        title: `أقوال المنصفين في ابن تيمية - ${query}`,
        artist: 'مجموعة من العلماء',
        duration: 1800,
        url: 'https://example.com/audio3.mp3',
        artwork: 'https://images.pexels.com/photos/1644888/pexels-photo-1644888.jpeg?auto=compress&cs=tinysrgb&w=300',
      },
    ];
    
    return mockResults;
  };

  const { data: searchResults = [], isLoading } = useQuery({
    queryKey: ['search', searchQuery, selectedFilter],
    queryFn: () => searchContent(searchQuery),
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
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const renderTrack = ({ item, index }: { item: Track; index: number }) => (
    <TouchableOpacity
      style={styles.trackItem}
      onPress={() => playTrack(item, index)}
    >
      <Image source={{ uri: item.artwork }} style={styles.trackArtwork} />
      <View style={styles.trackInfo}>
        <Text style={styles.trackTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.trackArtist} numberOfLines={1}>
          {item.artist}
        </Text>
        <Text style={styles.trackDuration}>
          {formatDuration(item.duration)}
        </Text>
      </View>
      <TouchableOpacity style={styles.playButton}>
        <Ionicons name="play" size={20} color="#059669" />
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="search" size={80} color="#64748B" />
      <Text style={styles.emptyTitle}>ابحث في المكتبة</Text>
      <Text style={styles.emptySubtitle}>
        اكتب كلمة أو عبارة للبحث في محتوى مكتبة ابن تيمية الصوتية
      </Text>
    </View>
  );

  const renderLoadingState = () => (
    <View style={styles.loadingState}>
      <Text style={styles.loadingText}>جاري البحث...</Text>
    </View>
  );

  const renderNoResults = () => (
    <View style={styles.noResults}>
      <Ionicons name="document-text-outline" size={64} color="#64748B" />
      <Text style={styles.noResultsText}>لا توجد نتائج</Text>
      <Text style={styles.noResultsSubtext}>
        جرب البحث بكلمات مختلفة أو تحقق من الإملاء
      </Text>
    </View>
  );

  const renderSuggestions = () => (
    <View style={styles.suggestions}>
      <Text style={styles.suggestionsTitle}>اقتراحات البحث</Text>
      <View style={styles.suggestionTags}>
        {['العقيدة الواسطية', 'مجموع الفتاوى', 'الرد على المنطقيين', 'درء التعارض'].map((suggestion) => (
          <TouchableOpacity
            key={suggestion}
            style={styles.suggestionTag}
            onPress={() => setSearchQuery(suggestion)}
          >
            <Text style={styles.suggestionText}>{suggestion}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>البحث</Text>
        <Text style={styles.headerSubtitle}>ابحث في تراث ابن تيمية الصوتي</Text>
      </View>

      {/* Search Input */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Ionicons name="search" size={20} color="#64748B" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="ابحث في الكتب والمحاضرات والشروحات..."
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

      {/* Filters */}
      <View style={styles.filtersContainer}>
        <FlashList
          data={filters}
          horizontal
          showsHorizontalScrollIndicator={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[
                styles.filterButton,
                selectedFilter === item.id && styles.activeFilterButton,
              ]}
              onPress={() => setSelectedFilter(item.id)}
            >
              <Ionicons
                name={item.icon as any}
                size={16}
                color={selectedFilter === item.id ? '#FFFFFF' : '#94A3B8'}
              />
              <Text
                style={[
                  styles.filterText,
                  selectedFilter === item.id && styles.activeFilterText,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
          keyExtractor={(item) => item.id}
          estimatedItemSize={100}
          contentContainerStyle={styles.filtersContent}
        />
      </View>

      {/* Results */}
      <View style={styles.resultsContainer}>
        {searchQuery.length === 0 ? (
          <>
            {renderEmptyState()}
            {renderSuggestions()}
          </>
        ) : isLoading ? (
          renderLoadingState()
        ) : searchResults.length === 0 ? (
          renderNoResults()
        ) : (
          <FlashList
            data={searchResults}
            renderItem={renderTrack}
            keyExtractor={(item) => item.id}
            estimatedItemSize={90}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={() => (
              <Text style={styles.resultsCount}>
                {searchResults.length} نتيجة للبحث عن "{searchQuery}"
              </Text>
            )}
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
  header: {
    backgroundColor: '#059669',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#A7F3D0',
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
  filtersContainer: {
    height: 50,
    marginBottom: 10,
  },
  filtersContent: {
    paddingHorizontal: 20,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    gap: 6,
  },
  activeFilterButton: {
    backgroundColor: '#059669',
  },
  filterText: {
    fontSize: 14,
    color: '#94A3B8',
    fontWeight: '500',
  },
  activeFilterText: {
    color: '#FFFFFF',
  },
  resultsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  resultsCount: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 16,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingBottom: 100,
  },
  emptyTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginTop: 20,
    marginBottom: 12,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  suggestions: {
    marginTop: 40,
  },
  suggestionsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 16,
  },
  suggestionTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  suggestionTag: {
    backgroundColor: '#1E293B',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  suggestionText: {
    fontSize: 14,
    color: '#94A3B8',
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
    fontSize: 20,
    fontWeight: '600',
    color: '#F8FAFC',
    marginTop: 16,
    marginBottom: 8,
  },
  noResultsSubtext: {
    fontSize: 14,
    color: '#94A3B8',
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  trackArtwork: {
    width: 60,
    height: 60,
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
    lineHeight: 22,
  },
  trackArtist: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 4,
  },
  trackDuration: {
    fontSize: 12,
    color: '#64748B',
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SearchScreen;