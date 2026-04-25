import { router, useLocalSearchParams } from 'expo-router';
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

export default function RequestDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const request = useAppStore((state) => state.mentorshipRequests.find((item) => item.id === id));
  const updateMentorshipRequest = useAppStore((state) => state.updateMentorshipRequest);
  const [packageTopic, setPackageTopic] = useState(request?.packageTopic ?? '');
  const [feeRange, setFeeRange] = useState(request?.feeRange ?? '');
  const [duration, setDuration] = useState(request?.duration ?? '');
  const [schedule, setSchedule] = useState(request?.schedule ?? '');
  const [meetingType, setMeetingType] = useState(request?.meetingType ?? '');

  if (!request) {
    return (
      <Screen>
        <View style={styles.center}>
          <Text style={styles.title}>İstek bulunamadı.</Text>
        </View>
      </Screen>
    );
  }

  const save = () => {
    updateMentorshipRequest({
      ...request,
      packageTopic,
      feeRange,
      duration,
      schedule,
      meetingType,
      status: 'Müzakere',
    });
    router.back();
  };

  return (
    <Screen>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.card}>
          <View style={styles.row}>
            <Avatar name={request.requesterName} />
            <View style={styles.rowText}>
              <Text style={styles.title}>Müzakere Paketi</Text>
              <Text style={styles.meta}>{request.requesterName} - {request.requesterTitle}</Text>
            </View>
            <Badge>{request.status}</Badge>
          </View>
          <Text style={styles.body}>{request.requesterNote}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Paket bilgileri</Text>
          <FormInput label="Mentorluk konusu" value={packageTopic} onChangeText={setPackageTopic} multiline style={styles.textArea} />
          <FormInput label="Ücret aralığı" value={feeRange} onChangeText={setFeeRange} />
          <FormInput label="Paket süresi" value={duration} onChangeText={setDuration} />
          <FormInput label="Görüşme zamanı" value={schedule} onChangeText={setSchedule} multiline style={styles.textArea} />
          <FormInput label="Görüşme tipi" value={meetingType} onChangeText={setMeetingType} />
          <PrimaryButton onPress={save}>Müzakereyi Kaydet</PrimaryButton>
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
  title: {
    color: colors.textStrong,
    fontSize: 22,
    fontWeight: '900',
  },
  sectionTitle: {
    color: colors.textStrong,
    fontSize: 19,
    fontWeight: '900',
  },
  meta: {
    color: colors.primaryDark,
    fontSize: 13,
    fontWeight: '800',
    marginTop: 3,
  },
  body: {
    color: colors.muted,
    fontSize: 15,
    lineHeight: 23,
  },
  textArea: {
    minHeight: 92,
    textAlignVertical: 'top',
    paddingTop: 12,
  },
});
