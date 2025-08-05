import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Dimensions,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  // Mock data for featured content
  const featuredSections = [
    {
      id: 'sharhat',
      title: 'الشروحات',
      description: 'شروحات العلماء لكتب ابن تيمية',
      icon: 'book',
      color: '#059669',
      route: '/sections/sharhat',
    },
    {
      id: 'audiobooks',
      title: 'الكتب الصوتية',
      description: 'مؤلفات ابن تيمية صوتياً',
      icon: 'headset',
      color: '#DC2626',
      route: '/sections/audiobooks',
    },
    {
      id: 'ajweba',
      title: 'الأجوبة',
      description: 'أجوبة ابن تيمية على الأسئلة',
      icon: 'chatbubbles',
      color: '#7C3AED',
      route: '/sections/ajweba',
    },
  ];

  const recentlyPlayed = [
    {
      id: '1',
      title: 'مجموع الفتاوى - الجزء الأول',
      author: 'ابن تيمية',
      duration: '2:45:30',
      artwork: 'https://images.pexels.com/photos/1029141/pexels-photo-1029141.jpeg?auto=compress&cs=tinysrgb&w=300',
    },
    {
      id: '2',
      title: 'شرح العقيدة الواسطية',
      author: 'الشيخ محمد بن عثيمين',
      duration: '1:30:15',
      artwork: 'https://images.pexels.com/photos/1181248/pexels-photo-1181248.jpeg?auto=compress&cs=tinysrgb&w=300',
    },
  ];

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerContent}>
            <View>
              <Text style={styles.welcomeText}>مرحباً بك في</Text>
              <Text style={styles.appTitle}>مكتبة ابن تيمية الصوتية</Text>
              <Text style={styles.subtitle}>منصّة علمية صوتية تُعنى بتراث ابن تيمية</Text>
            </View>
            <TouchableOpacity 
              style={styles.settingsButton}
              onPress={() => router.push('/settings')}
            >
              <Ionicons name="settings-outline" size={24} color="#F8FAFC" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>500+</Text>
            <Text style={styles.statLabel}>محاضرة</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>50+</Text>
            <Text style={styles.statLabel}>كتاب صوتي</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statNumber}>100+</Text>
            <Text style={styles.statLabel}>شرح</Text>
          </View>
        </View>

        {/* Featured Sections */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>الأقسام المميزة</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {featuredSections.map((section) => (
              <TouchableOpacity
                key={section.id}
                style={[styles.featuredCard, { backgroundColor: section.color }]}
                onPress={() => router.push(section.route as any)}
              >
                <Ionicons name={section.icon as any} size={32} color="#FFFFFF" />
                <Text style={styles.featuredTitle}>{section.title}</Text>
                <Text style={styles.featuredDescription}>{section.description}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Recently Played */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>المسموع مؤخراً</Text>
            <TouchableOpacity>
              <Text style={styles.seeAllText}>عرض الكل</Text>
            </TouchableOpacity>
          </View>
          
          {recentlyPlayed.map((item) => (
            <TouchableOpacity key={item.id} style={styles.recentItem}>
              <Image source={{ uri: item.artwork }} style={styles.recentArtwork} />
              <View style={styles.recentInfo}>
                <Text style={styles.recentTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.recentAuthor} numberOfLines={1}>
                  {item.author}
                </Text>
                <Text style={styles.recentDuration}>{item.duration}</Text>
              </View>
              <TouchableOpacity style={styles.playButton}>
                <Ionicons name="play" size={20} color="#059669" />
              </TouchableOpacity>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>إجراءات سريعة</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.quickAction}
              onPress={() => router.push('/(tabs)/search')}
            >
              <Ionicons name="search" size={24} color="#059669" />
              <Text style={styles.quickActionText}>البحث</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickAction}
              onPress={() => router.push('/(tabs)/favorites')}
            >
              <Ionicons name="heart" size={24} color="#DC2626" />
              <Text style={styles.quickActionText}>المفضلة</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={styles.quickAction}
              onPress={() => router.push('/(tabs)/downloads')}
            >
              <Ionicons name="download" size={24} color="#7C3AED" />
              <Text style={styles.quickActionText}>التنزيلات</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  header: {
    backgroundColor: '#059669',
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  welcomeText: {
    fontSize: 16,
    color: '#D1FAE5',
    marginBottom: 4,
  },
  appTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#A7F3D0',
    lineHeight: 20,
    maxWidth: width * 0.7,
  },
  settingsButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#1E293B',
    marginHorizontal: 20,
    marginTop: -15,
    borderRadius: 16,
    paddingVertical: 20,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#10B981',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: '#94A3B8',
  },
  section: {
    marginTop: 32,
    paddingHorizontal: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 16,
  },
  seeAllText: {
    fontSize: 14,
    color: '#10B981',
    fontWeight: '600',
  },
  featuredCard: {
    width: 160,
    height: 120,
    borderRadius: 16,
    padding: 16,
    marginRight: 16,
    justifyContent: 'space-between',
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
  featuredDescription: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
    lineHeight: 16,
  },
  recentItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#1E293B',
  },
  recentArtwork: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  recentInfo: {
    flex: 1,
  },
  recentTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F8FAFC',
    marginBottom: 4,
  },
  recentAuthor: {
    fontSize: 14,
    color: '#94A3B8',
    marginBottom: 4,
  },
  recentDuration: {
    fontSize: 12,
    color: '#64748B',
  },
  playButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#1E293B',
    justifyContent: 'center',
    alignItems: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickAction: {
    alignItems: 'center',
    backgroundColor: '#1E293B',
    paddingVertical: 20,
    paddingHorizontal: 24,
    borderRadius: 16,
    minWidth: 80,
  },
  quickActionText: {
    fontSize: 12,
    color: '#F8FAFC',
    marginTop: 8,
    fontWeight: '600',
  },
});

export default HomeScreen;