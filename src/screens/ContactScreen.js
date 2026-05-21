import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  Alert,
  ActivityIndicator,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TextInput } from 'react-native-paper';
import { Ionicons } from '@expo/vector-icons';
import { submitContactForm } from '../services/api';
import { colors } from '../styles/theme';

const CHANNELS = [
  { icon: 'mail',         color: '#1976D2', label: 'E-mail',    value: 'contato@senai.br',     action: () => Linking.openURL('mailto:contato@senai.br') },
  { icon: 'call',         color: '#388E3C', label: 'Telefone',  value: '(11) 3325-0000',        action: () => Linking.openURL('tel:+551133250000') },
  { icon: 'logo-whatsapp',color: '#25D366', label: 'WhatsApp',  value: '(11) 93325-0000',       action: () => Linking.openURL('https://wa.me/5511933250000') },
];

const HOURS = [
  { day: 'Segunda a Sexta', time: '08h00 – 18h00' },
  { day: 'Sábado',          time: '08h00 – 12h00' },
  { day: 'Domingo e Feriados', time: 'Fechado' },
];

export default function ContactScreen() {
  const [name, setName]       = useState('');
  const [email, setEmail]     = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sending, setSending] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      Alert.alert('Campos obrigatórios', 'Preencha nome, e-mail e mensagem.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      Alert.alert('E-mail inválido', 'Insira um endereço de e-mail válido.');
      return;
    }
    setSending(true);
    try {
      await submitContactForm({ name, email, subject, message });
      Alert.alert('Mensagem enviada!', 'Nossa equipe entrará em contato em breve. Obrigado!');
      setName(''); setEmail(''); setSubject(''); setMessage('');
    } catch {
      Alert.alert('Erro', 'Não foi possível enviar sua mensagem. Tente novamente.');
    } finally {
      setSending(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Contato</Text>
        <Text style={styles.headerSubtitle}>Fale conosco</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

        {/* Canais */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Canais de Atendimento</Text>
          {CHANNELS.map((ch, i) => (
            <TouchableOpacity key={i} style={styles.channel} onPress={ch.action} activeOpacity={0.7}>
              <View style={[styles.channelIcon, { backgroundColor: ch.color + '22' }]}>
                <Ionicons name={ch.icon} size={20} color={ch.color} />
              </View>
              <View>
                <Text style={styles.channelLabel}>{ch.label}</Text>
                <Text style={styles.channelValue}>{ch.value}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Formulário */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Envie uma Mensagem</Text>

          <TextInput
            label="Nome completo *"
            value={name}
            onChangeText={setName}
            mode="outlined"
            style={styles.input}
            outlineColor={colors.border}
            activeOutlineColor={colors.primary}
          />
          <TextInput
            label="E-mail *"
            value={email}
            onChangeText={setEmail}
            mode="outlined"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            outlineColor={colors.border}
            activeOutlineColor={colors.primary}
          />
          <TextInput
            label="Assunto"
            value={subject}
            onChangeText={setSubject}
            mode="outlined"
            style={styles.input}
            outlineColor={colors.border}
            activeOutlineColor={colors.primary}
          />
          <TextInput
            label="Mensagem *"
            value={message}
            onChangeText={setMessage}
            mode="outlined"
            multiline
            numberOfLines={5}
            style={[styles.input, styles.textArea]}
            outlineColor={colors.border}
            activeOutlineColor={colors.primary}
          />

          <TouchableOpacity
            style={[styles.submitBtn, sending && { opacity: 0.65 }]}
            onPress={handleSubmit}
            disabled={sending}
            activeOpacity={0.85}
          >
            {sending ? (
              <ActivityIndicator size="small" color="#FFF" />
            ) : (
              <>
                <Ionicons name="send" size={17} color="#FFF" />
                <Text style={styles.submitText}>Enviar Mensagem</Text>
              </>
            )}
          </TouchableOpacity>
        </View>

        {/* Horários */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Horário de Atendimento</Text>
          {HOURS.map((h, i) => (
            <View
              key={i}
              style={[styles.hourRow, i < HOURS.length - 1 && styles.hourBorder]}
            >
              <Text style={styles.hourDay}>{h.day}</Text>
              <Text style={styles.hourTime}>{h.time}</Text>
            </View>
          ))}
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
  },
  cardTitle: { fontSize: 16, fontWeight: '800', color: colors.text, marginBottom: 14 },
  channel: { flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 14 },
  channelIcon: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  channelLabel: { fontSize: 11, color: colors.textSecondary, fontWeight: '600', textTransform: 'uppercase', letterSpacing: 0.5 },
  channelValue: { fontSize: 14, color: colors.text, fontWeight: '500', marginTop: 1 },
  input: { marginBottom: 10, backgroundColor: colors.surface },
  textArea: { minHeight: 110 },
  submitBtn: {
    backgroundColor: colors.primary,
    borderRadius: 8,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
  },
  submitText: { color: '#FFF', fontSize: 15, fontWeight: '700' },
  hourRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9 },
  hourBorder: { borderBottomWidth: 1, borderBottomColor: colors.border },
  hourDay: { fontSize: 14, color: colors.text },
  hourTime: { fontSize: 14, color: colors.textSecondary, fontWeight: '500' },
});
