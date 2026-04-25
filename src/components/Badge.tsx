import { ReactNode } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

type BadgeProps = {
  children: ReactNode;
  tone?: 'blue' | 'green' | 'plain';
};

export function Badge({ children, tone = 'blue' }: BadgeProps) {
  return (
    <View style={[styles.badge, styles[tone]]}>
      <Text style={[styles.text, tone === 'green' && styles.greenText, tone === 'plain' && styles.plainText]}>
        {children}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderWidth: 1,
  },
  blue: {
    backgroundColor: colors.primaryMist,
    borderColor: colors.border,
  },
  green: {
    backgroundColor: colors.successSoft,
    borderColor: '#C8EED7',
  },
  plain: {
    backgroundColor: colors.surface,
    borderColor: colors.border,
  },
  text: {
    color: colors.primaryDark,
    fontSize: 12,
    fontWeight: '800',
  },
  greenText: {
    color: colors.success,
  },
  plainText: {
    color: colors.muted,
  },
});
