import { Redirect, Stack } from 'expo-router';
import { useAuth } from '../../components/auth-context';

export default function AuthLayout() {
  const { session, loading } = useAuth();
  // Already signed in? Skip the gate.
  if (!loading && session) return <Redirect href="/(tabs)" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
