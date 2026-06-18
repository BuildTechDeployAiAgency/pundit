import { Stack } from 'expo-router';
import { palette } from '../../../theme';
import { fonts } from '../../../theme/typography';

export default function MoreLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: palette.ink },
        headerTintColor: palette.paper,
        headerTitleStyle: { fontFamily: fonts.displayBold, fontSize: 18, color: palette.paper },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: palette.paper },
      }}
    >
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="rules" options={{ title: 'Rules' }} />
      <Stack.Screen name="simulator" options={{ title: 'Simulator' }} />
      <Stack.Screen name="cup" options={{ title: 'The Cup' }} />
      <Stack.Screen name="cup-rules" options={{ title: 'Cup Rules' }} />
      <Stack.Screen name="account" options={{ title: 'Account' }} />
    </Stack>
  );
}
