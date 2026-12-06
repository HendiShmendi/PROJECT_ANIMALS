import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

const purple = '#9270D5';
const ink = '#392E4D';

export default function LoginScreen() {
  const { name, email: registeredEmail } = useLocalSearchParams<{
    name?: string;
    email?: string;
  }>();

  const [email, setEmail] = useState(
    typeof registeredEmail === 'string' ? registeredEmail : '',
  );
  const [password, setPassword] = useState('');

  async function handleLogin() {
    if (!email.trim() || !password.trim()) {
      Alert.alert('Не всё заполнено', 'Введи email и пароль.');
      return;
    }
  
    Alert.alert(
      'Вход выполнен!',
      `Добро пожаловать${name ? `, ${name}` : ''}!`,
      [
        {
          text: 'На главную',
          onPress: () => router.replace('/explore'),
        },
      ],
    );
  }

  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Pressable onPress={() => router.back()}>
            <Text style={styles.back}>‹ Назад</Text>
          </Pressable>

          <View style={styles.illustration}>
            <Text style={styles.cat}>🐱</Text>
            <Text style={styles.heart}>♡</Text>
          </View>

          <Text style={styles.title}>С возвращением!</Text>
          <Text style={styles.subtitle}>
            Войди в аккаунт, чтобы продолжить заботиться о своём питомце.
          </Text>

          <Text style={styles.label}>Электронная почта</Text>
          <TextInput
            style={styles.input}
            value={email}
            onChangeText={setEmail}
            placeholder="name@example.com"
            placeholderTextColor="#A79CB7"
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />

          <Text style={styles.label}>Пароль</Text>
          <TextInput
            style={styles.input}
            value={password}
            onChangeText={setPassword}
            placeholder="Введи пароль"
            placeholderTextColor="#A79CB7"
            secureTextEntry
            autoCapitalize="none"
          />

          <Pressable
            onPress={() =>
              Alert.alert(
                'Восстановление пароля',
                'Эту функцию подключим вместе с настоящей авторизацией.',
              )
            }
            style={styles.forgot}
          >
            <Text style={styles.forgotText}>Забыли пароль?</Text>
          </Pressable>

          <Pressable style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Войти</Text>
            <Text style={styles.arrow}>→</Text>
          </Pressable>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Ещё нет аккаунта? </Text>
            <Pressable onPress={() => router.push('/register')}>
              <Text style={styles.link}>Зарегистрироваться</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FBF8FF' },
  content: { paddingHorizontal: 25, paddingTop: 15, paddingBottom: 35, flexGrow: 1 },
  back: { color: purple, fontSize: 16, marginBottom: 18 },
  illustration: { height: 155, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', width: 170, marginBottom: 8 },
  cat: { fontSize: 95 },
  heart: { position: 'absolute', right: 5, top: 13, fontSize: 47, color: '#D98FC1' },
  title: { color: ink, fontSize: 29, fontWeight: '800', textAlign: 'center', marginTop: 5 },
  subtitle: { color: '#898097', fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 10, marginBottom: 27 },
  label: { color: ink, fontSize: 13, fontWeight: '700', marginBottom: 8, marginTop: 13 },
  input: { height: 55, borderWidth: 1, borderColor: '#E7DDF5', borderRadius: 16, paddingHorizontal: 16, backgroundColor: '#FFFFFF', fontSize: 15, color: ink },
  forgot: { alignSelf: 'flex-end', paddingVertical: 13 },
  forgotText: { color: purple, fontSize: 13, fontWeight: '600' },
  button: { height: 57, backgroundColor: purple, borderRadius: 18, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', marginTop: 12 },
  buttonText: { color: '#FFFFFF', fontWeight: '800', fontSize: 16 },
  arrow: { position: 'absolute', right: 20, color: '#FFFFFF', fontSize: 23 },
  footer: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', marginTop: 25 },
  footerText: { color: '#898097', fontSize: 13 },
  link: { color: purple, fontWeight: '800', fontSize: 13 },
});