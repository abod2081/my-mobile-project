import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { Track } from '../types/music';
import { usePlayerStore } from '../store/playerStore';
import { useTrackPlayer } from '../hooks/useTrackPlayer';

// Mock data - في التطبيق الحقيقي، ستأتي من API
const mockTracks: Track[] = [
  {
    id: '1',
    title: 'أغنية جميلة',
    artist: 'مطرب مشهور',
    album: 'ألبوم رائع',
    duration: 240,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    artwork: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '2',
    title: 'لحن عذب',
    artist: 'فنان موهوب',
    album: 'مجموعة أغاني',
    duration: 195,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    artwork: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
  {
    id: '3',
    title: 'موسيقى هادئة',
    artist: 'عازف ماهر',
    album: 'ألحان الطبيعة',
    duration: 320,
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    artwork: 'https://images.pexels.com/photos/1699161/pexels-photo-1699161.jpeg?auto=compress&cs=tinysrgb&w=300',
  },
];

const HomeScreen = () => {
  const { setQueue, setCurrentIndex, setCurrentTrack } = usePlayerStore();
  const { addTracks, play } = useTrackPlayer();

  const { data: tracks = mockTracks, isLoading } = useQuery({
    queryKey: ['tracks'],
    queryFn: async () => {
      // في التطبيق الحقيقي، ستجلب البيانات من API
      await new Promise(resolve => setTimeout(resolve, 1000));
      return mockTracks;
    },
  });

  const playTrack = async (track: Track, index: number) => {
    try {
      setQueue(tracks);
      setCurrentIndex(index);
      setCurrentTrack(track);
      await addTracks(tracks);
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

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>جاري التحميل...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.welcomeText}>مرحباً بك</Text>
          <Text style={styles.subtitle}>اكتشف موسيقى جديدة</Text>
        </View>

        {/* Featured Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>الأغاني المميزة</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {tracks.slice(0, 3).map((track, index) => (
              <TouchableOpacity
                key={track.id}
                style={styles.featuredItem}
                onPress={() => playTrack(track, index)}
              >
                <Image source={{ uri: track.artwork }} style={styles.featuredArtwork} />
                <Text style={styles.featuredTitle} numberOfLines={1}>
                  {track.title}
                </Text>
                <Text style={styles.featuredArtist} numberOfLines={1}>
                  {track.artist}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* All Tracks Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>جميع الأغاني</Text>
        </View>
      </ScrollView>

      {/* Tracks List */}
      <View style={styles.tracksList}>
        <FlashList
          data={tracks}
          renderItem={renderTrack}
          keyExtractor={(item) => item.id}
          estimatedItemSize={80}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  scrollView: {
    flex: 0,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0F172A',
  },
  loadingText: {
    color: '#F8FAFC',
    fontSize: 16,
  },
  header: {
    padding: 20,
    paddingTop: 10,
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: '#94A3B8',
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 15,
    paddingHorizontal: 20,
  },
  featuredItem: {
    width: 140,
    marginLeft: 20,
  },
  featuredArtwork: {
    width: 140,
    height: 140,
    borderRadius: 12,
    marginBottom: 8,
  },
  featuredTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 4,
  },
  featuredArtist: {
    fontSize: 12,
    color: '#94A3B8',
  },
  tracksList: {
    flex: 1,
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

export default HomeScreen;