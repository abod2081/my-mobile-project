import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Ionicons } from '@expo/vector-icons';
import { useFavoritesStore } from '../store/favoritesStore';
import { usePlayerStore } from '../store/playerStore';
import { useTrackPlayer } from '../hooks/useTrackPlayer';
import { Track } from '../types/music';

const FavoritesScreen = () => {
  const { favorites, removeFromFavorites } = useFavoritesStore();
  const { setQueue, setCurrentIndex, setCurrentTrack } = usePlayerStore();
  const { addTracks, play } = useTrackPlayer();

  const playTrack = async (track: Track, index: number) => {
    try {
      setQueue(favorites);
      setCurrentIndex(index);
      setCurrentTrack(track);
      await addTracks(favorites);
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
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => playTrack(item, index)}
          >
            <Ionicons name="play" size={18} color="#3B82F6" />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => removeFromFavorites(item.id)}
          >
            <Ionicons name="heart" size={18} color="#EF4444" />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="heart-outline" size={64} color="#64748B" />
      <Text style={styles.emptyTitle}>لا توجد أغاني مفضلة</Text>
      <Text style={styles.emptySubtitle}>
        أضف أغانيك المفضلة لتظهر هنا
      </Text>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <Text style={styles.headerTitle}>المفضلة</Text>
      <Text style={styles.headerSubtitle}>
        {favorites.length} {favorites.length === 1 ? 'أغنية' : 'أغاني'}
      </Text>
      {favorites.length > 0 && (
        <TouchableOpacity
          style={styles.playAllButton}
          onPress={() => playTrack(favorites[0], 0)}
        >
          <Ionicons name="play" size={20} color="#F8FAFC" />
          <Text style={styles.playAllText}>تشغيل الكل</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      {favorites.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlashList
          data={favorites}
          renderItem={renderTrack}
          keyExtractor={(item) => item.id}
          estimatedItemSize={80}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={renderHeader}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  listContent: {
    paddingHorizontal: 20,
  },
  header: {
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
    marginBottom: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#94A3B8',
    marginBottom: 16,
  },
  playAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#3B82F6',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    alignSelf: 'flex-start',
  },
  playAllText: {
    color: '#F8FAFC',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginTop: 16,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 24,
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
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default FavoritesScreen;