import { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, ViewStyle } from 'react-native';
import { colors } from '../theme/colors';
import { shadows } from '../theme/shadows';

type PrimaryButtonProps = {
  children: ReactNode;
  onPress: () => void;
  variant?: 'primary' | 'soft' | 'outline' | 'ghost' | 'danger';
  style?: ViewStyle;
};

export function PrimaryButton({ children, onPress, variant = 'primary', style }: PrimaryButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        styles[variant],
        pressed && styles.pressed,
        style,
      ]}
    >
      <Text style={[styles.text, variant !== 'primary' && styles.textDark, variant === 'danger' && styles.textDanger]}>
        {children}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  primary: {
    backgroundColor: colors.primary,
    ...shadows.button,
  },
  soft: {
    backgroundColor: colors.primarySoft,
    borderColor: colors.border,
    borderWidth: 1,
  },
  outline: {
    backgroundColor: colors.surface,
    borderColor: colors.borderStrong,
    borderWidth: 1,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  danger: {
    backgroundColor: colors.dangerSoft,
    borderColor: '#FFD2D2',
    borderWidth: 1,
  },
  pressed: {
    opacity: 0.82,
    transform: [{ scale: 0.99 }],
  },
  text: {
    color: colors.surface,
    fontSize: 15,
    fontWeight: '800',
    textAlign: 'center',
  },
  textDark: {
    color: colors.primaryDark,
  },
  textDanger: {
    color: colors.danger,
  },
});
