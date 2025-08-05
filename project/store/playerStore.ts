import { create } from 'zustand';
import { Track, PlayerState, MiniPlayerState } from '../types/music';

interface PlayerStore extends PlayerState, MiniPlayerState {
  // Player State Actions
  setCurrentTrack: (track: Track | null) => void;
  setIsPlaying: (playing: boolean) => void;
  setPosition: (position: number) => void;
  setDuration: (duration: number) => void;
  setQueue: (queue: Track[]) => void;
  setCurrentIndex: (index: number) => void;
  setRepeatMode: (mode: 'off' | 'track' | 'queue') => void;
  setShuffleMode: (shuffle: boolean) => void;
  setIsLoading: (loading: boolean) => void;
  setVolume: (volume: number) => void;
  setPlaybackRate: (rate: number) => void;
  
  // Mini Player Actions
  setMiniPlayerVisible: (visible: boolean) => void;
  setMiniPlayerExpanded: (expanded: boolean) => void;
  
  // Navigation Actions
  nextTrack: () => void;
  previousTrack: () => void;
  
  // Utility Actions
  addToQueue: (track: Track) => void;
  removeFromQueue: (trackId: string) => void;
  clearQueue: () => void;
}

export const usePlayerStore = create<PlayerStore>((set, get) => ({
  // Initial Player State
  currentTrack: null,
  isPlaying: false,
  position: 0,
  duration: 0,
  queue: [],
  currentIndex: 0,
  repeatMode: 'off',
  shuffleMode: false,
  isLoading: false,
  volume: 1.0,
  playbackRate: 1.0,
  
  // Initial Mini Player State
  isVisible: false,
  isExpanded: false,

  // Player State Actions
  setCurrentTrack: (track) => {
    set({ currentTrack: track });
    if (track) {
      set({ isVisible: true });
    }
  },
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setPosition: (position) => set({ position }),
  setDuration: (duration) => set({ duration }),
  setQueue: (queue) => set({ queue }),
  setCurrentIndex: (index) => set({ currentIndex: index }),
  setRepeatMode: (mode) => set({ repeatMode: mode }),
  setShuffleMode: (shuffle) => set({ shuffleMode: shuffle }),
  setIsLoading: (loading) => set({ isLoading: loading }),
  setVolume: (volume) => set({ volume }),
  setPlaybackRate: (rate) => set({ playbackRate: rate }),

  // Mini Player Actions
  setMiniPlayerVisible: (visible) => set({ isVisible: visible }),
  setMiniPlayerExpanded: (expanded) => set({ isExpanded: expanded }),

  // Navigation Actions
  nextTrack: () => {
    const { queue, currentIndex, repeatMode, shuffleMode } = get();
    if (queue.length === 0) return;

    let nextIndex = currentIndex;
    
    if (shuffleMode) {
      nextIndex = Math.floor(Math.random() * queue.length);
    } else if (repeatMode === 'track') {
      // Stay on same track
    } else if (repeatMode === 'queue') {
      nextIndex = (currentIndex + 1) % queue.length;
    } else {
      nextIndex = currentIndex + 1 < queue.length ? currentIndex + 1 : 0;
    }

    set({ 
      currentIndex: nextIndex,
      currentTrack: queue[nextIndex] || null
    });
  },

  previousTrack: () => {
    const { queue, currentIndex } = get();
    if (queue.length === 0) return;

    const prevIndex = currentIndex - 1 >= 0 ? currentIndex - 1 : queue.length - 1;
    set({ 
      currentIndex: prevIndex,
      currentTrack: queue[prevIndex] || null
    });
  },

  // Utility Actions
  addToQueue: (track) => {
    const { queue } = get();
    set({ queue: [...queue, track] });
  },

  removeFromQueue: (trackId) => {
    const { queue, currentIndex } = get();
    const newQueue = queue.filter(track => track.id !== trackId);
    const removedIndex = queue.findIndex(track => track.id === trackId);
    
    let newCurrentIndex = currentIndex;
    if (removedIndex < currentIndex) {
      newCurrentIndex = currentIndex - 1;
    } else if (removedIndex === currentIndex) {
      newCurrentIndex = Math.min(currentIndex, newQueue.length - 1);
    }
    
    set({ 
      queue: newQueue,
      currentIndex: newCurrentIndex,
      currentTrack: newQueue[newCurrentIndex] || null
    });
  },

  clearQueue: () => {
    set({ 
      queue: [],
      currentIndex: 0,
      currentTrack: null,
      isVisible: false,
      isExpanded: false
    });
  },
}));