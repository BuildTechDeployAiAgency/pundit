import { useState } from 'react';
import { Alert, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useAuth } from '../../../components/auth-context';
import { usePool } from '../../../components/pool-context';
import { colors, palette, spacing } from '../../../theme';
import { fonts, type } from '../../../theme/typography';

export default function AccountScreen() {
  const { session, displayName, signOut } = useAuth();
  const { comp, you, youName } = usePool();
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  const doSignOut = async () => {
    setBusy(true);
    await signOut();
    router.replace('/(auth)/login');
  };

  const confirmSignOut = () => {
    if (Platform.OS === 'web') return doSignOut();
    Alert.alert('Sign out?', 'You can sign back in any time.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign out', style: 'destructive', onPress: doSignOut },
    ]);
  };

  const matched = you && you.name.toLowerCase() === (displayName ?? '').toLowerCase();

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}>
      <View style={styles.idCard}>
        <Text style={styles.idName}>{displayName ?? 'Pundit'}</Text>
        <Text style={styles.idEmail}>{session?.user.email}</Text>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={styles.label}>Pool</Text>
        <View style={styles.card}>
          <Row k="Pool" v={comp.meta.name} />
          <Row k="Sport" v={comp.meta.sport} />
          <Row k="Players" v={String(comp.players.length)} />
          <Row k="You on the board" v={matched ? `${youName} · #${you?.rank}` : `${youName} (demo)`} last />
        </View>
        {!matched && (
          <Text style={styles.note}>
            Your name doesn't match a roster slot yet, so you're viewing as “{youName}”. Per-member roster mapping
            lands with the multi-tenant join flow.
          </Text>
        )}
      </View>

      <Pressable style={[styles.signout, busy && { opacity: 0.6 }]} onPress={confirmSignOut} disabled={busy}>
        <Text style={styles.signoutText}>Sign out</Text>
      </Pressable>
    </ScrollView>
  );
}

function Row({ k, v, last }: { k: string; v: string; last?: boolean }) {
  return (
    <View style={[styles.row, last && { borderBottomWidth: 0 }]}>
      <Text style={styles.k}>{k}</Text>
      <Text style={styles.v} numberOfLines={1}>{v}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  idCard: { backgroundColor: palette.ink, padding: spacing.lg, gap: 4 },
  idName: { fontFamily: fonts.display, fontSize: 26, color: palette.paper, letterSpacing: -0.5 },
  idEmail: { ...type.mono, fontSize: 12, color: 'rgba(242,237,228,0.65)' },
  label: { ...type.overline, color: colors.textMuted },
  card: { borderWidth: 1, borderColor: palette.ink, backgroundColor: palette.white },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.md, borderBottomWidth: 1, borderBottomColor: palette.hairline, gap: spacing.md },
  k: { ...type.body, color: colors.textMuted },
  v: { ...type.monoStrong, color: colors.text, flexShrink: 1, textAlign: 'right' },
  note: { ...type.mono, fontSize: 11, color: colors.textSubtle, lineHeight: 16 },
  signout: { borderWidth: 1, borderColor: palette.coral, paddingVertical: 14, alignItems: 'center' },
  signoutText: { ...type.monoStrong, color: palette.coral, fontSize: 14 },
});
