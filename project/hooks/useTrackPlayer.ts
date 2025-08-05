import { useEffect } from 'react';
import TrackPlayer, { Event, State } from 'react-native-track-player';
import { usePlayerStore } from '../store/playerStore';
import { trackPlayerService } from '../services/trackPlayerService';

export const useTrackPlayer = () => {
  const {
    setIsPlaying,
    setPosition,
    setDuration,
    setCurrentTrack,
    setIsLoading,
    nextTrack,
    queue,
    currentIndex,
  } = usePlayerStore();

  useEffect(() => {
    // Initialize TrackPlayer
    trackPlayerService.initialize();

    // Set up event listeners
    const playbackStateListener = TrackPlayer.addEventListener(
      Event.PlaybackState,
      async (data) => {
        setIsPlaying(data.state === State.Playing);
        setIsLoading(data.state === State.Loading || data.state === State.Buffering);
      }
    );

    const playbackTrackChangedListener = TrackPlayer.addEventListener(
      Event.PlaybackTrackChanged,
      async (data) => {
        if (data.nextTrack !== undefined && queue[currentIndex]) {
          setCurrentTrack(queue[currentIndex]);
        }
      }
    );

    const playbackProgressUpdatedListener = TrackPlayer.addEventListener(
      Event.PlaybackProgressUpdated,
      (data) => {
        setPosition(data.position);
        setDuration(data.duration);
      }
    );

    const playbackQueueEndedListener = TrackPlayer.addEventListener(
      Event.PlaybackQueueEnded,
      () => {
        nextTrack();
      }
    );

    const remotePlayListener = TrackPlayer.addEventListener(
      Event.RemotePlay,
      () => trackPlayerService.play()
    );

    const remotePauseListener = TrackPlayer.addEventListener(
      Event.RemotePause,
      () => trackPlayerService.pause()
    );

    const remoteStopListener = TrackPlayer.addEventListener(
      Event.RemoteStop,
      () => trackPlayerService.stop()
    );

    const remoteNextListener = TrackPlayer.addEventListener(
      Event.RemoteNext,
      () => trackPlayerService.skipToNext()
    );

    const remotePreviousListener = TrackPlayer.addEventListener(
      Event.RemotePrevious,
      () => trackPlayerService.skipToPrevious()
    );

    const remoteJumpForwardListener = TrackPlayer.addEventListener(
      Event.RemoteJumpForward,
      () => trackPlayerService.jumpForward()
    );

    const remoteJumpBackwardListener = TrackPlayer.addEventListener(
      Event.RemoteJumpBackward,
      () => trackPlayerService.jumpBackward()
    );

    // Cleanup listeners
    return () => {
      playbackStateListener.remove();
      playbackTrackChangedListener.remove();
      playbackProgressUpdatedListener.remove();
      playbackQueueEndedListener.remove();
      remotePlayListener.remove();
      remotePauseListener.remove();
      remoteStopListener.remove();
      remoteNextListener.remove();
      remotePreviousListener.remove();
      remoteJumpForwardListener.remove();
      remoteJumpBackwardListener.remove();
    };
  }, [setIsPlaying, setPosition, setDuration, setCurrentTrack, setIsLoading, nextTrack, queue, currentIndex]);

  return {
    play: trackPlayerService.play,
    pause: trackPlayerService.pause,
    stop: trackPlayerService.stop,
    skipToNext: trackPlayerService.skipToNext,
    skipToPrevious: trackPlayerService.skipToPrevious,
    seekTo: trackPlayerService.seekTo,
    jumpForward: trackPlayerService.jumpForward,
    jumpBackward: trackPlayerService.jumpBackward,
    addTrack: trackPlayerService.addTrack,
    addTracks: trackPlayerService.addTracks,
    reset: trackPlayerService.reset,
    setVolume: trackPlayerService.setVolume,
    setRate: trackPlayerService.setRate,
    setRepeatMode: trackPlayerService.setRepeatMode,
  };
};