import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import * as ImagePicker from 'expo-image-picker';
import {
  Alert,
  Image,
  Linking,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
} from 'react-native';

const ink = '#392E4D';
const purple = '#9270D5';
const STORAGE_KEY = 'catzhanulka_owner_name';
const PHOTO_STORAGE_KEY = 'catzhanulka_pet_photo_uri';

const options = [
  { emoji: '👤', title: 'Мой профиль', subtitle: 'Личные данные' },
  { emoji: '🔔', title: 'Уведомления', subtitle: 'Напоминания о здоровье питомца' },
  { emoji: '📄', title: 'Экспорт медицинской карты', subtitle: 'Сохранение записей в PDF' },
  { emoji: '🔒', title: 'Конфиденциальность', subtitle: 'Данные и безопасность' },
  { emoji: 'ℹ️', title: 'О приложении', subtitle: 'Cat Zhanulka · версия 1.0' },
];

export default function SettingsScreen() {
  const [ownerName, setOwnerName] = useState('Хозяйка Белки');
  const [savedName, setSavedName] = useState('Хозяйка Белки');
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  useEffect(() => {
    async function loadData() {
      try {
        let name = await SecureStore.getItemAsync(STORAGE_KEY);
  
        const oldName = await AsyncStorage.getItem(STORAGE_KEY);
  
        if (!name && oldName) {
          await SecureStore.setItemAsync(STORAGE_KEY, oldName);
          await AsyncStorage.removeItem(STORAGE_KEY);
          name = oldName;
        } else if (name && oldName) {
          await AsyncStorage.removeItem(STORAGE_KEY);
        }
  
        const photo = await AsyncStorage.getItem(PHOTO_STORAGE_KEY);
  
        if (name !== null) {
          setOwnerName(name);
          setSavedName(name);
        }
  
        if (photo !== null) {
          setPhotoUri(photo);
        }
      } catch {
        Alert.alert('Ошибка', 'Не удалось загрузить данные профиля.');
      }
    }
  
    loadData();
  }, []);

  async function saveName() {
    const name = ownerName.trim();
  
    if (!name) {
      Alert.alert('Внимание', 'Введи имя перед сохранением.');
      return;
    }
  
    try {
      await SecureStore.setItemAsync(STORAGE_KEY, name);
  
      setOwnerName(name);
      setSavedName(name);
  
      Alert.alert('Готово', 'Имя сохранено в защищённом хранилище.');
    } catch {
      Alert.alert('Ошибка', 'Не удалось сохранить имя.');
    }
  }

  async function changePhoto() {
    try {
      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        if (!permission.canAskAgain) {
          Alert.alert(
            'Нет доступа к галерее',
            'Разреши доступ к фотографиям в настройках телефона.',
            [
              { text: 'Отмена', style: 'cancel' },
              {
                text: 'Открыть настройки',
                onPress: () => Linking.openSettings(),
              },
            ],
          );
        } else {
          Alert.alert(
            'Нет доступа к галерее',
            'Для выбора фотографии необходимо разрешить доступ к галерее.',
          );
        }

        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (result.canceled || !result.assets?.length) {
        return;
      }

      const selectedPhoto = result.assets[0].uri;

      await AsyncStorage.setItem(PHOTO_STORAGE_KEY, selectedPhoto);
      setPhotoUri(selectedPhoto);

      Alert.alert('Готово', 'Фотография профиля сохранена!');
    } catch {
      Alert.alert('Ошибка', 'Не удалось выбрать или сохранить фотографию.');
    }
  }

  function removePhoto() {
    Alert.alert(
      'Удалить фотографию?',
      'Вместо фотографии снова будет отображаться котик.',
      [
        { text: 'Отмена', style: 'cancel' },
        {
          text: 'Удалить',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem(PHOTO_STORAGE_KEY);
              setPhotoUri(null);
              Alert.alert('Готово', 'Фотография удалена.');
            } catch {
              Alert.alert('Ошибка', 'Не удалось удалить фотографию.');
            }
          },
        },
      ],
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹ Назад</Text>
        </Pressable>

        <Text style={styles.title}>Настройки</Text>
        <Text style={styles.subtitle}>Настрой приложение под себя</Text>

        <View style={styles.userCard}>
          <Pressable
            style={styles.avatar}
            onPress={changePhoto}
            accessibilityRole="button"
            accessibilityLabel="Изменить фотографию профиля"
          >
            {photoUri ? (
              <Image
                source={{ uri: photoUri }}
                style={styles.avatarImage}
              />
            ) : (
              <Text style={{ fontSize: 33 }}>🐱</Text>
            )}
          </Pressable>

          <View style={{ flex: 1 }}>
            <Text style={styles.userName}>{savedName}</Text>
            <Text style={styles.userSubtitle}>Профиль владельца</Text>
            <Text style={styles.photoHint}>
              Нажми на фото, чтобы изменить
            </Text>

            {photoUri && (
              <Pressable onPress={removePhoto}>
                <Text style={styles.removePhotoText}>
                  Удалить фотографию
                </Text>
              </Pressable>
            )}
          </View>

          <Text style={styles.chevron}>›</Text>
        </View>

        <Text style={styles.section}>Мой профиль</Text>
        <View style={styles.profileCard}>
          <Text style={styles.fieldLabel}>Имя владельца</Text>
          <TextInput
            style={styles.input}
            value={ownerName}
            onChangeText={setOwnerName}
            placeholder="Введи своё имя"
            placeholderTextColor="#A69BB8"
            maxLength={50}
          />
          <Pressable style={styles.saveButton} onPress={saveName}>
            <Text style={styles.saveButtonText}>Сохранить имя</Text>
          </Pressable>
        </View>

        <Text style={styles.section}>Приложение</Text>
        <View style={styles.options}>
          {options.map((item) => (
            <Pressable
              key={item.title}
              style={styles.option}
              onPress={() => {
                if (item.title === 'Уведомления') router.push('/reminders');
                if (item.title === 'Экспорт медицинской карты') router.push('/cat');
                if (item.title === 'Конфиденциальность') {
                  Alert.alert('Конфиденциальность', 'Данные хранятся локально на устройстве.');
                }
                if (item.title === 'О приложении') {
                  Alert.alert('Cat Zhanulka', 'Версия 1.0');
                }
              }}
            >
              <View style={styles.optionIcon}>
                <Text style={{ fontSize: 22 }}>{item.emoji}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.optionTitle}>{item.title}</Text>
                <Text style={styles.optionSubtitle}>{item.subtitle}</Text>
              </View>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.footerCard}>
          <Text style={styles.footerEmoji}>💜</Text>
          <Text style={styles.footerTitle}>Создано с любовью</Text>
          <Text style={styles.footerText}>
            Чтобы каждый пушистый друг получал заботу, которой заслуживает.
          </Text>
        </View>

        <Pressable
          style={styles.logoutButton}
          onPress={() => router.replace('/login')}
        >
          <Text style={styles.logoutText}>Выйти из аккаунта</Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={() => router.replace('/explore')}
        >
          <Text style={styles.buttonText}>Вернуться на главную</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FBF8FF' },
  content: { padding: 22, paddingBottom: 40 },
  back: { color: purple, fontSize: 16, marginBottom: 20 },
  title: { fontSize: 28, color: ink, fontWeight: '800' },
  subtitle: { fontSize: 14, color: '#898097', marginTop: 7, marginBottom: 23 },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    backgroundColor: '#EEE5FF',
    padding: 17,
    borderRadius: 22,
    marginBottom: 28,
  },
  avatar: {
    width: 58,
    height: 58,
    borderRadius: 19,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  photoHint: {
    fontSize: 10,
    color: '#9270D5',
    marginTop: 5,
  },
  removePhotoText: {
    fontSize: 11,
    color: '#D9534F',
    marginTop: 5,
    fontWeight: '600',
  },
  userName: { fontSize: 16, fontWeight: '800', color: ink },
  userSubtitle: { fontSize: 12, color: '#77698E', marginTop: 5 },
  section: { fontSize: 19, color: ink, fontWeight: '800', marginBottom: 13, marginTop: 4 },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0EAF8',
    marginBottom: 25,
  },
  fieldLabel: { color: ink, fontWeight: '700', fontSize: 13, marginBottom: 9 },
  input: {
    backgroundColor: '#FBF8FF',
    borderWidth: 1,
    borderColor: '#E7DDF5',
    borderRadius: 14,
    padding: 13,
    color: ink,
    fontSize: 15,
    marginBottom: 12,
  },
  saveButton: {
    backgroundColor: purple,
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  saveButtonText: { color: '#FFFFFF', fontWeight: '700' },
  options: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    paddingHorizontal: 14,
    borderWidth: 1,
    borderColor: '#F0EAF8',
  },
  option: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F4EFF9',
  },
  optionIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: '#F3EDFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  optionTitle: { color: ink, fontWeight: '700', fontSize: 13 },
  optionSubtitle: { color: '#898097', fontSize: 11, marginTop: 5 },
  chevron: { fontSize: 24, color: '#B1A3C8' },
  footerCard: {
    alignItems: 'center',
    backgroundColor: '#F6EAF6',
    borderRadius: 22,
    padding: 22,
    marginTop: 24,
    marginBottom: 20,
  },
  footerEmoji: { fontSize: 30 },
  footerTitle: { color: ink, fontWeight: '800', fontSize: 16, marginTop: 8 },
  footerText: {
    color: '#898097',
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 7,
  },
  logoutButton: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 18,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E7DDF5',
    marginBottom: 12,
  },
  logoutText: { color: '#D9534F', fontWeight: '700', fontSize: 14 },
  button: { backgroundColor: purple, padding: 17, borderRadius: 18, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: '700' },
});