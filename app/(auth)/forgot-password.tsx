import { router } from 'expo-router';
import { useState } from 'react';
import { Image, KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FormInput } from '../../src/components/FormInput';
import { PrimaryButton } from '../../src/components/PrimaryButton';
import { Screen } from '../../src/components/Screen';
import { useAppStore } from '../../src/store/appStore';
import { colors } from '../../src/theme/colors';
import { spacing } from '../../src/theme/spacing';

export default function ForgotPasswordScreen() {
  const [id, setId] = useState('');
  const requestPasswordReset = useAppStore((state) => state.requestPasswordReset);
  const loginError = useAppStore((state) => state.loginError);
  const authNotice = useAppStore((state) => state.authNotice);
  const clearAuthFeedback = useAppStore((state) => state.clearAuthFeedback);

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
          <Image
            source={require('../../assets/mmLogoTransparent.png')}
            resizeMode="contain"
            style={styles.logoImage}
          />

          <View style={styles.card}>
            <View>
              <Text style={styles.cardTitle}>Şifremi unuttum</Text>
              <Text style={styles.cardSubtitle}>Demo akışta kayıtlı ID kontrol edilir ve bilgilendirme gösterilir.</Text>
            </View>
            <FormInput label="Kullanıcı ID" autoCapitalize="none" value={id} onChangeText={setId} placeholder="nick" />
            {loginError ? <Text style={styles.error}>{loginError}</Text> : null}
            {authNotice ? <Text style={styles.notice}>{authNotice}</Text> : null}
            <PrimaryButton onPress={() => requestPasswordReset(id)}>Bağlantı oluştur</PrimaryButton>
            <Pressable
              onPress={() => {
                clearAuthFeedback();
                router.back();
              }}
              style={styles.centerLink}
            >
              <Text style={styles.linkText}>Girişe dön</Text>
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
    alignItems: 'center',
    justifyContent: 'center',
    padding: spacing.xl,
    paddingBottom: spacing.xxl,
    gap: spacing.md,
    backgroundColor: colors.background,
  },
  logoImage: {
    width: '78%',
    maxWidth: 270,
    height: 150,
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
  notice: {
    color: colors.success,
    fontWeight: '600',
    backgroundColor: colors.successSoft,
    borderRadius: 8,
    padding: 10,
  },
  centerLink: {
    alignItems: 'center',
  },
  linkText: {
    color: colors.primaryDark,
    fontSize: 14,
    fontWeight: '600',
  },
});
