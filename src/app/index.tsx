
import { router } from 'expo-router';
import {
  Image,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.container}>
        <View style={styles.logoRow}>
          <Text style={styles.logoEmoji}>🐾</Text>
          <Text style={styles.logo}>Cat Zhanulka</Text>
        </View>

        <View style={styles.intro}>
          <Text style={styles.title}>
            Забота о питомце
            {'\n'}
            <Text style={styles.accent}>с любовью</Text>
          </Text>

          <Text style={styles.subtitle}>
            Здоровье, питание, прививки и
            {'\n'}
            важные моменты жизни твоего котика
            {'\n'}
            — в одном уютном месте.
          </Text>
        </View>

        <View style={styles.catArea}>
          <View style={styles.catCircle}>
            <Text style={styles.catPlaceholder}>🐈</Text>
          </View>
          <Text style={styles.heart}>♡</Text>
          <Text style={styles.paw}>🐾</Text>
        </View>

        
      <View style={styles.bottom}>
        <Pressable
          onPress={() => {
            console.log('Нажали Начать');
            router.push('/register');
          }}
          style={({ pressed }) => [
            styles.button,
            pressed && styles.buttonPressed,
          ]}
        >
          <Text style={styles.buttonText}>Начать</Text>
          <Text style={styles.arrow}>→</Text>
        </Pressable>

        <Pressable onPress={() => router.push('/login')}>
          <Text style={styles.login}>
            Уже есть аккаунт? Войти
          </Text>
        </Pressable>
      </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#FBF8FF',
  },
  container: {
    flex: 1,
    paddingHorizontal: 26,
    paddingTop: 24,
    paddingBottom: 22,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  logoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  logoEmoji: {
    fontSize: 27,
  },
  logo: {
    fontSize: 23,
    fontWeight: '800',
    color: '#45345F',
  },
  intro: {
    alignItems: 'center',
    marginTop: 20,
  },
  title: {
    textAlign: 'center',
    fontSize: 31,
    lineHeight: 40,
    fontWeight: '800',
    color: '#302542',
  },
  accent: {
    color: '#9565DF',
  },
  subtitle: {
    marginTop: 16,
    textAlign: 'center',
    color: '#82778F',
    fontSize: 15,
    lineHeight: 23,
  },
  catArea: {
    flex: 1,
    width: '100%',
    maxHeight: 340,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  catCircle: {
    width: 245,
    height: 245,
    borderRadius: 123,
    backgroundColor: '#EEE5FF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  catPlaceholder: {
    fontSize: 145,
  },
  heart: {
    position: 'absolute',
    top: 36,
    left: 28,
    fontSize: 60,
    color: '#E5A1E8',
  },
  paw: {
    position: 'absolute',
    bottom: 38,
    right: 26,
    fontSize: 38,
  },
  bottom: {
    width: '100%',
    alignItems: 'center',
    gap: 20,
  },
  button: {
    height: 60,
    width: '100%',
    borderRadius: 22,
    backgroundColor: '#9565DF',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  buttonPressed: {
    opacity: 0.8,
    transform: [{ scale: 0.98 }],
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
  },
  arrow: {
    position: 'absolute',
    right: 23,
    color: '#FFFFFF',
    fontSize: 25,
  },
  login: {
    color: '#6E647B',
    fontSize: 14,
  },
});
