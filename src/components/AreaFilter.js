import React from 'react';
import { ScrollView, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { colors } from '../styles/theme';

const AREAS = [
  { key: 'all',           label: 'Todos' },
  { key: 'front-end',     label: 'Front-End' },
  { key: 'back-end',      label: 'Back-End' },
  { key: 'banco-de-dados',label: 'Banco de Dados' },
  { key: 'ui-ux',         label: 'UI/UX' },
  { key: 'scrum',         label: 'Scrum' },
  { key: 'devops',        label: 'DevOps' },
];

export default function AreaFilter({ selected, onSelect }) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
      style={styles.scroll}
    >
      {AREAS.map((area) => {
        const active = selected === area.key;
        return (
          <TouchableOpacity
            key={area.key}
            style={[styles.chip, active && styles.chipActive]}
            onPress={() => onSelect(area.key)}
            activeOpacity={0.7}
          >
            <Text style={[styles.label, active && styles.labelActive]}>{area.label}</Text>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 0 },
  container: { paddingHorizontal: 16, paddingVertical: 10, gap: 8 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  label: { fontSize: 13, fontWeight: '600', color: colors.textSecondary },
  labelActive: { color: '#FFFFFF' },
});
