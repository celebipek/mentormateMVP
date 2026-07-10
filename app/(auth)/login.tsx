import { router } from 'expo-router';
import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FormInput } from '../../src/components/FormInput';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { Screen } from '../../src/components/Screen';
import { useAppStore } from '../../src/store/appStore';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';

export default function LoginScreen() {
  const [id, setId] = useState('');
  const [password, setPassword] = useState('');
  const login = useAppStore((state) => state.login);
  const continueWithGoogle = useAppStore((state) => state.continueWithGoogle);
  const loginError = useAppStore((state) => state.loginError);
  const clearAuthFeedback = useAppStore((state) => state.clearAuthFeedback);

  const handleLogin = () => {
    if (login(id, password)) {
      router.replace('/(app)/(tabs)');
    }
  };

  const handleGoogleLogin = () => {
    continueWithGoogle();
    router.replace('/(app)/(tabs)');
  };

  return (
    <Screen>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 8 : 0}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoSection}>
            <Image
              source={require('../../assets/mmLogoTransparent.png')}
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
            <PrimaryButton style={styles.authButton} onPress={handleLogin}>Giriş Yap</PrimaryButton>
            <Pressable
            onPress={handleGoogleLogin}
            style={({ pressed }) => [styles.authButton, styles.googleButton, pressed && styles.pressed]}
          >
              <Image
                source={require('../../assets/google-icon.png')}
                resizeMode="contain"
                style={styles.googleIcon}
              />
              <Text style={styles.googleText}>Google ile devam et</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                clearAuthFeedback();
                router.push('/(auth)/register');
              }}
              style={({ pressed }) => [styles.authButton, styles.secondaryButton, pressed && styles.pressed]}
            >
              <Text style={styles.secondaryText}>Kayıt ol</Text>
            </Pressable>
            <Pressable
              onPress={() => {
                clearAuthFeedback();
                router.push('/(auth)/forgot-password');
              }}
              style={styles.forgotLink}
            >
              <Text style={styles.linkText}>Şifremi unuttum</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  keyboardView: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
    gap: spacing.lg,
    backgroundColor: colors.background,
  },
  logoSection: {
    alignItems: 'center',
    width: '100%',
  },
  logoImage: {
    width: '94%',
    maxWidth: 370,
    height: 270,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: 8,
    padding: spacing.xl,
    gap: spacing.lg,
    width: '100%',
    maxWidth: 420,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.05,
    shadowRadius: 28,
    elevation: 0,
  },
  cardTitle: {
    color: colors.textStrong,
    fontSize: 25,
    fontWeight: '700',
  },
  cardSubtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: 4,
  },
  error: {
    color: colors.danger,
    fontWeight: '600',
    backgroundColor: colors.dangerSoft,
    borderRadius: 8,
    padding: 10,
  },
  authButton: {
    width: '100%',
  },
  googleButton: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 999,
    flexDirection: 'row',
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 18,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.03,
    shadowRadius: 14,
    elevation: 0,
  },
  googleIcon: {
    height: 24,
    left: 16,
    position: 'absolute',
    width: 24,
  },
  googleText: {
    color: colors.textStrong,
    fontSize: 15,
    fontWeight: '600',
  },
  secondaryButton: {
    alignItems: 'center',
    backgroundColor: 'rgba(221,243,255,0.95)',
    borderRadius: 999,
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: 18,
  },
  secondaryText: {
    color: colors.primaryDark,
    fontSize: 15,
    fontWeight: '600',
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  forgotLink: {
    alignItems: 'center',
    paddingTop: spacing.xs,
  },
  linkText: {
    color: colors.primaryDark,
    fontSize: 14,
    fontWeight: '600',
  },
});
