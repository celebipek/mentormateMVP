import { Link } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Avatar } from '../../../src/components/Avatar';
import { Badge } from '../../../src/components/Badge';
import { PrimaryButton } from '../../../src/components/PrimaryButton';
import { Screen } from '../../../src/components/Screen';
import { useAppStore } from '../../../src/store/appStore';
import { colors } from '../../../src/theme/colors';
import { shadows } from '../../../src/theme/shadows';
import { spacing } from '../../../src/theme/spacing';

export default function RequestsScreen() {
  const requests = useAppStore((state) => state.mentorshipRequests);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>Mentorluk İstekleri</Text>
          <Text style={styles.subtitle}>Talep eden kişiler, konu kapsamı ve müzakere paketleri burada yönetilir.</Text>
        </View>

        {requests.length === 0 ? (
          <View style={styles.card}>
            <Badge>Henüz boş</Badge>
            <Text style={styles.cardTitle}>İlk istek ana sayfadan gelecek</Text>
            <Text style={styles.body}>
              Bir konuda "Mentorluk almak istiyorum" dediğinde kişi bilgileri ve paket müzakere formu burada açılır.
            </Text>
          </View>
        ) : (
          requests.map((request) => (
            <View key={request.id} style={styles.card}>
              <View style={styles.row}>
                <Avatar name={request.requesterName} />
                <View style={styles.rowText}>
                  <Text style={styles.cardTitle}>{request.requesterName}</Text>
                  <Text style={styles.meta}>{request.requesterTitle}</Text>
                </View>
                <Badge tone={request.status === 'Yeni' ? 'blue' : 'green'}>{request.status}</Badge>
              </View>
              <Text style={styles.body}>{request.packageTopic}</Text>
              <Link href={`/(app)/request/${request.id}`} asChild>
                <PrimaryButton variant="primary" onPress={() => undefined}>Müzakere formunu aç</PrimaryButton>
              </Link>
            </View>
          ))
        )}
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
    gap: spacing.md,
    ...shadows.soft,
  },
  row: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  rowText: {
    flex: 1,
  },
  cardTitle: {
    color: colors.textStrong,
    fontSize: 18,
    fontWeight: '900',
  },
  meta: {
    color: colors.primaryDark,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 2,
  },
  body: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
  },
});
