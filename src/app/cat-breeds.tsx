import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Image,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { router } from 'expo-router';

const API = 'https://api.thecatapi.com/v1/breeds';
const API_KEY = 'DEMO-API-KEY';
const PAGE_SIZE = 12;

type CatBreed = {
  id: string;
  name: string;
  origin?: string;
  temperament?: string;
  life_span?: string;
  description?: string;
  image?: {
    url: string;
  };
};

export default function CatBreedsScreen() {
  const [breeds, setBreeds] = useState<CatBreed[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  async function loadBreeds() {
    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${API}?limit=1000`, {
        headers: {
          'x-api-key': API_KEY,
        },
      });

      if (!response.ok) {
        throw new Error('Не удалось получить список пород');
      }

      const data: CatBreed[] = await response.json();
      setBreeds(data);
    } catch {
      setError(
        'Не удалось загрузить породы кошек. Проверь интернет и API-ключ.',
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadBreeds();
  }, []);

  const start = (page - 1) * PAGE_SIZE;
  const pageBreeds = breeds.slice(start, start + PAGE_SIZE);
  const totalPages = Math.ceil(breeds.length / PAGE_SIZE);


  function openBreed(breed: CatBreed) {
    router.push({
      pathname: '/cat-breed-details' as any,
      params: {
        breedId: breed.id,
      },
    });
  }

  return (
    <SafeAreaView style={styles.container}>
  <TouchableOpacity
    style={styles.backButton}
    onPress={() => router.replace('/(tabs)/explore')}
  >
    <Text style={styles.backButtonText}>‹  Назад</Text>
  </TouchableOpacity>

  <Text style={styles.title}>Породы кошек</Text>

      <Text style={styles.subtitle}>
        Найди своего идеального пушистого друга
      </Text>

      {loading ? (
        <ActivityIndicator
          size="large"
          color="#9270D5"
          style={styles.loader}
        />
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>

          <TouchableOpacity
            style={styles.button}
            onPress={loadBreeds}
          >
            <Text style={styles.buttonText}>Повторить</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <FlatList
            data={pageBreeds}
            keyExtractor={(item) => item.id}
            numColumns={2}
            contentContainerStyle={styles.list}
            columnWrapperStyle={styles.row}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.card}
                onPress={() => openBreed(item)}
                activeOpacity={0.8}
              >
                {item.image?.url ? (
                  <Image
                    source={{ uri: item.image.url }}
                    style={styles.image}
                    resizeMode="cover"
                  />
                ) : (
                  <View style={[styles.image, styles.noImage]}>
                    <Text style={styles.noImageText}>🐱</Text>
                    <Text style={styles.noImageText}>Нет фото</Text>
                  </View>
                )}

                <Text style={styles.breedName}>
                  {item.name}
                </Text>

                <Text style={styles.origin}>
                  {item.origin || 'Происхождение неизвестно'}
                </Text>

                <Text style={styles.cardHint}>
                  Подробнее →
                </Text>
              </TouchableOpacity>
            )}
          />

          <View style={styles.pagination}>
            <TouchableOpacity
              style={[
                styles.pageButton,
                page === 1 && styles.disabled,
              ]}
              disabled={page === 1}
              onPress={() => setPage((current) => current - 1)}
            >
              <Text style={styles.buttonText}>Назад</Text>
            </TouchableOpacity>

            <Text style={styles.pageText}>
              {page} / {totalPages || 1}
            </Text>

            <TouchableOpacity
              style={[
                styles.pageButton,
                page >= totalPages && styles.disabled,
              ]}
              disabled={page >= totalPages}
              onPress={() => setPage((current) => current + 1)}
            >
              <Text style={styles.buttonText}>Вперёд</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FBF8FF',
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginBottom: 12,
    backgroundColor: '#EAE0FF',
    borderRadius: 12,
  },
  backButtonText: {
    color: '#392E4D',
    fontSize: 15,
    fontWeight: '700',
  },
  title: {
    fontSize: 27,
    fontWeight: '800',
    color: '#392E4D',
  },
  subtitle: {
    fontSize: 14,
    color: '#898097',
    marginTop: 5,
    marginBottom: 16,
  },
  loader: {
    marginTop: 50,
  },
  list: {
    paddingBottom: 12,
  },
  row: {
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 17,
    overflow: 'hidden',
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F0EAF8',
    elevation: 2,
  },
  image: {
    width: '100%',
    height: 135,
    backgroundColor: '#EEE5FF',
  },
  noImage: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  noImageText: {
    color: '#77698E',
    marginTop: 4,
  },
  breedName: {
    fontSize: 15,
    fontWeight: '800',
    color: '#392E4D',
    paddingHorizontal: 10,
    paddingTop: 10,
  },
  origin: {
    fontSize: 11,
    color: '#898097',
    paddingHorizontal: 10,
    paddingTop: 5,
  },
  cardHint: {
    fontSize: 12,
    color: '#9270D5',
    padding: 10,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  pageButton: {
    backgroundColor: '#9270D5',
    paddingVertical: 11,
    paddingHorizontal: 15,
    borderRadius: 12,
  },
  disabled: {
    opacity: 0.4,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
  pageText: {
    color: '#392E4D',
    fontWeight: '600',
  },
  center: {
    alignItems: 'center',
    marginTop: 35,
  },
  error: {
    color: '#D9534F',
    textAlign: 'center',
    marginBottom: 15,
  },
  button: {
    backgroundColor: '#9270D5',
    padding: 12,
    borderRadius: 12,
  },
});