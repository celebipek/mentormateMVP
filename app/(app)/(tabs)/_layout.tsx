import { Tabs } from 'expo-router';
import { Text } from 'react-native';
import { colors } from '../../../src/theme/colors';

const icons: Record<string, string> = {
  index: 'A',
  messages: 'M',
  requests: 'I',
  profile: 'P',
  settings: 'S',
};

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.muted,
        tabBarIcon: ({ focused, color }) => (
          <Text
            style={{
              color,
              backgroundColor: focused ? colors.primarySoft : 'transparent',
              borderRadius: 999,
              fontSize: 12,
              fontWeight: '900',
              minWidth: 30,
              overflow: 'hidden',
              paddingVertical: 5,
              textAlign: 'center',
            }}
          >
            {icons[route.name] ?? 'M'}
          </Text>
        ),
        tabBarStyle: {
          borderTopColor: colors.border,
          backgroundColor: colors.surface,
          height: 70,
          paddingBottom: 9,
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: '800',
        },
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Ana Sayfa' }} />
      <Tabs.Screen name="messages" options={{ title: 'Mesajlar' }} />
      <Tabs.Screen name="requests" options={{ title: 'İstekler' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profil' }} />
      <Tabs.Screen name="settings" options={{ title: 'Ayarlar' }} />
    </Tabs>
  );
}
