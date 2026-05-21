import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { initDatabase, getCoursesByArea, searchCourses } from '../services/database';
import CourseCard from '../components/CourseCard';
import CourseModal from '../components/CourseModal';
import AreaFilter from '../components/AreaFilter';
import { colors } from '../styles/theme';

export default function HomeScreen() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedArea, setSelectedArea] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    bootstrapDatabase();
  }, []);

  const bootstrapDatabase = async () => {
    try {
      await initDatabase();
      await fetchCourses('all', '');
    } catch (err) {
      setError('Erro ao carregar os cursos. Verifique sua instalação e tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const fetchCourses = async (area, query) => {
    try {
      const data = query.trim()
        ? await searchCourses(query)
        : await getCoursesByArea(area);
      setCourses(data);
    } catch {
      setError('Erro ao filtrar os cursos.');
    }
  };

  const handleAreaSelect = async (area) => {
    setSelectedArea(area);
    setSearchQuery('');
    await fetchCourses(area, '');
  };

  const handleSearch = async (text) => {
    setSearchQuery(text);
    await fetchCourses(selectedArea, text);
  };

  const openModal = (course) => {
    setSelectedCourse(course);
    setModalVisible(true);
  };

  const closeModal = () => {
    setModalVisible(false);
    setSelectedCourse(null);
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Carregando cursos...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Ionicons name="alert-circle-outline" size={48} color={colors.error} />
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar backgroundColor={colors.primary} barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>SENAI Cursos</Text>
        <Text style={styles.headerSubtitle}>Suíço-Brasileiro • São Paulo</Text>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search-outline" size={18} color={colors.textSecondary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar por título, descrição ou professor..."
          placeholderTextColor={colors.textSecondary}
          value={searchQuery}
          onChangeText={handleSearch}
          returnKeyType="search"
        />
        {searchQuery.length > 0 && (
          <Ionicons
            name="close-circle"
            size={18}
            color={colors.textSecondary}
            onPress={() => handleSearch('')}
          />
        )}
      </View>

      <AreaFilter selected={selectedArea} onSelect={handleAreaSelect} />

      <Text style={styles.count}>
        {courses.length} {courses.length === 1 ? 'curso encontrado' : 'cursos encontrados'}
      </Text>

      <FlatList
        data={courses}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <CourseCard course={item} onPress={openModal} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Ionicons name="book-outline" size={48} color={colors.border} />
            <Text style={styles.emptyText}>Nenhum curso encontrado</Text>
          </View>
        }
      />

      <CourseModal course={selectedCourse} visible={modalVisible} onDismiss={closeModal} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background,
    gap: 12,
  },
  loadingText: { fontSize: 14, color: colors.textSecondary, marginTop: 8 },
  errorText: { fontSize: 14, color: colors.error, textAlign: 'center', paddingHorizontal: 24, marginTop: 8 },
  header: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 16,
  },
  headerTitle: { fontSize: 22, fontWeight: '800', color: '#FFF', letterSpacing: 0.5 },
  headerSubtitle: { fontSize: 12, color: colors.secondary, fontWeight: '600', marginTop: 2 },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  searchInput: { flex: 1, fontSize: 14, color: colors.text, paddingVertical: 0 },
  count: {
    fontSize: 12,
    color: colors.textSecondary,
    fontWeight: '500',
    marginHorizontal: 20,
    marginBottom: 4,
  },
  list: { paddingVertical: 8, paddingBottom: 24 },
  empty: { alignItems: 'center', paddingVertical: 48, gap: 12 },
  emptyText: { fontSize: 14, color: colors.textSecondary },
});
