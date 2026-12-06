import { router, useLocalSearchParams } from 'expo-router';
import {
  ScrollView,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';

const purple = '#9270D5';
const ink = '#392E4D';
const muted = '#898097';
const bg = '#FBF8FF';

function SectionTitle({ title, action }: { title: string; action?: () => void }) {
  return (
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {action && (
        <Pressable onPress={action}>
          <Text style={styles.link}>Все →</Text>
        </Pressable>
      )}
    </View>
  );
}

function ActionCard({
  emoji,
  title,
  color,
  onPress,
}: {
  emoji: string;
  title: string;
  color: string;
  onPress: () => void;
}) {
  return (
    <Pressable onPress={onPress} style={styles.actionCard}>
      <View style={[styles.actionIcon, { backgroundColor: color }]}>
        <Text style={styles.actionEmoji}>{emoji}</Text>
      </View>
      <Text style={styles.actionTitle}>{title}</Text>
    </Pressable>
  );
}

export default function HomeScreen() {
  const { name } = useLocalSearchParams<{ name?: string }>();

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.greetingCard}>
          <View style={{ flex: 1 }}>
          <Text style={styles.greetingSmall}>ТВОЙ ДНЕВНИК ЗАБОТЫ ♡</Text>
            <Text style={styles.greeting}>
              {typeof name === 'string' && name
                ? `Привет, ${name}!`
                : 'Привет! ♡'}
            </Text>
            <Text style={styles.greetingSubtitle}>
              Как поживают твои любимцы сегодня?
            </Text>
          </View>
          <Text style={styles.greetingCat}>🐱</Text>
        </View>

        <View style={styles.banner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerSmall}>ТВОЙ ПУШИСТЫЙ ДРУГ</Text>
            <Text style={styles.bannerTitle}>Забота начинается{'\n'}с маленьких шагов</Text>
            <Text style={styles.bannerText}>Всё важное — в одном месте</Text>
          </View>
          <Text style={styles.bannerCat}>🐈</Text>
        </View>

        <SectionTitle title="Мои питомцы" action={() => router.push('/cat')} />

        <Pressable style={styles.petCard} onPress={() => router.push('/cat')}>
          <View style={styles.petPicture}>
            <Text style={{ fontSize: 55 }}>🐈</Text>
            <View style={styles.onlineDot} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.petName}>Белка</Text>
            <Text style={styles.petInfo}>Турецкая ангора</Text>
            <Text style={styles.petInfo}>Родилась в 2017 году</Text>
            <View style={styles.healthBadge}>
              <Text style={styles.healthText}>♡ Под наблюдением</Text>
            </View>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>

        <SectionTitle
          title="Быстрый доступ"
          action={() => router.push('/settings')}
        />

        <View style={styles.actions}>
          <ActionCard
            emoji="🩺"
            title="Здоровье"
            color="#EDE5FF"
            onPress={() => router.push('/cat')}
          />
          <ActionCard
            emoji="🔔"
            title="Напоминания"
            color="#FFE9F0"
            onPress={() => router.push('/reminders')}
          />
          <ActionCard
            emoji="⚖️"
            title="Вес"
            color="#E1F4EE"
            onPress={() => router.push('/cat')}
          />
          <ActionCard
            emoji="⚙️"
            title="Настройки"
            color="#FFF0D9"
            onPress={() => router.push('/settings')}
          />
        </View>
        
      <View style={styles.actions}>
        <ActionCard
          emoji="🐈"
          title="Породы кошек"
          color="#EAE0FF"
          onPress={() => router.push('/cat-breeds')}
        />
        <ActionCard
          emoji="🐾"
          title="Питомцы из MySQL"
          color="#EAE0FF"
          onPress={() => router.push('/pets-api')}
        />
      </View>


        <SectionTitle
          title="Ближайшие события"
          action={() => router.push('/reminders')}
        />

        <Pressable
          style={styles.reminderCard}
          onPress={() => router.push('/reminders')}
        >
          <View style={styles.reminderIcon}>
            <Text style={{ fontSize: 23 }}>💉</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.reminderTitle}>Проверить прививки</Text>
            <Text style={styles.reminderText}>Не забудь о здоровье Белки</Text>
          </View>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: bg },
  content: { padding: 22, paddingBottom: 100 },
  greetingCard: {
    backgroundColor: '#F0E8FF',
    borderRadius: 24,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  greetingSmall: {
    color: '#9270D5',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
    marginBottom: 8,
  },
  greeting: { fontSize: 22, color: ink, fontWeight: '800' },
  greetingSubtitle: {
    color: '#898097',
    fontSize: 13,
    marginTop: 8,
    lineHeight: 19,
    maxWidth: 220,
  },
  greetingCat: { fontSize: 54, marginLeft: 8 },
  banner: { backgroundColor: '#EAE0FF', borderRadius: 25, padding: 19, flexDirection: 'row', alignItems: 'center', marginBottom: 27, overflow: 'hidden' },
  bannerSmall: { fontSize: 10, color: purple, fontWeight: '800', letterSpacing: 1 },
  bannerTitle: { fontSize: 19, fontWeight: '800', color: ink, lineHeight: 25, marginTop: 9 },
  bannerText: { color: muted, fontSize: 12, marginTop: 8 },
  bannerCat: { fontSize: 65, marginLeft: 4 },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 13, marginTop: 5 },
  sectionTitle: { fontSize: 19, color: ink, fontWeight: '800' },
  link: { color: purple, fontSize: 13, fontWeight: '600' },
  petCard: { backgroundColor: '#FFFFFF', borderRadius: 23, padding: 14, flexDirection: 'row', alignItems: 'center', gap: 14, marginBottom: 27, borderWidth: 1, borderColor: '#F0EAF8' },
  petPicture: { width: 100, height: 110, borderRadius: 18, backgroundColor: '#F1E9FF', alignItems: 'center', justifyContent: 'center' },
  onlineDot: { position: 'absolute', right: 9, top: 9, width: 10, height: 10, borderRadius: 5, backgroundColor: '#77C6A6' },
  petName: { fontSize: 20, fontWeight: '800', color: ink },
  petInfo: { color: muted, fontSize: 12, marginTop: 4 },
  healthBadge: { backgroundColor: '#E6F6EE', alignSelf: 'flex-start', borderRadius: 9, paddingHorizontal: 9, paddingVertical: 5, marginTop: 8 },
  healthText: { color: '#43886C', fontSize: 10, fontWeight: '600' },
  chevron: { fontSize: 26, color: '#B1A3C8' },
  actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 27 },
  actionCard: { width: '47%', flexGrow: 1, backgroundColor: '#FFFFFF', borderRadius: 20, padding: 14, minHeight: 120, borderWidth: 1, borderColor: '#F0EAF8' },
  actionIcon: { width: 45, height: 45, borderRadius: 15, alignItems: 'center', justifyContent: 'center' },
  actionEmoji: { fontSize: 23 },
  actionTitle: { fontSize: 13, color: ink, fontWeight: '700', marginTop: 12 },
  reminderCard: { flexDirection: 'row', alignItems: 'center', gap: 13, backgroundColor: '#FFFFFF', padding: 15, borderRadius: 20, borderWidth: 1, borderColor: '#F0EAF8' },
  reminderIcon: { width: 48, height: 48, borderRadius: 15, backgroundColor: '#FFE9F0', alignItems: 'center', justifyContent: 'center' },
  reminderTitle: { fontSize: 14, fontWeight: '700', color: ink },
  reminderText: { fontSize: 12, color: muted, marginTop: 5 },
});