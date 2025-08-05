import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { audioDownloadService } from '../services/audioDownloadService';
import { useFavoritesStore } from '../store/favoritesStore';

const SettingsScreen = () => {
  const { favorites } = useFavoritesStore();
  const [autoDownload, setAutoDownload] = React.useState(false);
  const [highQuality, setHighQuality] = React.useState(true);
  const [backgroundPlay, setBackgroundPlay] = React.useState(true);

  React.useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const settings = await AsyncStorage.getItem('app_settings');
      if (settings) {
        const parsed = JSON.parse(settings);
        setAutoDownload(parsed.autoDownload || false);
        setHighQuality(parsed.highQuality || true);
        setBackgroundPlay(parsed.backgroundPlay || true);
      }
    } catch (error) {
      console.error('Error loading settings:', error);
    }
  };

  const saveSettings = async (newSettings: any) => {
    try {
      const currentSettings = {
        autoDownload,
        highQuality,
        backgroundPlay,
        ...newSettings,
      };
      await AsyncStorage.setItem('app_settings', JSON.stringify(currentSettings));
    } catch (error) {
      console.error('Error saving settings:', error);
    }
  };

  const handleAutoDownloadChange = (value: boolean) => {
    setAutoDownload(value);
    saveSettings({ autoDownload: value });
  };

  const handleHighQualityChange = (value: boolean) => {
    setHighQuality(value);
    saveSettings({ highQuality: value });
  };

  const handleBackgroundPlayChange = (value: boolean) => {
    setBackgroundPlay(value);
    saveSettings({ backgroundPlay: value });
  };

  const clearCache = () => {
    Alert.alert(
      'مسح التخزين المؤقت',
      'هل أنت متأكد من أنك تريد مسح جميع الملفات المحملة؟',
      [
        { text: 'إلغاء', style: 'cancel' },
        {
          text: 'مسح',
          style: 'destructive',
          onPress: async () => {
            try {
              await audioDownloadService.clearAllDownloads();
              Alert.alert('تم', 'تم مسح التخزين المؤقت بنجاح');
            } catch (error) {
              Alert.alert('خطأ', 'حدث خطأ أثناء مسح التخزين المؤقت');
            }
          },
        },
      ]
    );
  };

  const exportFavorites = async () => {
    try {
      const favoritesData = JSON.stringify(favorites, null, 2);
      // في التطبيق الحقيقي، يمكنك استخدام مكتبة مشاركة الملفات
      Alert.alert('تصدير المفضلة', 'تم تحضير بيانات المفضلة للتصدير');
    } catch (error) {
      Alert.alert('خطأ', 'حدث خطأ أثناء تصدير المفضلة');
    }
  };

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    rightComponent 
  }: {
    icon: string;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    rightComponent?: React.ReactNode;
  }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingLeft}>
        <View style={styles.iconContainer}>
          <Ionicons name={icon as any} size={20} color="#3B82F6" />
        </View>
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      {rightComponent || (
        <Ionicons name="chevron-forward" size={20} color="#64748B" />
      )}
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      {/* Audio Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>إعدادات الصوت</Text>
        
        <SettingItem
          icon="download-outline"
          title="التحميل التلقائي"
          subtitle="تحميل الأغاني تلقائياً عند إضافتها للمفضلة"
          rightComponent={
            <Switch
              value={autoDownload}
              onValueChange={handleAutoDownloadChange}
              trackColor={{ false: '#334155', true: '#3B82F6' }}
              thumbColor="#F8FAFC"
            />
          }
        />

        <SettingItem
          icon="musical-notes"
          title="جودة عالية"
          subtitle="تشغيل الموسيقى بأعلى جودة متاحة"
          rightComponent={
            <Switch
              value={highQuality}
              onValueChange={handleHighQualityChange}
              trackColor={{ false: '#334155', true: '#3B82F6' }}
              thumbColor="#F8FAFC"
            />
          }
        />

        <SettingItem
          icon="play-circle"
          title="التشغيل في الخلفية"
          subtitle="استمرار التشغيل عند إغلاق التطبيق"
          rightComponent={
            <Switch
              value={backgroundPlay}
              onValueChange={handleBackgroundPlayChange}
              trackColor={{ false: '#334155', true: '#3B82F6' }}
              thumbColor="#F8FAFC"
            />
          }
        />
      </View>

      {/* Storage Settings */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>إدارة التخزين</Text>
        
        <SettingItem
          icon="trash-outline"
          title="مسح التخزين المؤقت"
          subtitle="حذف جميع الملفات المحملة"
          onPress={clearCache}
        />

        <SettingItem
          icon="folder-outline"
          title="الملفات المحملة"
          subtitle="إدارة الأغاني المحملة على الجهاز"
        />
      </View>

      {/* Data Management */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>إدارة البيانات</Text>
        
        <SettingItem
          icon="share-outline"
          title="تصدير المفضلة"
          subtitle="حفظ قائمة الأغاني المفضلة"
          onPress={exportFavorites}
        />

        <SettingItem
          icon="cloud-upload-outline"
          title="نسخ احتياطي"
          subtitle="حفظ البيانات في السحابة"
        />
      </View>

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>حول التطبيق</Text>
        
        <SettingItem
          icon="information-circle-outline"
          title="معلومات التطبيق"
          subtitle="الإصدار 1.0.0"
        />

        <SettingItem
          icon="help-circle-outline"
          title="المساعدة والدعم"
          subtitle="الحصول على المساعدة"
        />

        <SettingItem
          icon="star-outline"
          title="تقييم التطبيق"
          subtitle="شاركنا رأيك في التطبيق"
        />
      </View>

      {/* Statistics */}
      <View style={styles.statsContainer}>
        <Text style={styles.statsTitle}>الإحصائيات</Text>
        <View style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>{favorites.length}</Text>
            <Text style={styles.statLabel}>أغاني مفضلة</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>ساعات استماع</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>أغاني محملة</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 16,
    paddingHorizontal: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#94A3B8',
  },
  statsContainer: {
    margin: 20,
    padding: 20,
    backgroundColor: '#1E293B',
    borderRadius: 16,
  },
  statsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 16,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#3B82F6',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
  },
});

export default SettingsScreen;