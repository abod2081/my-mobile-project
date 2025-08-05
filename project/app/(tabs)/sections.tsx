import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useQuery } from '@tanstack/react-query';
import { Section } from '../../types/sections';

const SectionsScreen = () => {
  const { data: sections = [], isLoading } = useQuery({
    queryKey: ['sections'],
    queryFn: async (): Promise<Section[]> => {
      try {
        const response = await fetch('https://www.ibntaymiya.in/8/projects_app/sections.json');
        if (!response.ok) {
          throw new Error('Failed to fetch sections');
        }
        return await response.json();
      } catch (error) {
        console.error('Error fetching sections:', error);
        // Fallback data
        return [
          {
            id: 'sharhat',
            name: 'الشروحات',
            description: 'شروحات العلماء لكتب ابن تيمية',
            icon: 'book',
            color: '#059669',
            route: '/sections/sharhat',
            itemCount: 45,
          },
          {
            id: 'audiobooks',
            name: 'الكتب الصوتية',
            description: 'مؤلفات ابن تيمية صوتياً',
            icon: 'headset',
            color: '#DC2626',
            route: '/sections/audiobooks',
            itemCount: 28,
          },
          {
            id: 'ajweba',
            name: 'الأجوبة',
            description: 'أجوبة ابن تيمية على الأسئلة',
            icon: 'chatbubbles',
            color: '#7C3AED',
            route: '/sections/ajweba',
            itemCount: 156,
          },
          {
            id: 'research',
            name: 'البحوث',
            description: 'بحوث ودراسات حول ابن تيمية',
            icon: 'document-text',
            color: '#EA580C',
            route: '/sections/research',
            itemCount: 23,
          },
          {
            id: 'aqwal-munsifin',
            name: 'أقوال المنصفين',
            description: 'شهادات العلماء في ابن تيمية',
            icon: 'people',
            color: '#0891B2',
            route: '/sections/aqwal-munsifin',
            itemCount: 67,
          },
          {
            id: 'tarjama',
            name: 'الترجمة',
            description: 'سيرة وترجمة ابن تيمية',
            icon: 'person',
            color: '#BE185D',
            route: '/sections/tarjama',
            itemCount: 12,
          },
        ];
      }
    },
  });

  const handleSectionPress = (section: Section) => {
    router.push(section.route as any);
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>جاري تحميل الأقسام...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>أقسام المكتبة</Text>
        <Text style={styles.headerSubtitle}>
          اختر القسم المناسب لتصفح المحتوى
        </Text>
      </View>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <View style={styles.sectionsGrid}>
          {sections.map((section, index) => (
            <TouchableOpacity
              key={section.id}
              style={[
                styles.sectionCard,
                { backgroundColor: section.color },
                index % 2 === 0 ? styles.leftCard : styles.rightCard,
              ]}
              onPress={() => handleSectionPress(section)}
            >
              <View style={styles.cardHeader}>
                <Ionicons 
                  name={section.icon as any} 
                  size={32} 
                  color="#FFFFFF" 
                />
                {section.itemCount && (
                  <View style={styles.countBadge}>
                    <Text style={styles.countText}>{section.itemCount}</Text>
                  </View>
                )}
              </View>
              
              <View style={styles.cardContent}>
                <Text style={styles.sectionName}>{section.name}</Text>
                <Text style={styles.sectionDescription}>
                  {section.description}
                </Text>
              </View>

              <View style={styles.cardFooter}>
                <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Additional Info */}
        <View style={styles.infoSection}>
          <Text style={styles.infoTitle}>عن المكتبة</Text>
          <Text style={styles.infoText}>
            مكتبة ابن تيمية الصوتية منصّة علمية متخصصة تُعنى بجمع وتنظيم التراث الصوتي 
            لشيخ الإسلام ابن تيمية رحمه الله، وتشمل شروحات العلماء لكتبه، وأجوبته على 
            الأسئلة، وشهادات المنصفين فيه، بالإضافة إلى سيرته وترجمته.
          </Text>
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
  header: {
    backgroundColor: '#059669',
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 16,
    color: '#A7F3D0',
  },
  scrollView: {
    flex: 1,
  },
  sectionsGrid: {
    padding: 20,
    gap: 16,
  },
  sectionCard: {
    borderRadius: 20,
    padding: 20,
    minHeight: 140,
    justifyContent: 'space-between',
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  leftCard: {
    marginRight: 8,
  },
  rightCard: {
    marginLeft: 8,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  countBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  countText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },
  sectionName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 8,
  },
  sectionDescription: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 20,
  },
  cardFooter: {
    alignItems: 'flex-end',
  },
  infoSection: {
    margin: 20,
    padding: 20,
    backgroundColor: '#1E293B',
    borderRadius: 16,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#F8FAFC',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 22,
    textAlign: 'right',
  },
});

export default SectionsScreen;