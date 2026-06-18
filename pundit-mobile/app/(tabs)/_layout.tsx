import { Redirect, Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { PoolProvider } from '../../components/pool-context';
import { useAuth } from '../../components/auth-context';
import { palette } from '../../theme';
import { fonts } from '../../theme/typography';

export default function TabsLayout() {
  const { session, loading } = useAuth();
  if (!loading && !session) return <Redirect href="/(auth)/login" />;

  return (
    <PoolProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarActiveTintColor: palette.coral,
          tabBarInactiveTintColor: palette.slate,
          tabBarStyle: {
            backgroundColor: palette.paper,
            borderTopColor: palette.ink,
            borderTopWidth: 1,
          },
          tabBarLabelStyle: { fontFamily: fonts.monoStrong, fontSize: 10, letterSpacing: 0.3 },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Matches',
            tabBarIcon: ({ color, size }) => <Ionicons name="football-outline" color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="rankings"
          options={{
            title: 'Rankings',
            tabBarIcon: ({ color, size }) => <Ionicons name="trophy-outline" color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="groups"
          options={{
            title: 'Groups',
            tabBarIcon: ({ color, size }) => <Ionicons name="grid-outline" color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="predictions"
          options={{
            title: 'Predictions',
            tabBarIcon: ({ color, size }) => <Ionicons name="create-outline" color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="more"
          options={{
            title: 'More',
            tabBarIcon: ({ color, size }) => <Ionicons name="ellipsis-horizontal" color={color} size={size} />,
          }}
        />
      </Tabs>
    </PoolProvider>
  );
}
