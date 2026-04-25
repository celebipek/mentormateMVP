import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { PrimaryButton } from '../../../src/components/PrimaryButton';
import { Screen } from '../../../src/components/Screen';
import { useAppStore } from '../../../src/store/appStore';
import { colors } from '../../../src/theme/colors';
import { shadows } from '../../../src/theme/shadows';
import { spacing } from '../../../src/theme/spacing';

export default function SettingsScreen() {
  const logout = useAppStore((state) => state.logout);

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/login');
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Ayarlar</Text>
          <Text style={styles.subtitle}>Hesap, bildirim ve uygulama tercihlerini buradan yöneteceksin.</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.itemTitle}>Hesap güvenliği</Text>
          <Text style={styles.body}>Oturum, cihazlar ve güvenlik ayarları sonraki iterasyonda detaylanacak.</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.itemTitle}>Bildirimler</Text>
          <Text style={styles.body}>Mentorluk isteği, mesaj ve müzakere güncellemeleri için ayrı tercihler eklenecek.</Text>
        </View>
        <View style={styles.card}>
          <Text style={styles.itemTitle}>Uygulama görünümü</Text>
          <Text style={styles.body}>MentorMate şu an yumuşak açık mavi tema ile çalışıyor.</Text>
        </View>

        <PrimaryButton variant="danger" onPress={handleLogout}>Çıkış Yap</PrimaryButton>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    backgroundColor: colors.backgroundDeep,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    ...shadows.soft,
  },
  title: {
    color: colors.textStrong,
    fontSize: 30,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 6,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.sm,
    ...shadows.soft,
  },
  itemTitle: {
    color: colors.textStrong,
    fontSize: 17,
    fontWeight: '900',
  },
  body: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
  },
});
