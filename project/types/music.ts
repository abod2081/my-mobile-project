export interface Track {
  id: string;
  title: string;
  artist: string; // الشيخ
  album?: string; // الكتاب
  topic?: string; // الموضوع
  section?: string; // القسم
  duration: number;
  url: string;
  artwork?: string;
  localPath?: string;
  isDownloaded?: boolean;
  description?: string;
}

export interface Playlist {
  id: string;
  name: string;
  tracks: Track[];
  artwork?: string;
  createdAt: Date;
}

export interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  position: number;
  duration: number;
  queue: Track[];
  currentIndex: number;
  repeatMode: 'off' | 'track' | 'queue';
  shuffleMode: boolean;
  isLoading: boolean;
  volume: number;
  playbackRate: number;
}

export interface DownloadProgress {
  trackId: string;
  progress: number;
  isDownloading: boolean;
}

export interface MiniPlayerState {
  isVisible: boolean;
  isExpanded: boolean;
}