import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Avatar } from '../../../src/components/Avatar';
import { Badge } from '../../../src/components/Badge';
import { FormInput } from '../../../src/components/FormInput';
import { PrimaryButton } from '../../../src/components/PrimaryButton';
import { Screen } from '../../../src/components/Screen';
import { skills } from '../../../src/data/mock';
import { useAppStore } from '../../../src/store/appStore';
import { colors } from '../../../src/theme/colors';
import { shadows } from '../../../src/theme/shadows';
import { spacing } from '../../../src/theme/spacing';

export default function ProfileScreen() {
  const profile = useAppStore((state) => state.profile);
  const updateProfile = useAppStore((state) => state.updateProfile);
  const [draft, setDraft] = useState(profile);

  const toggleSkill = (skillId: string) => {
    const exists = draft.skills.some((skill) => skill.id === skillId);
    const nextSkill = skills.find((skill) => skill.id === skillId);
    if (!nextSkill) {
      return;
    }

    setDraft({
      ...draft,
      skills: exists
        ? draft.skills.filter((skill) => skill.id !== skillId)
        : [...draft.skills, nextSkill],
    });
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Avatar name={`${draft.firstName} ${draft.lastName}`} size={62} />
          <View style={styles.headerText}>
            <Text style={styles.title}>{draft.firstName} {draft.lastName}</Text>
            <Text style={styles.subtitle}>@{draft.nickname} - {draft.title}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Profil bilgileri</Text>
          <FormInput label="Ad" value={draft.firstName} onChangeText={(firstName) => setDraft({ ...draft, firstName })} />
          <FormInput label="Soyad" value={draft.lastName} onChangeText={(lastName) => setDraft({ ...draft, lastName })} />
          <FormInput label="Nickname" value={draft.nickname} onChangeText={(nickname) => setDraft({ ...draft, nickname })} />
          <FormInput label="Unvan" value={draft.title} onChangeText={(title) => setDraft({ ...draft, title })} />
          <FormInput label="Konum" value={draft.location} onChangeText={(location) => setDraft({ ...draft, location })} />
          <FormInput label="Kısa bio" value={draft.bio} onChangeText={(bio) => setDraft({ ...draft, bio })} multiline style={styles.textArea} />
          <PrimaryButton onPress={() => updateProfile(draft)}>Profili Kaydet</PrimaryButton>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardTitle}>Yetkinlikler</Text>
            <Badge>{draft.skills.length} seçili</Badge>
          </View>
          <Text style={styles.subtitle}>İlk seçtiğin yetkinlik konularda 1. yetkinlik olarak görünür.</Text>
          <View style={styles.skillWrap}>
            {skills.map((skill) => {
              const selected = draft.skills.some((item) => item.id === skill.id);
              return (
                <Pressable
                  key={skill.id}
                  onPress={() => toggleSkill(skill.id)}
                  style={({ pressed }) => [
                    styles.skillChip,
                    selected && styles.skillChipSelected,
                    pressed && styles.pressed,
                  ]}
                >
                  <Text style={[styles.skillText, selected && styles.skillTextSelected]}>{skill.name}</Text>
                </Pressable>
              );
            })}
          </View>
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
  header: {
    alignItems: 'center',
    backgroundColor: colors.backgroundDeep,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.lg,
    ...shadows.soft,
  },
  headerText: {
    flex: 1,
  },
  title: {
    color: colors.textStrong,
    fontSize: 25,
    fontWeight: '900',
  },
  subtitle: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 4,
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
  cardHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
  },
  cardTitle: {
    color: colors.textStrong,
    fontSize: 19,
    fontWeight: '900',
  },
  textArea: {
    minHeight: 92,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  skillWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  skillChip: {
    backgroundColor: colors.surface,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: 12,
    paddingVertical: 9,
  },
  skillChipSelected: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  skillText: {
    color: colors.primaryDark,
    fontSize: 13,
    fontWeight: '800',
  },
  skillTextSelected: {
    color: colors.surface,
  },
  pressed: {
    opacity: 0.78,
  },
});
