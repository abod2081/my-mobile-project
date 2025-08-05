import TrackPlayer, { 
  Capability, 
  Event, 
  RepeatMode, 
  State,
  Track as TrackPlayerTrack,
  AppKilledPlaybackBehavior,
  AndroidAudioContentType,
  AndroidAudioFocus,
  AndroidAudioUsage,
} from 'react-native-track-player';
import { Track } from '../types/music';

class TrackPlayerService {
  private isInitialized = false;

  async initialize() {
    if (this.isInitialized) return;

    try {
      await TrackPlayer.setupPlayer({
        maxCacheSize: 1024 * 50, // 50MB cache
        iosBundleIdentifier: 'com.ibntaymiyyah.audiolibrary',
        androidAudioContentType: AndroidAudioContentType.Speech,
        androidAudioFocus: AndroidAudioFocus.Gain,
        androidAudioUsage: AndroidAudioUsage.Media,
      });

      await TrackPlayer.updateOptions({
        android: {
          appKilledPlaybackBehavior: AppKilledPlaybackBehavior.ContinuePlayback,
        },
        capabilities: [
          Capability.Play,
          Capability.Pause,
          Capability.SkipToNext,
          Capability.SkipToPrevious,
          Capability.Stop,
          Capability.SeekTo,
          Capability.JumpForward,
          Capability.JumpBackward,
        ],
        compactCapabilities: [
          Capability.Play,
          Capability.Pause,
          Capability.SkipToNext,
          Capability.SkipToPrevious,
        ],
        progressUpdateEventInterval: 1,
        forwardJumpInterval: 30,
        backwardJumpInterval: 15,
        notificationCapabilities: [
          Capability.Play,
          Capability.Pause,
          Capability.SkipToNext,
          Capability.SkipToPrevious,
          Capability.JumpForward,
          Capability.JumpBackward,
        ],
      });

      this.isInitialized = true;
    } catch (error) {
      console.error('Error initializing TrackPlayer:', error);
    }
  }

  convertToTrackPlayerTrack(track: Track): TrackPlayerTrack {
    return {
      id: track.id,
      url: track.localPath || track.url,
      title: track.title,
      artist: track.artist,
      album: track.album || track.section || 'مكتبة ابن تيمية',
      artwork: track.artwork || 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
      duration: track.duration,
      description: track.description || `${track.topic || ''} - ${track.section || ''}`.trim(),
      genre: track.section || 'إسلامي',
      date: new Date().toISOString(),
    };
  }

  async addTrack(track: Track) {
    try {
      const trackPlayerTrack = this.convertToTrackPlayerTrack(track);
      await TrackPlayer.add(trackPlayerTrack);
    } catch (error) {
      console.error('Error adding track:', error);
    }
  }

  async addTracks(tracks: Track[]) {
    try {
      const trackPlayerTracks = tracks.map(track => this.convertToTrackPlayerTrack(track));
      await TrackPlayer.add(trackPlayerTracks);
    } catch (error) {
      console.error('Error adding tracks:', error);
    }
  }

  async play() {
    try {
      await TrackPlayer.play();
    } catch (error) {
      console.error('Error playing:', error);
    }
  }

  async pause() {
    try {
      await TrackPlayer.pause();
    } catch (error) {
      console.error('Error pausing:', error);
    }
  }

  async stop() {
    try {
      await TrackPlayer.stop();
    } catch (error) {
      console.error('Error stopping:', error);
    }
  }

  async skipToNext() {
    try {
      await TrackPlayer.skipToNext();
    } catch (error) {
      console.error('Error skipping to next:', error);
    }
  }

  async skipToPrevious() {
    try {
      await TrackPlayer.skipToPrevious();
    } catch (error) {
      console.error('Error skipping to previous:', error);
    }
  }

  async seekTo(position: number) {
    try {
      await TrackPlayer.seekTo(position);
    } catch (error) {
      console.error('Error seeking:', error);
    }
  }

  async jumpForward(seconds: number = 30) {
    try {
      const position = await TrackPlayer.getPosition();
      await TrackPlayer.seekTo(position + seconds);
    } catch (error) {
      console.error('Error jumping forward:', error);
    }
  }

  async jumpBackward(seconds: number = 15) {
    try {
      const position = await TrackPlayer.getPosition();
      await TrackPlayer.seekTo(Math.max(0, position - seconds));
    } catch (error) {
      console.error('Error jumping backward:', error);
    }
  }

  async setRepeatMode(mode: 'off' | 'track' | 'queue') {
    try {
      const repeatMode = mode === 'off' ? RepeatMode.Off : 
                        mode === 'track' ? RepeatMode.Track : 
                        RepeatMode.Queue;
      await TrackPlayer.setRepeatMode(repeatMode);
    } catch (error) {
      console.error('Error setting repeat mode:', error);
    }
  }

  async setVolume(volume: number) {
    try {
      await TrackPlayer.setVolume(volume);
    } catch (error) {
      console.error('Error setting volume:', error);
    }
  }

  async setRate(rate: number) {
    try {
      await TrackPlayer.setRate(rate);
    } catch (error) {
      console.error('Error setting playback rate:', error);
    }
  }

  async reset() {
    try {
      await TrackPlayer.reset();
    } catch (error) {
      console.error('Error resetting player:', error);
    }
  }

  async getState() {
    try {
      return await TrackPlayer.getState();
    } catch (error) {
      console.error('Error getting state:', error);
      return State.None;
    }
  }

  async getPosition() {
    try {
      return await TrackPlayer.getPosition();
    } catch (error) {
      console.error('Error getting position:', error);
      return 0;
    }
  }

  async getDuration() {
    try {
      return await TrackPlayer.getDuration();
    } catch (error) {
      console.error('Error getting duration:', error);
      return 0;
    }
  }

  async getCurrentTrack() {
    try {
      return await TrackPlayer.getCurrentTrack();
    } catch (error) {
      console.error('Error getting current track:', error);
      return null;
    }
  }
}

export const trackPlayerService = new TrackPlayerService();