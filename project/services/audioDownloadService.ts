import * as FileSystem from 'expo-file-system';
import { Track } from '../types/music';

class AudioDownloadService {
  private downloadDirectory = `${FileSystem.documentDirectory}audio/`;

  async ensureDirectoryExists() {
    const dirInfo = await FileSystem.getInfoAsync(this.downloadDirectory);
    if (!dirInfo.exists) {
      await FileSystem.makeDirectoryAsync(this.downloadDirectory, { intermediates: true });
    }
  }

  async downloadTrack(
    track: Track, 
    onProgress?: (progress: number) => void
  ): Promise<string | null> {
    try {
      await this.ensureDirectoryExists();
      
      const fileName = `${track.id}.mp3`;
      const localPath = `${this.downloadDirectory}${fileName}`;
      
      // Check if file already exists
      const fileInfo = await FileSystem.getInfoAsync(localPath);
      if (fileInfo.exists) {
        return localPath;
      }

      // Download the file
      const downloadResumable = FileSystem.createDownloadResumable(
        track.url,
        localPath,
        {},
        (downloadProgress) => {
          const progress = downloadProgress.totalBytesWritten / downloadProgress.totalBytesExpectedToWrite;
          onProgress?.(progress);
        }
      );

      const result = await downloadResumable.downloadAsync();
      return result?.uri || null;
    } catch (error) {
      console.error('Error downloading track:', error);
      return null;
    }
  }

  async deleteTrack(trackId: string): Promise<boolean> {
    try {
      const fileName = `${trackId}.mp3`;
      const localPath = `${this.downloadDirectory}${fileName}`;
      
      const fileInfo = await FileSystem.getInfoAsync(localPath);
      if (fileInfo.exists) {
        await FileSystem.deleteAsync(localPath);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error deleting track:', error);
      return false;
    }
  }

  async isTrackDownloaded(trackId: string): Promise<boolean> {
    try {
      const fileName = `${trackId}.mp3`;
      const localPath = `${this.downloadDirectory}${fileName}`;
      
      const fileInfo = await FileSystem.getInfoAsync(localPath);
      return fileInfo.exists;
    } catch (error) {
      console.error('Error checking if track is downloaded:', error);
      return false;
    }
  }

  async getLocalPath(trackId: string): Promise<string | null> {
    try {
      const fileName = `${trackId}.mp3`;
      const localPath = `${this.downloadDirectory}${fileName}`;
      
      const fileInfo = await FileSystem.getInfoAsync(localPath);
      return fileInfo.exists ? localPath : null;
    } catch (error) {
      console.error('Error getting local path:', error);
      return null;
    }
  }

  async getDownloadedTracks(): Promise<string[]> {
    try {
      await this.ensureDirectoryExists();
      const files = await FileSystem.readDirectoryAsync(this.downloadDirectory);
      return files.map(file => file.replace('.mp3', ''));
    } catch (error) {
      console.error('Error getting downloaded tracks:', error);
      return [];
    }
  }

  async clearAllDownloads(): Promise<void> {
    try {
      const dirInfo = await FileSystem.getInfoAsync(this.downloadDirectory);
      if (dirInfo.exists) {
        await FileSystem.deleteAsync(this.downloadDirectory);
      }
    } catch (error) {
      console.error('Error clearing downloads:', error);
    }
  }
}

export const audioDownloadService = new AudioDownloadService();