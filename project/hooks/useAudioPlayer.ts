import { useEffect, useRef } from 'react';
import { Audio } from 'expo-av';
import { usePlayerStore } from '../store/playerStore';
import { audioService } from '../services/audioService';

export const useAudioPlayer = () => {
  const {
    currentTrack,
    isPlaying,
    setIsPlaying,
    setPosition,
    setDuration,
    setIsLoading,
    nextTrack,
    queue,
    currentIndex,
    repeatMode,
    playbackRate,
  } = usePlayerStore();

  const soundRef = useRef<Audio.Sound | null>(null);
  const statusUpdateInterval = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    audioService.initialize();
    return () => {
      if (statusUpdateInterval.current) {
        clearInterval(statusUpdateInterval.current);
      }
      audioService.unload();
    };
  }, []);

  useEffect(() => {
    if (currentTrack) {
      loadAndPlayTrack();
    }
  }, [currentTrack]);

  const loadAndPlayTrack = async () => {
    if (!currentTrack) return;

    try {
      setIsLoading(true);
      const sound = await audioService.loadTrack(currentTrack);
      
      if (sound) {
        soundRef.current = sound;
        
        // Set up status updates
        sound.setOnPlaybackStatusUpdate((status) => {
          if (status.isLoaded) {
            setPosition(Math.floor((status.positionMillis || 0) / 1000));
            setDuration(Math.floor((status.durationMillis || 0) / 1000));
            setIsPlaying(status.isPlaying || false);

            // Handle track end
            if (status.didJustFinish && !status.isLooping) {
              handleTrackEnd();
            }
          }
        });

        // Set playback rate
        await audioService.setRate(playbackRate);
      }
    } catch (error) {
      console.error('Error loading track:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleTrackEnd = () => {
    if (repeatMode === 'track') {
      play();
    } else if (repeatMode === 'queue' || queue.length > currentIndex + 1) {
      nextTrack();
    } else {
      setIsPlaying(false);
    }
  };

  const play = async () => {
    try {
      await audioService.play();
    } catch (error) {
      console.error('Error playing:', error);
    }
  };

  const pause = async () => {
    try {
      await audioService.pause();
    } catch (error) {
      console.error('Error pausing:', error);
    }
  };

  const stop = async () => {
    try {
      await audioService.stop();
      setPosition(0);
      setIsPlaying(false);
    } catch (error) {
      console.error('Error stopping:', error);
    }
  };

  const seekTo = async (position: number) => {
    try {
      await audioService.seekTo(position);
    } catch (error) {
      console.error('Error seeking:', error);
    }
  };

  const jumpForward = async (seconds: number = 30) => {
    try {
      const status = await audioService.getStatus();
      if (status && status.isLoaded) {
        const newPosition = Math.min(
          (status.positionMillis || 0) + (seconds * 1000),
          status.durationMillis || 0
        );
        await audioService.seekTo(newPosition / 1000);
      }
    } catch (error) {
      console.error('Error jumping forward:', error);
    }
  };

  const jumpBackward = async (seconds: number = 15) => {
    try {
      const status = await audioService.getStatus();
      if (status && status.isLoaded) {
        const newPosition = Math.max(
          (status.positionMillis || 0) - (seconds * 1000),
          0
        );
        await audioService.seekTo(newPosition / 1000);
      }
    } catch (error) {
      console.error('Error jumping backward:', error);
    }
  };

  const setRate = async (rate: number) => {
    try {
      await audioService.setRate(rate);
    } catch (error) {
      console.error('Error setting rate:', error);
    }
  };

  const skipToNext = () => {
    if (queue.length > currentIndex + 1) {
      nextTrack();
    }
  };

  const skipToPrevious = () => {
    const { previousTrack } = usePlayerStore.getState();
    previousTrack();
  };

  return {
    play,
    pause,
    stop,
    seekTo,
    jumpForward,
    jumpBackward,
    skipToNext,
    skipToPrevious,
    setRate,
  };
};