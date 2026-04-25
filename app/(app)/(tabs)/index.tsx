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

export default function HomeScreen() {
  const topics = useAppStore((state) => state.topics);
  const profile = useAppStore((state) => state.profile);
  const toggleHelpful = useAppStore((state) => state.toggleHelpful);
  const requestMentorship = useAppStore((state) => state.requestMentorship);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          <View>
            <Text style={styles.eyebrow}>Bugünün akışı</Text>
            <Text style={styles.brand}>MentorMate</Text>
            <Text style={styles.headerText}>
              Merhaba {profile.nickname}. Deneyim paylaşımlarını keşfet, yorum yap ve doğru mentorluk paketini başlat.
            </Text>
          </View>
          <View style={styles.heroStats}>
            <View style={styles.heroStat}>
              <Text style={styles.heroNumber}>{topics.length}</Text>
              <Text style={styles.heroLabel}>konu</Text>
            </View>
            <View style={styles.heroStat}>
              <Text style={styles.heroNumber}>
                {topics.reduce((total, topic) => total + topic.mentorshipRequestCount, 0)}
              </Text>
              <Text style={styles.heroLabel}>istek</Text>
            </View>
          </View>
        </View>

        {topics.map((topic) => (
          <View key={topic.id} style={styles.card}>
            <View style={styles.authorRow}>
              <View style={styles.authorInfo}>
                <Avatar name={topic.authorName} />
                <View style={styles.authorText}>
                  <Text style={styles.author}>{topic.authorName}</Text>
                  <Text style={styles.nickname}>@{topic.authorNickname}</Text>
                </View>
              </View>
              <Text style={styles.time}>{topic.createdAt}</Text>
            </View>

            <Badge>1. yetkinlik: {topic.primarySkill}</Badge>
            <Text style={styles.title}>{topic.title}</Text>
            <Text style={styles.body}>{topic.body}</Text>

            <View style={styles.statsRow}>
              <Badge tone={topic.isHelpful ? 'green' : 'blue'}>{topic.helpfulCount} faydalı</Badge>
              <Badge tone="plain">{topic.comments.length} yorum</Badge>
              <Badge tone="plain">{topic.mentorshipRequestCount} mentorluk isteği</Badge>
            </View>

            <View style={styles.actions}>
              <PrimaryButton
                variant={topic.isHelpful ? 'primary' : 'soft'}
                onPress={() => toggleHelpful(topic.id)}
                style={styles.actionButton}
              >
                Faydalı buldum
              </PrimaryButton>
              <Link href={`/(app)/topic/${topic.id}`} asChild>
                <PrimaryButton variant="outline" onPress={() => undefined} style={styles.actionButton}>
                  Yorum yap
                </PrimaryButton>
              </Link>
            </View>
            <PrimaryButton
              variant={topic.hasRequestedMentorship ? 'outline' : 'primary'}
              onPress={() => requestMentorship(topic.id)}
            >
              {topic.hasRequestedMentorship ? 'İstek eklendi' : 'Mentorluk almak istiyorum'}
            </PrimaryButton>
          </View>
        ))}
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
  hero: {
    backgroundColor: colors.backgroundDeep,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.lg,
    gap: spacing.lg,
    ...shadows.soft,
  },
  eyebrow: {
    color: colors.primaryDark,
    fontSize: 12,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  brand: {
    color: colors.textStrong,
    fontSize: 32,
    fontWeight: '900',
    marginTop: 2,
  },
  headerText: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 22,
    marginTop: 6,
  },
  heroStats: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  heroStat: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
  },
  heroNumber: {
    color: colors.primaryDark,
    fontSize: 22,
    fontWeight: '900',
  },
  heroLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 2,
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
  authorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  authorInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  authorText: {
    flex: 1,
  },
  author: {
    color: colors.textStrong,
    fontSize: 15,
    fontWeight: '900',
  },
  nickname: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
    marginTop: 2,
  },
  time: {
    color: colors.mutedSoft,
    fontSize: 12,
    fontWeight: '800',
  },
  title: {
    color: colors.textStrong,
    fontSize: 20,
    fontWeight: '900',
    lineHeight: 27,
  },
  body: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
  },
  statsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    flex: 1,
  },
});
