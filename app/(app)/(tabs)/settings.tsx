import { router } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import { Avatar } from '../../../src/components/Avatar';
import { Badge } from '../../../src/components/Badge';
import { PrimaryButton } from '../../../src/components/PrimaryButton';
import { Screen } from '../../../src/components/Screen';
import { useAppStore } from '../../../src/store/appStore';
import { colors } from '../../../src/theme/colors';
import { shadows } from '../../../src/theme/shadows';
import { spacing } from '../../../src/theme/spacing';

export default function SettingsScreen() {
  const logout = useAppStore((state) => state.logout);
  const profile = useAppStore((state) => state.profile);
  const [pushEnabled, setPushEnabled] = useState(true);
  const [weeklyDigest, setWeeklyDigest] = useState(false);
  const [profileVisible, setProfileVisible] = useState(true);

  const handleLogout = () => {
    logout();
    router.replace('/(auth)/login');
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <Avatar name={`${profile.firstName} ${profile.lastName}`} size={56} />
            <View style={styles.headerText}>
              <Text style={styles.title}>Ayarlar</Text>
              <Text style={styles.subtitle}>Hesap, görünürlük ve bildirim tercihleri.</Text>
            </View>
          </View>
          <View style={styles.accountPill}>
            <Text style={styles.accountLabel}>Aktif hesap</Text>
            <Text style={styles.accountValue}>@{profile.nickname}</Text>
          </View>
        </View>

        <View style={styles.group}>
          <View style={styles.groupHeader}>
            <Text style={styles.groupTitle}>Bildirimler</Text>
            <Badge tone="plain">MVP</Badge>
          </View>
          <SettingRow
            title="Anlık bildirimler"
            description="Mentorluk isteği ve müzakere güncellemeleri"
            value={pushEnabled}
            onValueChange={setPushEnabled}
          />
          <SettingRow
            title="Haftalık özet"
            description="Öne çıkan konular ve profil etkileşimleri"
            value={weeklyDigest}
            onValueChange={setWeeklyDigest}
          />
        </View>

        <View style={styles.group}>
          <View style={styles.groupHeader}>
            <Text style={styles.groupTitle}>Gizlilik</Text>
            <Badge>Güvenli</Badge>
          </View>
          <SettingRow
            title="Profil görünürlüğü"
            description="Yetkinliklerin ve mentor kartın akışta görünsün"
            value={profileVisible}
            onValueChange={setProfileVisible}
          />
          <View style={styles.infoRow}>
            <Text style={styles.infoTitle}>Veri saklama</Text>
            <Text style={styles.infoText}>Kayıt ve oturum bilgileri MVP süresince yerel state içinde tutulur.</Text>
          </View>
        </View>

        <View style={styles.group}>
          <Text style={styles.groupTitle}>Uygulama</Text>
          <View style={styles.infoRow}>
            <Text style={styles.infoTitle}>Tema</Text>
            <Text style={styles.infoText}>Yumuşak açık mavi, sade kart yüzeyleri ve yüksek okunurluk.</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoTitle}>Sürüm</Text>
            <Text style={styles.infoText}>mentorMate MVP 1.0</Text>
          </View>
        </View>

        <PrimaryButton variant="danger" onPress={handleLogout}>Çıkış Yap</PrimaryButton>
      </ScrollView>
    </Screen>
  );
}

type SettingRowProps = {
  title: string;
  description: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
};

function SettingRow({ title, description, value, onValueChange }: SettingRowProps) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingText}>
        <Text style={styles.settingTitle}>{title}</Text>
        <Text style={styles.settingDescription}>{description}</Text>
      </View>
      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{ false: colors.border, true: colors.primarySoft }}
        thumbColor={value ? colors.primary : colors.surface}
        ios_backgroundColor={colors.border}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: spacing.lg,
    gap: spacing.lg,
    paddingBottom: spacing.xxl,
  },
  header: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: spacing.lg,
    gap: spacing.lg,
    ...shadows.soft,
  },
  headerTop: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
  },
  headerText: {
    flex: 1,
  },
  title: {
    color: colors.textStrong,
    fontSize: 30,
    fontWeight: '800',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.xs,
  },
  accountPill: {
    backgroundColor: colors.primaryMist,
    borderRadius: 8,
    padding: spacing.md,
  },
  accountLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  accountValue: {
    color: colors.primaryDark,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 3,
  },
  group: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.soft,
  },
  groupHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  groupTitle: {
    color: colors.textStrong,
    fontSize: 19,
    fontWeight: '800',
  },
  settingRow: {
    alignItems: 'center',
    backgroundColor: colors.background,
    borderRadius: 8,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    color: colors.textStrong,
    fontSize: 15,
    fontWeight: '800',
  },
  settingDescription: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 18,
    marginTop: 3,
  },
  infoRow: {
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: spacing.md,
    gap: spacing.xs,
  },
  infoTitle: {
    color: colors.textStrong,
    fontSize: 15,
    fontWeight: '800',
  },
  infoText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
  },
});
