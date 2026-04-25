import { StyleSheet, Text, View } from 'react-native';
import { Badge } from '../../../src/components/Badge';
import { Screen } from '../../../src/components/Screen';
import { colors } from '../../../src/theme/colors';
import { shadows } from '../../../src/theme/shadows';
import { spacing } from '../../../src/theme/spacing';

export default function MessagesScreen() {
  return (
    <Screen>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>Mesajlar</Text>
          <Text style={styles.subtitle}>Mentorluk görüşmeleri kabul edildiğinde konuşmalar burada toplanacak.</Text>
        </View>
        <View style={styles.card}>
          <Badge>Yakında aktifleşecek</Badge>
          <Text style={styles.cardTitle}>Henüz aktif mesaj yok</Text>
          <Text style={styles.body}>
            Müzakere tamamlandığında görüşme öncesi notlar, paket detayları ve hızlı mesajlaşma bu ekranda görünecek.
          </Text>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    padding: spacing.lg,
    gap: spacing.lg,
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
  cardTitle: {
    color: colors.textStrong,
    fontSize: 19,
    fontWeight: '900',
  },
  body: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
  },
});
