import React from 'react';
import { TouchableOpacity, View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/theme';

export const AREA_CONFIG = {
  'front-end':      { label: 'Front-End',        color: '#1976D2', icon: 'desktop-outline' },
  'back-end':       { label: 'Back-End',          color: '#388E3C', icon: 'server-outline' },
  'banco-de-dados': { label: 'Banco de Dados',    color: '#7B1FA2', icon: 'layers-outline' },
  'ui-ux':          { label: 'UI/UX',             color: '#E64A19', icon: 'color-palette-outline' },
  'scrum':          { label: 'Projetos / Scrum',  color: '#F57C00', icon: 'people-outline' },
  'devops':         { label: 'DevOps com Nuvem',  color: '#00796B', icon: 'cloud-outline' },
};

function StarRating({ rating }) {
  return (
    <View style={styles.starsRow}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Ionicons
          key={i}
          name={i <= Math.round(rating) ? 'star' : 'star-outline'}
          size={11}
          color={colors.secondary}
        />
      ))}
    </View>
  );
}

export default function CourseCard({ course, onPress }) {
  const cfg = AREA_CONFIG[course.area] ?? { label: course.area, color: colors.primary, icon: 'book-outline' };

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(course)} activeOpacity={0.82}>
      <View style={[styles.bar, { backgroundColor: cfg.color }]} />
      <View style={styles.body}>
        <View style={styles.areaRow}>
          <Ionicons name={cfg.icon} size={12} color={cfg.color} />
          <Text style={[styles.areaLabel, { color: cfg.color }]}>{cfg.label}</Text>
        </View>
        <Text style={styles.title} numberOfLines={2}>{course.title}</Text>
        <Text style={styles.subtitle} numberOfLines={2}>{course.subtitle}</Text>
        <View style={styles.meta}>
          <View style={styles.metaItem}>
            <Ionicons name="time-outline" size={12} color={colors.textSecondary} />
            <Text style={styles.metaText}>{course.duration}</Text>
          </View>
          <View style={styles.metaItem}>
            <Ionicons name="bar-chart-outline" size={12} color={colors.textSecondary} />
            <Text style={styles.metaText}>{course.level}</Text>
          </View>
        </View>
        <View style={styles.ratingRow}>
          <StarRating rating={course.rating} />
          <Text style={styles.ratingValue}>{course.rating.toFixed(1)}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  bar: { width: 6 },
  body: { flex: 1, padding: 14 },
  areaRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6, gap: 4 },
  areaLabel: { fontSize: 11, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 0.5 },
  title: { fontSize: 15, fontWeight: '700', color: colors.text, marginBottom: 4, lineHeight: 20 },
  subtitle: { fontSize: 13, color: colors.textSecondary, marginBottom: 10, lineHeight: 18 },
  meta: { flexDirection: 'row', gap: 12, marginBottom: 8 },
  metaItem: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  metaText: { fontSize: 12, color: colors.textSecondary },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  starsRow: { flexDirection: 'row', gap: 1 },
  ratingValue: { fontSize: 12, fontWeight: '700', color: colors.secondary },
});
