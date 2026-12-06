import { router } from 'expo-router';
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

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [consent, setConsent] = useState(false);

  function handleRegister() {
    if (!name.trim() || !email.trim() || !password.trim() || !confirmPassword.trim()) {
      Alert.alert('Не всё заполнено', 'Заполни все поля.');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Слишком короткий пароль', 'Минимум 6 символов.');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Ошибка', 'Пароли не совпадают.');
      return;
    }

    if (!consent) {
      Alert.alert('Необходимо согласие', 'Подтверди согласие на обработку персональных данных.');
      return;
    }

    Alert.alert(
      'Аккаунт создан!',
      'Теперь войди в приложение.',
      [
        {
          text: 'Ко входу',
          onPress: () =>
            router.replace({
              pathname: '/login',
              params: {
                name: name.trim(),
                email: email.trim(),
              },
            }),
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
            <Text style={styles.cat}>🐈</Text>
            <Text style={styles.heart}>♡</Text>
          </View>

          <Text style={styles.title}>Создадим аккаунт</Text>
          <Text style={styles.subtitle}>
            Начни вести уютный дневник здоровья своего питомца.
          </Text>

          <Text style={styles.label}>Твоё имя</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Как тебя зовут?"
            placeholderTextColor="#A79CB7"
            autoCapitalize="words"
          />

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
            placeholder="Минимум 8 символов"
            placeholderTextColor="#A79CB7"
            secureTextEntry
            autoCapitalize="none"
          />

          <Text style={styles.label}>Повтори пароль</Text>
          <TextInput
            style={styles.input}
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Введи пароль ещё раз"
            placeholderTextColor="#A79CB7"
            secureTextEntry
            autoCapitalize="none"
          />

          

<Pressable
  onPress={() => setConsent(!consent)}
  style={{
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginTop: 18,
    gap: 10,
  }}
>
  <View
    style={{
      width: 22,
      height: 22,
      borderWidth: 1.5,
      borderColor: purple,
      borderRadius: 6,
      backgroundColor: consent ? purple : '#FFFFFF',
      alignItems: 'center',
      justifyContent: 'center',
    }}
  >
    {consent && (
      <Text style={{ color: '#FFFFFF', fontWeight: '800' }}>✓</Text>
    )}
  </View>

  <Text style={{ flex: 1, color: ink, fontSize: 13, lineHeight: 20 }}>
    Я согласна на обработку персональных данных в соответствии с
    политикой конфиденциальности.
  </Text>
</Pressable>

<Pressable style={styles.button} onPress={handleRegister}>
  <Text style={styles.buttonText}>Создать аккаунт</Text>
  <Text style={styles.arrow}>→</Text>
</Pressable>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Уже есть аккаунт? </Text>
            <Pressable onPress={() => router.replace('/login')}>
              <Text style={styles.link}>Войти</Text>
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
  back: { color: purple, fontSize: 16, marginBottom: 10 },
  illustration: { height: 105, alignItems: 'center', justifyContent: 'center', alignSelf: 'center', width: 135, marginBottom: 5 },
  cat: { fontSize: 76 },
  heart: { position: 'absolute', right: 1, top: 2, fontSize: 37, color: '#D98FC1' },
  title: { color: ink, fontSize: 27, fontWeight: '800', textAlign: 'center', marginTop: 5 },
  subtitle: { color: '#898097', fontSize: 13, lineHeight: 20, textAlign: 'center', marginTop: 9, marginBottom: 15 },
  label: { color: ink, fontSize: 13, fontWeight: '700', marginBottom: 7, marginTop: 10 },
  input: { height: 51, borderWidth: 1, borderColor: '#E7DDF5', borderRadius: 15, paddingHorizontal: 15, backgroundColor: '#FFFFFF', fontSize: 14, color: ink },
  checkboxContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 18, marginBottom: 5 },
  checkboxLabel: { color: ink, fontSize: 13, fontWeight: '600', flex: 1, marginRight: 10 },
  button: { height: 56, backgroundColor: purple, borderRadius: 18, alignItems: 'center', justifyContent: 'center', flexDirection: 'row', marginTop: 23 },
  buttonText: { color: '#FFFFFF', fontWeight: '800', fontSize: 15 },
  arrow: { position: 'absolute', right: 20, color: '#FFFFFF', fontSize: 23 },
  footer: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap', marginTop: 22 },
  footerText: { color: '#898097', fontSize: 13 },
  link: { color: purple, fontWeight: '800', fontSize: 13 },
});