
import { router } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
  Pressable,
  ActivityIndicator,
} from 'react-native';

import { useRemindersViewModel } from '../../viewmodels/useRemindersViewModel';

const ink = '#392E4D';
const purple = '#9270D5';

export default function RemindersScreen() {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  const {
    reminders,
    loading,
    error,
    refreshReminders,
    createReminder,
  } = useRemindersViewModel();

  async function handleAddReminder() {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Не всё заполнено', 'Введи название и описание события.');
      return;
    }

    const success = await createReminder(title, description);

    if (success) {
      setTitle('');
      setDescription('');
      Alert.alert('Готово!', 'Событие сохранено на устройстве.');
    } else {
      Alert.alert('Ошибка', 'Не удалось сохранить событие.');
    }
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹ Назад</Text>
        </Pressable>

        <Text style={styles.title}>Напоминания 🔔</Text>
        <Text style={styles.subtitle}>
          Всё важное для здоровья питомца
        </Text>

        <View style={styles.summary}>
          <Text style={styles.summaryEmoji}>🌷</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.summaryTitle}>Забота каждый день</Text>
            <Text style={styles.summaryText}>
              Сохраняй важные события о здоровье Белки в одном месте.
            </Text>
          </View>
        </View>

        <Text style={styles.section}>Добавить событие</Text>

        <TextInput
          style={styles.input}
          value={title}
          onChangeText={setTitle}
          placeholder="Например, вакцинация"
          placeholderTextColor="#A79CB7"
        />

        <TextInput
          style={[styles.input, styles.descriptionInput]}
          value={description}
          onChangeText={setDescription}
          placeholder="Описание события"
          placeholderTextColor="#A79CB7"
          multiline
        />

        <Pressable style={styles.button} onPress={handleAddReminder}>
          <Text style={styles.buttonText}>+ Сохранить событие</Text>
        </Pressable>

        <Text style={[styles.section, { marginTop: 28 }]}>
          Твои события
        </Text>

        {loading ? (
          <ActivityIndicator size="large" color={purple} />
        ) : !!error ? (
          <View>
            <Text style={styles.note}>{error}</Text>
            <Pressable onPress={refreshReminders}>
              <Text style={styles.back}>Повторить загрузку</Text>
            </Pressable>
          </View>
        ) : reminders.length === 0 ? (
          <Text style={styles.note}>
            Пока событий нет. Добавь первое событие выше.
          </Text>
        ) : (
          reminders.map((item, index) => (
            <View key={item.id} style={styles.card}>
              <View
                style={[
                  styles.icon,
                  {
                    backgroundColor: [
                      '#F0E7FF',
                      '#E2F5EC',
                      '#FFE9F0',
                      '#FFF0D9',
                    ][index % 4],
                  },
                ]}
              >
                <Text style={{ fontSize: 25 }}>🐾</Text>
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.cardTitle}>{item.title}</Text>
                <Text style={styles.cardSubtitle}>{item.subtitle}</Text>
                <Text style={styles.date}>{item.date}</Text>
              </View>
            </View>
          ))
        )}

        <Pressable
          style={[styles.button, { marginTop: 16 }]}
          onPress={() => router.push('/cat')}
        >
          <Text style={styles.buttonText}>Открыть медицинскую карту</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={() => router.push('/explore')}
        >
          <Text style={styles.secondaryText}>На главную</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FBF8FF' },
  content: { padding: 23, paddingBottom: 40 },
  back: { color: purple, fontSize: 16, marginBottom: 25 },
  title: { fontSize: 28, fontWeight: '800', color: ink },
  subtitle: {
    color: '#898097',
    fontSize: 14,
    marginTop: 8,
    marginBottom: 22,
  },
  summary: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 18,
    backgroundColor: '#EEE5FF',
    borderRadius: 22,
    marginBottom: 28,
  },
  summaryEmoji: { fontSize: 35 },
  summaryTitle: { fontSize: 16, color: ink, fontWeight: '800' },
  summaryText: {
    fontSize: 12,
    color: '#77698E',
    lineHeight: 18,
    marginTop: 5,
  },
  section: {
    fontSize: 19,
    color: ink,
    fontWeight: '800',
    marginBottom: 14,
  },
  input: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: '#E7DDF5',
    borderRadius: 15,
    paddingHorizontal: 15,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    fontSize: 14,
    color: ink,
    marginBottom: 12,
  },
  descriptionInput: { minHeight: 75, textAlignVertical: 'top' },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0EAF8',
  },
  icon: {
    width: 55,
    height: 55,
    borderRadius: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { color: ink, fontSize: 15, fontWeight: '800' },
  cardSubtitle: {
    color: '#898097',
    fontSize: 12,
    marginTop: 5,
    lineHeight: 17,
  },
  date: {
    color: purple,
    fontSize: 11,
    fontWeight: '700',
    marginTop: 7,
  },
  note: {
    color: '#898097',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 8,
    marginBottom: 20,
  },
  button: {
    backgroundColor: purple,
    padding: 17,
    borderRadius: 18,
    alignItems: 'center',
  },
  buttonText: { color: '#FFFFFF', fontWeight: '700', fontSize: 14 },
  secondaryButton: { padding: 16, alignItems: 'center' },
  secondaryText: { color: purple, fontWeight: '700' },
});
