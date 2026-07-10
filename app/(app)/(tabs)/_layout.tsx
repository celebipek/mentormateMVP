import { Tabs } from 'expo-router';
import { Text, View } from 'react-native';
import { colors } from '../../../src/theme/colors';

const icons: Record<string, string> = {
  index: '⌂',
  messages: '□',
  requests: '✓',
  profile: '♙',
  settings: '⚙',
};

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: colors.surface,
        tabBarInactiveTintColor: '#8B8175',
        tabBarIcon: ({ focused, color }) => (
          <View
            style={{
              alignItems: 'center',
              backgroundColor: focused ? colors.textStrong : 'transparent',
              borderRadius: 14,
              height: 36,
              justifyContent: 'center',
              marginBottom: 2,
              width: 56,
            }}
          >
            <Text style={{ color, fontSize: 23, fontWeight: '700' }}>
              {icons[route.name] ?? '·'}
            </Text>
          </View>
        ),
        tabBarStyle: {
          backgroundColor: colors.surface,
          borderTopWidth: 0,
          elevation: 0,
          height: 82,
          paddingBottom: 10,
          paddingTop: 8,
          shadowOpacity: 0,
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
