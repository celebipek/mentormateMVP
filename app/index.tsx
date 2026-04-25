import { Redirect } from 'expo-router';
import { useAppStore } from '../src/store/appStore';

export default function Index() {
  const isAuthenticated = useAppStore((state) => state.isAuthenticated);

  return <Redirect href={isAuthenticated ? '/(app)/(tabs)' : '/(auth)/login'} />;
}
