import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { usePlayerStore } from '../store/playerStore';
import { useAudioPlayer } from '../hooks/useAudioPlayer';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');

const MiniPlayer = () => {
  const {
    currentTrack,
    isPlaying,
    isVisible,
    setMiniPlayerVisible,
  } = usePlayerStore();

  const { play, pause, skipToNext, skipToPrevious } = useAudioPlayer();

  if (!isVisible || !currentTrack) {
    return null;
  }

  const handlePlayPause = () => {
    if (isPlaying) {
      pause();
    } else {
      play();
    }
  };

  const handleExpand = () => {
    router.push('/player');
  };

  const handleClose = () => {
    setMiniPlayerVisible(false);
  };

  const formatTrackInfo = () => {
    const parts = [];
    if (currentTrack.artist) parts.push(currentTrack.artist);
    if (currentTrack.topic) parts.push(currentTrack.topic);
    if (currentTrack.section) parts.push(currentTrack.section);
    return parts.join(' • ');
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.content} onPress={handleExpand}>
        {/* Track Artwork */}
        <Image 
          source={{ uri: currentTrack.artwork }} 
          style={styles.artwork}
        />

        {/* Track Info */}
        <View style={styles.trackInfo}>
          <Text style={styles.title} numberOfLines={1}>
            {currentTrack.title}
          </Text>
          <Text style={styles.subtitle} numberOfLines={1}>
            {formatTrackInfo()}
          </Text>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <TouchableOpacity
            style={styles.controlButton}
            onPress={skipToPrevious}
          >
            <Ionicons name="play-skip-back" size={20} color="#F8FAFC" />
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.controlButton, styles.playButton]}
            onPress={handlePlayPause}
          >
            <Ionicons
              name={isPlaying ? 'pause' : 'play'}
              size={20}
              color="#F8FAFC"
            />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlButton}
            onPress={skipToNext}
          >
            <Ionicons name="play-skip-forward" size={20} color="#F8FAFC" />
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.controlButton}
            onPress={handleClose}
          >
            <Ionicons name="close" size={18} color="#94A3B8" />
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 65, // Above tab bar
    left: 0,
    right: 0,
    backgroundColor: '#1E293B',
    borderTopWidth: 1,
    borderTopColor: '#334155',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    minHeight: 64,
  },
  artwork: {
    width: 40,
    height: 40,
    borderRadius: 6,
    marginRight: 12,
  },
  trackInfo: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  subtitle: {
    fontSize: 12,
    color: '#94A3B8',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  controlButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(59, 130, 246, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  playButton: {
    backgroundColor: '#059669',
    width: 36,
    height: 36,
    borderRadius: 18,
  },
});

export default MiniPlayer;