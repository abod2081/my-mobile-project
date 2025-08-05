import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
  ScrollView,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Slider from '@react-native-community/slider';
import { usePlayerStore } from '../store/playerStore';
import { useFavoritesStore } from '../store/favoritesStore';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import { router } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const PlayerScreen = () => {
  const {
    currentTrack,
    isPlaying,
    position,
    duration,
    repeatMode,
    shuffleMode,
    playbackRate,
    setRepeatMode,
    setShuffleMode,
    setPlaybackRate,
  } = usePlayerStore();

  const { isFavorite, addToFavorites, removeFromFavorites } = useFavoritesStore();
  
  const { 
    play, 
    pause, 
    stop,
    skipToNext, 
    skipToPrevious, 
    seekTo,
    jumpForward,
    jumpBackward,
    setRate 
  } = useAudioPlayer();

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePlayPause = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const handleStop = () => {
    Alert.alert(
      'إيقاف التشغيل',
      'هل تريد إيقاف التشغيل نهائياً؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        { text: 'إيقاف', onPress: stop, style: 'destructive' },
      ]
    );
  };

  const handleFavorite = () => {
    if (!currentTrack) return;
    
    if (isFavorite(currentTrack.id)) {
      removeFromFavorites(currentTrack.id);
    } else {
      addToFavorites(currentTrack);
    }
  };

  const handleRepeat = () => {
    const modes: ('off' | 'track' | 'queue')[] = ['off', 'track', 'queue'];
    const currentIndex = modes.indexOf(repeatMode);
    const nextMode = modes[(currentIndex + 1) % modes.length];
    setRepeatMode(nextMode);
  };

  const handlePlaybackRate = () => {
    const rates = [0.5, 0.75, 1.0, 1.25, 1.5, 2.0];
    const currentIndex = rates.indexOf(playbackRate);
    const nextRate = rates[(currentIndex + 1) % rates.length];
    setPlaybackRate(nextRate);
    setRate(nextRate);
  };

  const getRepeatIcon = () => {
    switch (repeatMode) {
      case 'track':
        return 'repeat';
      case 'queue':
        return 'repeat';
      default:
        return 'repeat';
    }
  };

  const getRepeatColor = () => {
    return repeatMode !== 'off' ? '#059669' : '#64748B';
  };

  if (!currentTrack) {
    return (
      <SafeAreaView style={styles.emptyContainer}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#F8FAFC" />
        </TouchableOpacity>
        
        <View style={styles.emptyContent}>
          <Ionicons name="musical-notes-outline" size={80} color="#64748B" />
          <Text style={styles.emptyTitle}>لا توجد مقاطع قيد التشغيل</Text>
          <Text style={styles.emptySubtitle}>
            اختر مقطعاً من المكتبة لبدء الاستماع
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-down" size={28} color="#F8FAFC" />
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>المشغل</Text>
          
          <TouchableOpacity style={styles.moreButton}>
            <Ionicons name="ellipsis-horizontal" size={24} color="#F8FAFC" />
          </TouchableOpacity>
        </View>

        {/* Artwork */}
        <View style={styles.artworkContainer}>
          <Image
            source={{ uri: currentTrack.artwork }}
            style={styles.artwork}
          />
        </View>

        {/* Track Info */}
        <View style={styles.trackInfo}>
          <Text style={styles.title} numberOfLines={2}>
            {currentTrack.title}
          </Text>
          
          <Text style={styles.artist} numberOfLines={1}>
            {currentTrack.artist}
          </Text>
          
          {currentTrack.album && (
            <Text style={styles.album} numberOfLines={1}>
              {currentTrack.album}
            </Text>
          )}
          
          {currentTrack.topic && (
            <Text style={styles.topic} numberOfLines={1}>
              الموضوع: {currentTrack.topic}
            </Text>
          )}
          
          {currentTrack.section && (
            <Text style={styles.section} numberOfLines={1}>
              القسم: {currentTrack.section}
            </Text>
          )}
        </View>

        {/* Progress Bar */}
        <View style={styles.progressContainer}>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={duration}
            value={position}
            onSlidingComplete={seekTo}
            minimumTrackTintColor="#059669"
            maximumTrackTintColor="#334155"
            thumbStyle={styles.sliderThumb}
          />
          <View style={styles.timeContainer}>
            <Text style={styles.timeText}>{formatTime(position)}</Text>
            <Text style={styles.timeText}>{formatTime(duration)}</Text>
          </View>
        </View>

        {/* Main Controls */}
        <View style={styles.mainControls}>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={() => setShuffleMode(!shuffleMode)}
          >
            <Ionicons
              name="shuffle"
              size={24}
              color={shuffleMode ? '#059669' : '#64748B'}
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlButton}
            onPress={skipToPrevious}
          >
            <Ionicons name="play-skip-back" size={32} color="#F8FAFC" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.playButton}
            onPress={handlePlayPause}
          >
            <Ionicons
              name={isPlaying ? 'pause' : 'play'}
              size={40}
              color="#F8FAFC"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlButton}
            onPress={skipToNext}
          >
            <Ionicons name="play-skip-forward" size={32} color="#F8FAFC" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlButton}
            onPress={handleRepeat}
          >
            <Ionicons
              name={getRepeatIcon()}
              size={24}
              color={getRepeatColor()}
            />
          </TouchableOpacity>
        </View>

        {/* Secondary Controls */}
        <View style={styles.secondaryControls}>
          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => jumpBackward(15)}
          >
            <Ionicons name="play-back" size={20} color="#94A3B8" />
            <Text style={styles.jumpText}>15</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={handleStop}
          >
            <Ionicons name="stop" size={20} color="#94A3B8" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => jumpForward(30)}
          >
            <Ionicons name="play-forward" size={20} color="#94A3B8" />
            <Text style={styles.jumpText}>30</Text>
          </TouchableOpacity>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleFavorite}
          >
            <Ionicons
              name={isFavorite(currentTrack.id) ? 'heart' : 'heart-outline'}
              size={24}
              color={isFavorite(currentTrack.id) ? '#DC2626' : '#64748B'}
            />
            <Text style={styles.actionText}>المفضلة</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="download-outline" size={24} color="#64748B" />
            <Text style={styles.actionText}>تحميل</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={handlePlaybackRate}
          >
            <Ionicons name="speedometer-outline" size={24} color="#64748B" />
            <Text style={styles.actionText}>{playbackRate}x</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
            <Ionicons name="list-outline" size={24} color="#64748B" />
            <Text style={styles.actionText}>القائمة</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  emptyContainer: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  emptyContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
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
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F8FAFC',
  },
  moreButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(30, 41, 59, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  artworkContainer: {
    alignItems: 'center',
    marginVertical: 32,
  },
  artwork: {
    width: width - 80,
    height: width - 80,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  trackInfo: {
    alignItems: 'center',
    paddingHorizontal: 32,
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#F8FAFC',
    textAlign: 'center',
    marginBottom: 8,
    lineHeight: 32,
  },
  artist: {
    fontSize: 18,
    color: '#059669',
    textAlign: 'center',
    marginBottom: 6,
    fontWeight: '600',
  },
  album: {
    fontSize: 16,
    color: '#94A3B8',
    textAlign: 'center',
    marginBottom: 4,
  },
  topic: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 4,
  },
  section: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
  },
  progressContainer: {
    paddingHorizontal: 32,
    marginBottom: 32,
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderThumb: {
    backgroundColor: '#059669',
    width: 20,
    height: 20,
  },
  timeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  timeText: {
    fontSize: 14,
    color: '#94A3B8',
    fontWeight: '500',
  },
  mainControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 32,
    marginBottom: 24,
  },
  controlButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#059669',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  secondaryControls: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 48,
    marginBottom: 32,
  },
  secondaryButton: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  jumpText: {
    position: 'absolute',
    fontSize: 10,
    color: '#94A3B8',
    fontWeight: 'bold',
    bottom: -2,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingHorizontal: 32,
    paddingBottom: 32,
  },
  actionButton: {
    alignItems: 'center',
    gap: 8,
  },
  actionText: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: '500',
  },
});

export default PlayerScreen;