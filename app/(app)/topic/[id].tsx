import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Avatar } from '../../../src/components/Avatar';
import { Badge } from '../../../src/components/Badge';
import { FormInput } from '../../../src/components/FormInput';
import { PrimaryButton } from '../../../src/components/PrimaryButton';
import { Screen } from '../../../src/components/Screen';
import { useAppStore } from '../../../src/store/appStore';
import { colors } from '../../../src/theme/colors';
import { shadows } from '../../../src/theme/shadows';
import { spacing } from '../../../src/theme/spacing';

export default function TopicDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const [comment, setComment] = useState('');
  const topic = useAppStore((state) => state.topics.find((item) => item.id === id));
  const addComment = useAppStore((state) => state.addComment);

  if (!topic) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={styles.title}>Konu bulunamadı.</Text>
        </View>
      </Screen>
    );
  }

  const handleAddComment = () => {
    addComment(topic.id, comment);
    setComment('');
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.row}>
            <Avatar name={topic.authorName} />
            <View style={styles.rowText}>
              <Text style={styles.author}>{topic.authorName}</Text>
              <Text style={styles.nickname}>@{topic.authorNickname}</Text>
            </View>
            <Text style={styles.time}>{topic.createdAt}</Text>
          </View>
          <Badge>1. yetkinlik: {topic.primarySkill}</Badge>
          <Text style={styles.title}>{topic.title}</Text>
          <Text style={styles.body}>{topic.body}</Text>
        </View>

        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Yorumlar</Text>
            <Badge tone="plain">{topic.comments.length}</Badge>
          </View>
          {topic.comments.length === 0 ? (
            <Text style={styles.empty}>Bu konuya ilk yorumu sen yap.</Text>
          ) : (
            topic.comments.map((item) => (
              <View key={item.id} style={styles.comment}>
                <Text style={styles.commentAuthor}>{item.authorName}</Text>
                <Text style={styles.body}>{item.body}</Text>
                <Text style={styles.time}>{item.createdAt}</Text>
              </View>
            ))
          )}
          <FormInput
            label="Yorumun"
            value={comment}
            onChangeText={setComment}
            placeholder="Düşünceni yaz"
            multiline
            style={styles.commentInput}
          />
          <PrimaryButton onPress={handleAddComment}>Yorumu Gönder</PrimaryButton>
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
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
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
  title: {
    color: colors.textStrong,
    fontSize: 23,
    fontWeight: '900',
    lineHeight: 30,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    color: colors.textStrong,
    fontSize: 19,
    fontWeight: '900',
  },
  body: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
  },
  empty: {
    color: colors.muted,
    fontSize: 15,
  },
  comment: {
    backgroundColor: colors.primaryMist,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing.md,
    gap: spacing.xs,
  },
  commentAuthor: {
    color: colors.textStrong,
    fontWeight: '900',
  },
  time: {
    color: colors.mutedSoft,
    fontSize: 12,
    fontWeight: '800',
  },
  commentInput: {
    minHeight: 96,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
});
