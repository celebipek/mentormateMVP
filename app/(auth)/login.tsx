import { router } from 'expo-router';
import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, StyleSheet, Text, View } from 'react-native';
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
        <View style={styles.logoSection}>
          <Image
            source={require('../../assets/mmLogo.png')}
            resizeMode="contain"
            style={styles.logoImage}
          />
        </View>

        <View style={styles.card}>
          <View>
            <Text style={styles.cardTitle}>Giriş yap</Text>
            <Text style={styles.cardSubtitle}>Mentorluk akışına devam et.</Text>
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
    alignItems: 'center',
    padding: spacing.xl,
    gap: spacing.xl,
    backgroundColor: colors.background,
  },
  logoSection: {
    alignItems: 'center',
    width: '100%',
  },
  logoImage: {
    width: '82%',
    maxWidth: 300,
    height: 210,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.xl,
    gap: spacing.lg,
    width: '100%',
    maxWidth: 420,
    ...shadows.soft,
  },
  cardTitle: {
    color: colors.textStrong,
    fontSize: 24,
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
