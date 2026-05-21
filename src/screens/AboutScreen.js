import React from 'react';
import { View, Text, ScrollView, StyleSheet, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../styles/theme';

const STATS = [
  { icon: 'people',   value: '50.000+', label: 'Alunos formados' },
  { icon: 'book',     value: '200+',    label: 'Cursos disponíveis' },
  { icon: 'calendar', value: '1954',    label: 'Fundada em' },
  { icon: 'trophy',   value: '#1',      label: 'Ensino técnico SP' },
];

const VALUES = [
  { icon: 'star-outline',   title: 'Excelência', text: 'Compromisso com a qualidade em tudo que fazemos.' },
  { icon: 'people-outline', title: 'Inclusão',   text: 'Oportunidades de aprendizado para todos os perfis.' },
  { icon: 'bulb-outline',   title: 'Inovação',   text: 'Acompanhamos e antecipamos as tendências do mercado.' },
  { icon: 'ribbon-outline', title: 'Ética',      text: 'Transparência e integridade em todas as relações.' },
];

export default function AboutScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>A Escola</Text>
        <Text style={styles.headerSubtitle}>Conheça o SENAI Suíço-Brasileiro</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Identidade */}
        <View style={styles.card}>
          <View style={styles.logoCircle}>
            <Text style={styles.logoText}>SENAI</Text>
          </View>
          <Text style={styles.cardTitle}>Quem Somos</Text>
          <Text style={styles.body}>
            O SENAI Suíço-Brasileiro é uma das mais tradicionais e respeitadas instituições
            de ensino técnico e tecnológico do Brasil. Com mais de 70 anos de história,
            formamos profissionais qualificados para os mais diversos setores da indústria
            e da tecnologia.
          </Text>
          <Text style={styles.body}>
            Nossa missão é oferecer educação profissional de excelência, contribuindo para
            o desenvolvimento sustentável do país e a inclusão socioeconômica dos nossos alunos.
          </Text>
        </View>

        {/* Estatísticas */}
        <View style={styles.statsRow}>
          {STATS.map((s, i) => (
            <View key={i} style={styles.statCard}>
              <Ionicons name={s.icon} size={22} color={colors.secondary} />
              <Text style={styles.statValue}>{s.value}</Text>
              <Text style={styles.statLabel}>{s.label}</Text>
            </View>
          ))}
        </View>

        {/* Missão */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Nossa Missão</Text>
          <Text style={styles.body}>
            Promover a educação profissional e tecnológica, em benefício da pessoa, das empresas
            e da sociedade, contribuindo para o desenvolvimento sustentável do país.
          </Text>
        </View>

        {/* Valores */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Nossos Valores</Text>
          {VALUES.map((v, i) => (
            <View key={i} style={styles.valueRow}>
              <View style={styles.valueIcon}>
                <Ionicons name={v.icon} size={18} color={colors.primary} />
              </View>
              <View style={styles.valueText}>
                <Text style={styles.valueTitle}>{v.title}</Text>
                <Text style={styles.valueBody}>{v.text}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* Localização */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Localização</Text>
          <View style={styles.addressRow}>
            <Ionicons name="location" size={22} color={colors.secondary} />
            <View>
              <Text style={styles.addressLine}>Rua Monsenhor Andrade, 298</Text>
              <Text style={styles.addressLine}>Brás – São Paulo, SP</Text>
              <Text style={styles.addressLine}>CEP: 03008-000</Text>
            </View>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 16,
  },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#FFF' },
  headerSubtitle: { fontSize: 12, color: colors.secondary, fontWeight: '600', marginTop: 2 },
  scroll: { paddingBottom: 32 },
  card: {
    backgroundColor: colors.surface,
    margin: 16,
    marginBottom: 0,
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    alignItems: 'stretch',
  },
  logoCircle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 18,
  },
  logoText: { color: '#FFF', fontSize: 17, fontWeight: '900', letterSpacing: 1 },
  cardTitle: { fontSize: 16, fontWeight: '800', color: colors.text, marginBottom: 10 },
  body: { fontSize: 14, color: colors.textSecondary, lineHeight: 22, marginBottom: 8 },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    margin: 16,
    marginBottom: 0,
    gap: 10,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  statValue: { fontSize: 20, fontWeight: '900', color: colors.primary, marginTop: 6 },
  statLabel: { fontSize: 12, color: colors.textSecondary, textAlign: 'center', marginTop: 4 },
  valueRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12, marginBottom: 12 },
  valueIcon: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: colors.primary + '18',
    justifyContent: 'center',
    alignItems: 'center',
  },
  valueText: { flex: 1 },
  valueTitle: { fontSize: 14, fontWeight: '700', color: colors.text, marginBottom: 2 },
  valueBody: { fontSize: 13, color: colors.textSecondary, lineHeight: 18 },
  addressRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  addressLine: { fontSize: 14, color: colors.text, lineHeight: 22 },
});
