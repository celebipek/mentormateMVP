import { router } from 'expo-router';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
import { FormInput } from '../../src/components/FormInput';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { Screen } from '../../src/components/Screen';
import { useAppStore } from '../../src/store/appStore';
import { colors } from '../../src/theme/colors';
import { shadows } from '../../src/theme/shadows';
import { spacing } from '../../src/theme/spacing';

export default function LoginScreen() {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const login = useAppStore((state) => state.login);
  const loginError = useAppStore((state) => state.loginError);

  const handleLogin = () => {
    if (login(id, password)) {
      router.replace('/(app)/(tabs)');
    }
  };

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        style={styles.container}
      >
        <View style={styles.hero}>
          <View style={styles.logoMark}>
            <Text style={styles.logoMarkText}>M</Text>
          </View>
          <Text style={styles.logo}>MentorMate</Text>
          <Text style={styles.subtitle}>Doğru mentorla doğru konuyu bul.</Text>
          <View style={styles.signalRow}>
            <Text style={styles.signal}>Mentorlar</Text>
            <Text style={styles.signal}>Konular</Text>
            <Text style={styles.signal}>Müzakere</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View>
            <Text style={styles.cardTitle}>Hoş geldin</Text>
            <Text style={styles.cardSubtitle}>Devam etmek için MentorMate hesabınla giriş yap.</Text>
          </View>
          <FormInput
            label="Kullanıcı ID"
            autoCapitalize="none"
            value={id}
            onChangeText={setId}
            placeholder="nick"
          />
          <FormInput
            label="Şifre"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            placeholder="password"
          />
          {loginError ? <Text style={styles.error}>{loginError}</Text> : null}
          <PrimaryButton onPress={handleLogin}>Giriş Yap</PrimaryButton>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: spacing.lg,
    gap: spacing.xl,
  },
  hero: {
    alignItems: 'center',
    backgroundColor: colors.backgroundDeep,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    gap: spacing.sm,
    ...shadows.soft,
  },
  logoMark: {
    width: 76,
    height: 76,
    borderRadius: 22,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.borderStrong,
    marginBottom: spacing.xs,
  },
  logoMarkText: {
    color: colors.primary,
    fontSize: 34,
    fontWeight: '900',
  },
  logo: {
    color: colors.textStrong,
    fontSize: 34,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
  },
  signalRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  signal: {
    backgroundColor: colors.surface,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.primaryDark,
    fontSize: 12,
    fontWeight: '800',
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.lg,
    ...shadows.soft,
  },
  cardTitle: {
    color: colors.textStrong,
    fontSize: 22,
    fontWeight: '900',
  },
  cardSubtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
  error: {
    color: colors.danger,
    fontWeight: '800',
    backgroundColor: colors.dangerSoft,
    borderRadius: 8,
    padding: 10,
  },
});
