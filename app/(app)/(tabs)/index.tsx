import { Link } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Avatar } from '../../../src/components/Avatar';
import { PrimaryButton } from '../../../src/components/PrimaryButton';
import { Screen } from '../../../src/components/Screen';
import { useAppStore } from '../../../src/store/appStore';
import { colors } from '../../../src/theme/colors';
import { spacing } from '../../../src/theme/spacing';

const filters = ['Tümü', 'Kariyer', 'Yazılım', 'Psikoloji'];

export default function HomeScreen() {
  const topics = useAppStore((state) => state.topics);
  const profile = useAppStore((state) => state.profile);
  const toggleHelpful = useAppStore((state) => state.toggleHelpful);
  const requestMentorship = useAppStore((state) => state.requestMentorship);

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.topHandle} />

        <View style={styles.filterRow}>
          {filters.map((filter, index) => (
            <Pressable key={filter} style={[styles.filterChip, index === 0 && styles.filterChipActive]}>
              <Text style={[styles.filterText, index === 0 && styles.filterTextActive]}>{filter}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Topluluk konuları</Text>
          <View style={styles.livePill}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>Canlı</Text>
          </View>
        </View>

        <View style={styles.heroCard}>
          <View style={styles.heroTop}>
            <View>
              <Text style={styles.heroKicker}>Bugünkü odak</Text>
              <Text style={styles.heroTitle}>{profile.skills[0]?.name ?? 'Mentorluk'}</Text>
            </View>
            <Text style={styles.heroCount}>{topics.length} konu</Text>
          </View>
          <Text style={styles.heroText}>
            Sana uygun başlıkları incele, yorum yap ve hazır olduğunda mentorluk isteği gönder.
          </Text>
        </View>

        {topics.map((topic) => (
          <View key={topic.id} style={styles.topicCard}>
            <View style={styles.cardTopLine} />
            <View style={styles.authorRow}>
              <Avatar name={topic.authorName} size={42} />
              <View style={styles.authorText}>
                <Text style={styles.author}>{topic.authorName}</Text>
                <Text style={styles.nickname}>@{topic.authorNickname} · {topic.createdAt}</Text>
              </View>
              <View style={styles.skillPill}>
                <Text style={styles.skillText}>{topic.primarySkill}</Text>
              </View>
            </View>

            <Text style={styles.topicTitle}>{topic.title}</Text>
            <Text style={styles.topicBody}>{topic.body}</Text>

            <View style={styles.metricsRow}>
              <Text style={styles.metricText}>{topic.helpfulCount} faydalı</Text>
              <Text style={styles.metricText}>{topic.comments.length} yorum</Text>
              <Text style={styles.metricText}>{topic.mentorshipRequestCount} istek</Text>
            </View>

            <View style={styles.actions}>
              <Pressable
                onPress={() => toggleHelpful(topic.id)}
                style={[styles.actionButton, topic.isHelpful && styles.actionButtonActive]}
              >
                <Text style={[styles.actionText, topic.isHelpful && styles.actionTextActive]}>
                  👍 Faydalı
                </Text>
              </Pressable>
              <Link href={`/(app)/topic/${topic.id}`} asChild>
                <Pressable style={styles.actionButton}>
                  <Text style={styles.actionText}>💬 Yorum</Text>
                </Pressable>
              </Link>
              <Pressable
                onPress={() => requestMentorship(topic.id)}
                style={styles.mentorButton}
              >
                <Text style={styles.mentorButtonText}>{topic.hasRequestedMentorship ? 'İstek eklendi' : 'Mentor Al'}</Text>
              </Pressable>
            </View>
          </View>
        ))}

        <View style={styles.bottomCta}>
          <Text style={styles.bottomTitle}>Kendi konunu açmaya hazır mısın?</Text>
          <Text style={styles.bottomText}>Bir sonraki adımda konu oluşturma akışını ekleyebiliriz.</Text>
          <PrimaryButton onPress={() => undefined}>Konu oluştur</PrimaryButton>
        </View>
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
  topHandle: {
    alignSelf: 'center',
    backgroundColor: colors.textStrong,
    borderBottomLeftRadius: 999,
    borderBottomRightRadius: 999,
    height: 4,
    marginTop: -spacing.lg,
    width: '92%',
  },
  filterRow: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  filterChip: {
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: 18,
    paddingVertical: 12,
  },
  filterChipActive: {
    backgroundColor: colors.textStrong,
  },
  filterText: {
    color: colors.muted,
    fontSize: 14,
    fontWeight: '800',
  },
  filterTextActive: {
    color: colors.surface,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.xs,
  },
  sectionTitle: {
    color: colors.textStrong,
    fontSize: 22,
    fontWeight: '900',
  },
  livePill: {
    alignItems: 'center',
    backgroundColor: '#ECEAFF',
    borderRadius: 999,
    flexDirection: 'row',
    gap: 5,
    paddingHorizontal: 11,
    paddingVertical: 7,
  },
  liveDot: {
    backgroundColor: '#4965FF',
    borderRadius: 999,
    height: 6,
    width: 6,
  },
  liveText: {
    color: '#4965FF',
    fontSize: 12,
    fontWeight: '800',
  },
  heroCard: {
    backgroundColor: colors.textStrong,
    borderRadius: 24,
    padding: spacing.lg,
    gap: spacing.md,
  },
  heroTop: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  heroKicker: {
    color: '#B9DDF6',
    fontSize: 12,
    fontWeight: '800',
    textTransform: 'uppercase',
  },
  heroTitle: {
    color: colors.surface,
    fontSize: 24,
    fontWeight: '900',
    marginTop: 3,
  },
  heroCount: {
    color: '#B9DDF6',
    fontSize: 12,
    fontWeight: '800',
  },
  heroText: {
    color: '#D7E8F5',
    fontSize: 14,
    lineHeight: 21,
  },
  topicCard: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    overflow: 'hidden',
    padding: spacing.lg,
    gap: spacing.md,
  },
  cardTopLine: {
    backgroundColor: '#526BFF',
    height: 3,
    left: 0,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  authorRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.sm,
  },
  authorText: {
    flex: 1,
  },
  author: {
    color: colors.textStrong,
    fontSize: 16,
    fontWeight: '900',
  },
  nickname: {
    color: colors.muted,
    fontSize: 13,
    marginTop: 2,
  },
  skillPill: {
    backgroundColor: '#F1EEE8',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 7,
  },
  skillText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '900',
  },
  topicTitle: {
    color: colors.textStrong,
    fontSize: 20,
    fontWeight: '900',
    lineHeight: 27,
  },
  topicBody: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
  },
  metricsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
  },
  metricText: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  actionButton: {
    alignItems: 'center',
    backgroundColor: '#F4F1EC',
    borderRadius: 10,
    flex: 1,
    justifyContent: 'center',
    minHeight: 42,
    paddingHorizontal: spacing.sm,
  },
  actionButtonActive: {
    backgroundColor: colors.primarySoft,
  },
  actionText: {
    color: colors.textStrong,
    fontSize: 13,
    fontWeight: '800',
  },
  actionTextActive: {
    color: colors.primaryDark,
  },
  mentorButton: {
    alignItems: 'center',
    backgroundColor: colors.textStrong,
    borderRadius: 10,
    flex: 1,
    justifyContent: 'center',
    minHeight: 42,
    paddingHorizontal: spacing.sm,
  },
  mentorButtonText: {
    color: colors.surface,
    fontSize: 13,
    fontWeight: '900',
  },
  bottomCta: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    gap: spacing.md,
    padding: spacing.lg,
  },
  bottomTitle: {
    color: colors.textStrong,
    fontSize: 19,
    fontWeight: '900',
  },
  bottomText: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
  },
});
