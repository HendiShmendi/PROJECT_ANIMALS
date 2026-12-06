
import { router } from 'expo-router';
import {
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';

const ink = '#392E4D';
const purple = '#9270D5';

function InfoRow({ emoji, title, value }: { emoji: string; title: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoEmoji}>{emoji}</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.infoTitle}>{title}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
      <Text style={styles.chevron}>›</Text>
    </View>
  );
}

export default function CatScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable onPress={() => router.back()}>
          <Text style={styles.back}>‹ Назад</Text>
        </Pressable>

        <Text style={styles.pageTitle}>Профиль питомца</Text>

        <View style={styles.profileCard}>
          <View style={styles.catCircle}>
            <Text style={{ fontSize: 82 }}>🐈</Text>
          </View>
          <Text style={styles.name}>Белка</Text>
          <Text style={styles.breed}>Турецкая ангора</Text>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Моя любимица ♡</Text>
          </View>
        </View>

        <Text style={styles.section}>О Белке</Text>
        <View style={styles.infoBox}>
          <InfoRow emoji="🎂" title="Год рождения" value="2017" />
          <InfoRow emoji="♀️" title="Пол" value="Самка" />
          <InfoRow emoji="⚖️" title="Вес" value="Пока не указан" />
        </View>

        <Text style={styles.section}>Здоровье и уход</Text>
        <View style={styles.infoBox}>
          <Pressable onPress={() => router.push('/reminders')}>
            <InfoRow emoji="🩺" title="Медицинская карта" value="Прививки и визиты к врачу" />
          </Pressable>
          <Pressable onPress={() => router.push('/reminders')}>
            <InfoRow emoji="🔔" title="Напоминания" value="Прививки и обработки" />
          </Pressable>
          <InfoRow emoji="⚖️" title="Дневник веса" value="История измерений" />
          <InfoRow emoji="🥣" title="Питание" value="Дневник кормления" />
          <InfoRow emoji="📸" title="Галерея" value="Любимые фотографии" />
        </View>

        <Text style={styles.disclaimer}>
          Пока здесь отображаются примеры. Позже добавим редактирование профиля и сохранение записей.
        </Text>

        <Pressable style={styles.button} onPress={() => router.push('/reminders')}>
          <Text style={styles.buttonText}>Посмотреть напоминания</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FBF8FF' },
  content: { padding: 22, paddingBottom: 40 },
  back: { color: purple, fontSize: 16, marginBottom: 20 },
  pageTitle: { color: ink, fontSize: 26, fontWeight: '800', marginBottom: 20 },
  profileCard: { alignItems: 'center', backgroundColor: '#FFFFFF', borderRadius: 25, padding: 23, borderWidth: 1, borderColor: '#F0EAF8', marginBottom: 25 },
  catCircle: { width: 140, height: 140, borderRadius: 70, backgroundColor: '#EEE5FF', alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 26, color: ink, fontWeight: '800', marginTop: 14 },
  breed: { fontSize: 14, color: '#898097', marginTop: 5 },
  tag: { marginTop: 12, backgroundColor: '#F8E6F1', borderRadius: 12, paddingHorizontal: 13, paddingVertical: 7 },
  tagText: { color: '#A45C8C', fontSize: 12, fontWeight: '700' },
  section: { color: ink, fontSize: 19, fontWeight: '800', marginBottom: 13 },
  infoBox: { backgroundColor: '#FFFFFF', borderRadius: 21, paddingHorizontal: 15, marginBottom: 25, borderWidth: 1, borderColor: '#F0EAF8' },
  infoRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 15, gap: 12, borderBottomWidth: 1, borderBottomColor: '#F4EFF9' },
  infoEmoji: { fontSize: 23, width: 34, textAlign: 'center' },
  infoTitle: { fontSize: 14, fontWeight: '700', color: ink },
  infoValue: { color: '#898097', fontSize: 12, marginTop: 4 },
  chevron: { fontSize: 24, color: '#B1A3C8' },
  disclaimer: { color: '#898097', fontSize: 12, lineHeight: 19, marginBottom: 18 },
  button: { backgroundColor: purple, padding: 17, borderRadius: 18, alignItems: 'center' },
  buttonText: { color: '#FFFFFF', fontWeight: '700' },
});
