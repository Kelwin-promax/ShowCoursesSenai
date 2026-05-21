import React from 'react';
import { View, Text, StyleSheet, ScrollView, Linking, Alert } from 'react-native';
import { Modal, Portal, Button, Chip, Divider } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { AREA_CONFIG } from './CourseCard';
import { colors } from '../styles/theme';

function StarRating({ rating }) {
  return (
    <View style={styles.starsRow}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Ionicons
          key={i}
          name={i <= Math.round(rating) ? 'star' : 'star-outline'}
          size={18}
          color={colors.secondary}
        />
      ))}
      <Text style={styles.ratingValue}>{rating.toFixed(1)}</Text>
    </View>
  );
}

function InfoItem({ icon, label, value }) {
  return (
    <View style={styles.infoItem}>
      <Ionicons name={icon} size={20} color={colors.primary} />
      <View>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

export default function CourseModal({ course, visible, onDismiss }) {
  if (!course) return null;

  const cfg = AREA_CONFIG[course.area] ?? { label: course.area, color: colors.primary };

  const handleEnroll = () => {
    Alert.alert(
      'Confirmar Matrícula',
      `Deseja se matricular em:\n"${course.title}"?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Confirmar',
          onPress: () =>
            Alert.alert(
              'Matrícula Realizada!',
              'Você receberá um e-mail de confirmação em breve. Bem-vindo ao SENAI!'
            ),
        },
      ]
    );
  };

  const handleContact = () => {
    const subject = encodeURIComponent(`Dúvida sobre o curso: ${course.title}`);
    Linking.openURL(`mailto:contato@senai.br?subject=${subject}`);
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={styles.container}
      >
        {/* Header */}
        <View style={[styles.header, { borderBottomColor: cfg.color }]}>
          <Chip
            style={[styles.chip, { backgroundColor: cfg.color + '22' }]}
            textStyle={[styles.chipText, { color: cfg.color }]}
          >
            {cfg.label}
          </Chip>
          <Button onPress={onDismiss} compact icon="close" textColor={colors.textSecondary} />
        </View>

        <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
          <Text style={styles.title}>{course.title}</Text>
          <Text style={styles.subtitle}>{course.subtitle}</Text>
          <StarRating rating={course.rating} />

          <Divider style={styles.divider} />

          <View style={styles.infoGrid}>
            <InfoItem icon="bar-chart-outline"  label="Nível"     value={course.level} />
            <InfoItem icon="time-outline"       label="Duração"   value={course.duration} />
            <InfoItem icon="person-outline"     label="Professor" value={course.professor} />
            <InfoItem icon="school-outline"     label="Área"      value={cfg.label} />
          </View>

          <Divider style={styles.divider} />

          <View style={styles.btnGroup}>
            <Button
              mode="contained"
              onPress={handleEnroll}
              style={styles.btn}
              contentStyle={styles.btnContent}
              buttonColor={colors.primary}
              icon="checkmark-circle-outline"
            >
              Realizar Matrícula
            </Button>
            <Button
              mode="outlined"
              onPress={handleContact}
              style={styles.btn}
              contentStyle={styles.btnContent}
              textColor={colors.primary}
              icon="mail-outline"
            >
              Contato com a Escola
            </Button>
          </View>
        </ScrollView>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.surface,
    margin: 20,
    borderRadius: 16,
    maxHeight: '85%',
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 2,
  },
  chip: { height: 28 },
  chipText: { fontSize: 12, fontWeight: '700' },
  scroll: { padding: 20, paddingBottom: 28 },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: colors.text,
    marginBottom: 8,
    lineHeight: 26,
  },
  subtitle: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  starsRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  ratingValue: {
    fontSize: 15,
    fontWeight: '700',
    color: colors.secondary,
    marginLeft: 6,
  },
  divider: { marginVertical: 16 },
  infoGrid: { gap: 14 },
  infoItem: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  infoLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  infoValue: { fontSize: 14, color: colors.text, fontWeight: '500' },
  btnGroup: { gap: 10 },
  btn: { borderRadius: 8, borderColor: colors.primary },
  btnContent: { paddingVertical: 4 },
});
