import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { Ionicons } from '@expo/vector-icons';
import { audioDownloadService } from '../../services/audioDownloadService';
import { usePlayerStore } from '../../store/playerStore';
import { useTrackPlayer } from '../../hooks/useTrackPlayer';
import { Track } from '../../types/music';

const DownloadsScreen = () => {
  const [downloadedTracks, setDownloadedTracks] = useState<Track[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { setQueue, setCurrentIndex, setCurrentTrack } = usePlayerStore();
  const { addTracks, play } = useTrackPlayer();

  useEffect(() => {
    loadDownloadedTracks();
  }, []);

  const loadDownloadedTracks = async () => {
    try {
      setIsLoading(true);
      const downloadedIds = await audioDownloadService.getDownloadedTracks();
      
      // Mock data for downloaded tracks - في التطبيق الحقيقي ستجلب من قاعدة البيانات
      const mockDownloadedTracks: Track[] = [
        {
          id: '1',
          title: 'مجموع الفتاوى - الجزء الأول',
          artist: 'ابن تيمية',
          duration: 9930, // 2:45:30
          url: 'https://example.com/audio1.mp3',
          artwork: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
          isDownloaded: true,
        },
        {
          id: '2',
          title: 'شرح العقيدة الواسطية',
          artist: 'الشيخ محمد بن عثيمين',
          duration: 5415, // 1:30:15
          url: 'https://example.com/audio2.mp3',
          artwork: 'https://images.pexels.com/photos/1181248/pexels-photo-1181248.jpeg?auto=compress&cs=tinysrgb&w=300',
          isDownloaded: true,
        },
      ];

      setDownloadedTracks(mockDownloadedTracks);
    } catch (error) {
      console.error('Error loading downloaded tracks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const playTrack = async (track: Track, index: number) => {
    try {
      setQueue(downloadedTracks);
      setCurrentIndex(index);
      setCurrentTrack(track);
      await addTracks(downloadedTracks);
      await play();
    } catch (error) {
      console.error('Error playing track:', error);
    }
  };

  const deleteTrack = (trackId: string) => {
    Alert.alert(
      'حذف التنزيل',
      'هل أنت متأكد من حذف هذا الملف؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        {
          text: 'حذف',
          style: 'destructive',
          onPress: async () => {
            try {
              await audioDownloadService.deleteTrack(trackId);
              setDownloadedTracks(prev => prev.filter(track => track.id !== trackId));
            } catch (error) {
              Alert.alert('خطأ', 'حدث خطأ أثناء حذف الملف');
            }
          },
        },
      ]
    );
  };

  const clearAllDownloads = () => {
    Alert.alert(
      'حذف جميع التنزيلات',
      'هل أنت متأكد من حذف جميع الملفات المحملة؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        {
          text: 'حذف الكل',
          style: 'destructive',
          onPress: async () => {
            try {
              await audioDownloadService.clearAllDownloads();
              setDownloadedTracks([]);
            } catch (error) {
              Alert.alert('خطأ', 'حدث خطأ أثناء حذف الملفات');
            }
          },
        },
      ]
    );
  };

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    
    if (hours > 0) {
      return `${hours}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const formatFileSize = (bytes: number) => {
    const sizes = ['B', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 B';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  };

  const renderTrack = ({ item, index }: { item: Track; index: number }) => (
    <TouchableOpacity
      style={styles.trackItem}
      onPress={() => playTrack(item, index)}
    >
      <Image source={{ uri: item.artwork }} style={styles.trackArtwork} />
      <View style={styles.trackInfo}>
        <Text style={styles.trackTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.trackArtist} numberOfLines={1}>
          {item.artist}
        </Text>
        <View style={styles.trackMeta}>
          <Text style={styles.trackDuration}>
            {formatDuration(item.duration)}
          </Text>
          <View style={styles.downloadBadge}>
            <Ionicons name="download" size={12} color="#059669" />
            <Text style={styles.downloadText}>محمل</Text>
          </View>
        </View>
      </View>
      <View style={styles.actionButtons}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => playTrack(item, index)}
        >
          <Ionicons name="play" size={18} color="#059669" />
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionButton, styles.deleteButton]}
          onPress={() => deleteTrack(item.id)}
        >
          <Ionicons name="trash" size={18} color="#DC2626" />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyState}>
      <Ionicons name="download-outline" size={80} color="#64748B" />
      <Text style={styles.emptyTitle}>لا توجد تنزيلات</Text>
      <Text style={styles.emptySubtitle}>
        حمل المحاضرات والكتب الصوتية للاستماع إليها بدون إنترنت
      </Text>
      <TouchableOpacity style={styles.exploreButton}>
        <Text style={styles.exploreButtonText}>استكشف المكتبة</Text>
      </TouchableOpacity>
    </View>
  );

  const renderHeader = () => (
    <View style={styles.header}>
      <View style={styles.headerContent}>
        <Text style={styles.headerTitle}>التنزيلات</Text>
        <Text style={styles.headerSubtitle}>
          {downloadedTracks.length} {downloadedTracks.length === 1 ? 'ملف' : 'ملفات'} محملة
        </Text>
      </View>
      
      {downloadedTracks.length > 0 && (
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.playAllButton}
            onPress={() => playTrack(downloadedTracks[0], 0)}
          >
            <Ionicons name="play" size={20} color="#FFFFFF" />
            <Text style={styles.playAllText}>تشغيل الكل</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.clearAllButton}
            onPress={clearAllDownloads}
          >
            <Ionicons name="trash" size={20} color="#DC2626" />
            <Text style={styles.clearAllText}>حذف الكل</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>جاري تحميل الملفات...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {downloadedTracks.length === 0 ? (
        renderEmptyState()
      ) : (
        <FlashList
          data={downloadedTracks}
          renderItem={renderTrack}
          keyExtractor={(item) => item.id}
          estimatedItemSize={90}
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
  listContent: {
    paddingHorizontal: 20,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
    marginBottom: 10,
  },
  headerContent: {
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#94A3B8',
  },
  headerActions: {
    flexDirection: 'row',
    gap: 12,
  },
  playAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#059669',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  playAllText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  clearAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(220, 38, 38, 0.1)',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#DC2626',
  },
  clearAllText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 6,
  },
  emptyState: {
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
    marginBottom: 32,
  },
  exploreButton: {
    backgroundColor: '#059669',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 25,
  },
  exploreButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  trackItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  trackArtwork: {
    width: 60,
    height: 60,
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
    lineHeight: 22,
  },
  trackArtist: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 6,
  },
  trackMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  trackDuration: {
    fontSize: 12,
    color: '#64748B',
  },
  downloadBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(5, 150, 105, 0.1)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 4,
  },
  downloadText: {
    fontSize: 10,
    color: '#059669',
    fontWeight: '600',
  },
  actionButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButton: {
    backgroundColor: 'rgba(220, 38, 38, 0.1)',
  },
});

export default DownloadsScreen;