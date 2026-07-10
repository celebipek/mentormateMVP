import { useMemo, useState } from 'react';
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

  const completion = useMemo(() => {
    const fields = [
      draft.firstName,
      draft.lastName,
      draft.nickname,
      draft.title,
      draft.location,
      draft.bio,
      draft.skills.length > 0 ? 'skills' : '',
    ];

    return Math.round((fields.filter(Boolean).length / fields.length) * 100);
  }, [draft]);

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
        <View style={styles.profileHero}>
          <View style={styles.profileTop}>
            <Avatar name={`${draft.firstName} ${draft.lastName}`} size={68} />
            <View style={styles.identity}>
              <Text style={styles.name}>{draft.firstName} {draft.lastName}</Text>
              <Text style={styles.handle}>@{draft.nickname}</Text>
              <Text style={styles.title}>{draft.title}</Text>
            </View>
          </View>

          <View style={styles.heroFooter}>
            <View style={styles.completionBox}>
              <Text style={styles.completionValue}>{completion}%</Text>
              <Text style={styles.completionLabel}>profil doluluğu</Text>
            </View>
            <View style={styles.heroMeta}>
              <Text style={styles.metaLabel}>Konum</Text>
              <Text style={styles.metaValue}>{draft.location}</Text>
            </View>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Profil bilgileri</Text>
          <Badge>{draft.skills.length} yetkinlik</Badge>
        </View>

        <View style={styles.card}>
          <View style={styles.twoColumn}>
            <FormInput label="Ad" value={draft.firstName} onChangeText={(firstName) => setDraft({ ...draft, firstName })} />
            <FormInput label="Soyad" value={draft.lastName} onChangeText={(lastName) => setDraft({ ...draft, lastName })} />
          </View>
          <FormInput label="Nickname" value={draft.nickname} onChangeText={(nickname) => setDraft({ ...draft, nickname })} />
          <FormInput label="Unvan" value={draft.title} onChangeText={(title) => setDraft({ ...draft, title })} />
          <FormInput label="Konum" value={draft.location} onChangeText={(location) => setDraft({ ...draft, location })} />
          <FormInput
            label="Kısa bio"
            value={draft.bio}
            onChangeText={(bio) => setDraft({ ...draft, bio })}
            multiline
            style={styles.textArea}
          />
          <PrimaryButton onPress={() => updateProfile(draft)}>Profili Kaydet</PrimaryButton>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View>
              <Text style={styles.cardTitle}>Yetkinlikler</Text>
              <Text style={styles.cardHint}>İlk seçtiğin yetkinlik konu kartlarında öne çıkar.</Text>
            </View>
          </View>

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
  profileHero: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: spacing.lg,
    gap: spacing.lg,
    ...shadows.soft,
  },
  profileTop: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
  },
  identity: {
    flex: 1,
  },
  name: {
    color: colors.textStrong,
    fontSize: 25,
    fontWeight: '800',
  },
  handle: {
    color: colors.primaryDark,
    fontSize: 13,
    fontWeight: '700',
    marginTop: 3,
  },
  title: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 20,
    marginTop: spacing.xs,
  },
  heroFooter: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  completionBox: {
    flex: 1,
    backgroundColor: colors.primaryMist,
    borderRadius: 8,
    padding: spacing.md,
  },
  completionValue: {
    color: colors.primaryDark,
    fontSize: 22,
    fontWeight: '800',
  },
  completionLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
    marginTop: 2,
  },
  heroMeta: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: 8,
    padding: spacing.md,
  },
  metaLabel: {
    color: colors.muted,
    fontSize: 12,
    fontWeight: '600',
  },
  metaValue: {
    color: colors.textStrong,
    fontSize: 16,
    fontWeight: '800',
    marginTop: 3,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  sectionTitle: {
    color: colors.textStrong,
    fontSize: 20,
    fontWeight: '800',
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 8,
    padding: spacing.lg,
    gap: spacing.md,
    ...shadows.soft,
  },
  twoColumn: {
    gap: spacing.md,
  },
  cardHeader: {
    gap: spacing.xs,
  },
  cardTitle: {
    color: colors.textStrong,
    fontSize: 19,
    fontWeight: '800',
  },
  cardHint: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 3,
  },
  textArea: {
    minHeight: 96,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
  skillWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  skillChip: {
    backgroundColor: colors.background,
    borderRadius: 999,
    paddingHorizontal: 13,
    paddingVertical: 10,
  },
  skillChipSelected: {
    backgroundColor: colors.primary,
  },
  skillText: {
    color: colors.primaryDark,
    fontSize: 13,
    fontWeight: '700',
  },
  skillTextSelected: {
    color: colors.surface,
  },
  pressed: {
    opacity: 0.8,
  },
});
