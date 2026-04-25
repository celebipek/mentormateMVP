import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';

type AvatarProps = {
  name: string;
  size?: number;
};

export function Avatar({ name, size = 42 }: AvatarProps) {
  const initials = name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <View style={[styles.avatar, { width: size, height: size, borderRadius: size / 2 }]}>
      <Text style={[styles.text, { fontSize: Math.max(13, size * 0.36) }]}>{initials}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.primarySoft,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  text: {
    color: colors.primaryDark,
    fontWeight: '900',
  },
});
