import { router } from 'expo-router';
import { usePetsViewModel } from '../viewmodels/usePetsViewModel';
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getPets, type Pet } from '../api';

export default function PetsApiScreen() {
  const { pets, loading, error, refreshPets } = usePetsViewModel();
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Text style={styles.backButtonText}>← Назад</Text>
        </Pressable>

        <Text style={styles.title}>Питомцы из MySQL</Text>
        <Text style={styles.subtitle}>
  Данные загружены с сервера CatZhanulka
</Text>

<Pressable
  onPress={refreshPets}
  style={[styles.backButton, { marginTop: 12, marginBottom: 8 }]}
>
  <Text style={styles.backButtonText}>Обновить список</Text>
</Pressable>

{loading && <ActivityIndicator size="large" color="#9270D5" />}

{!!error && <Text style={styles.error}>{error}</Text>}

{!loading && !error && pets.map((pet) => (
          <View key={pet.id} style={styles.card}>
            <Text style={styles.name}>{pet.name}</Text>
            <Text style={styles.text}>Порода: {pet.breed}</Text>
            <Text style={styles.text}>
              Вес: {pet.weight ?? 'Не указан'} кг
            </Text>
            <Text style={styles.id}>ID в базе данных: {pet.id}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBF8FF',
  },
  content: {
    padding: 20,
    gap: 14,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#392E4D',
  },
  subtitle: {
    fontSize: 14,
    color: '#898097',
    marginBottom: 8,
  },
  card: {
    padding: 16,
    borderRadius: 18,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EAE0FF',
    gap: 6,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#392E4D',
  },
  text: {
    fontSize: 15,
    color: '#625675',
  },
  id: {
    fontSize: 12,
    color: '#898097',
    marginTop: 4,
  },
  error: {
    color: '#B42318',
    fontSize: 15,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 12,
    backgroundColor: '#EAE0FF',
    marginBottom: 4,
  },
  backButtonText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#392E4D',
  },
});
