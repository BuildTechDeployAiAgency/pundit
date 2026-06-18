import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../components/auth-context';
import { palette, radii, spacing } from '../../theme';
import { fonts, type } from '../../theme/typography';

type Mode = 'signin' | 'signup';

export default function LoginScreen() {
  const { signIn, signUp } = useAuth();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [mode, setMode] = useState<Mode>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async () => {
    setError(null);
    if (!email.trim() || !password) {
      setError('Email and password required.');
      return;
    }
    if (mode === 'signup' && !name.trim()) {
      setError('Pick a name — it shows on the board.');
      return;
    }
    setBusy(true);
    try {
      if (mode === 'signin') await signIn(email, password);
      else await signUp(email, password, name);
      router.replace('/(tabs)');
    } catch (e: any) {
      setError(e?.message ?? 'Something went wrong.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.fill}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        style={styles.fill}
        contentContainerStyle={[styles.scroll, { paddingTop: insets.top + spacing.xxl }]}
        keyboardShouldPersistTaps="handled"
      >
        {/* Brand mark */}
        <View style={styles.brand}>
          <View style={styles.dot}>
            <Text style={styles.dotText}>P</Text>
          </View>
          <Text style={styles.wordmark}>Pundit</Text>
        </View>

        <View style={styles.eyebrow}>
          <View style={styles.pip} />
          <Text style={styles.eyebrowText}>On the record · since kickoff</Text>
        </View>
        <Text style={styles.headline}>
          Put your opinion{'\n'}
          <Text style={styles.headlineHl}>on the record.</Text>
        </Text>

        {/* Form card — paper slip on the chalkboard */}
        <View style={styles.card}>
          <View style={styles.tabs}>
            <Pressable
              style={[styles.tab, mode === 'signin' && styles.tabOn]}
              onPress={() => { setMode('signin'); setError(null); }}
            >
              <Text style={[styles.tabText, mode === 'signin' && styles.tabTextOn]}>Sign in</Text>
            </Pressable>
            <Pressable
              style={[styles.tab, mode === 'signup' && styles.tabOn]}
              onPress={() => { setMode('signup'); setError(null); }}
            >
              <Text style={[styles.tabText, mode === 'signup' && styles.tabTextOn]}>Create account</Text>
            </Pressable>
          </View>

          {mode === 'signup' && (
            <Field
              label="Name on the board"
              value={name}
              onChangeText={setName}
              placeholder="e.g. Diogo"
              autoCapitalize="words"
            />
          )}
          <Field
            label="Email"
            value={email}
            onChangeText={setEmail}
            placeholder="you@email.com"
            keyboardType="email-address"
            autoCapitalize="none"
            autoComplete="email"
          />
          <Field
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
          />

          {error && <Text style={styles.error}>{error}</Text>}

          <Pressable style={[styles.cta, busy && styles.ctaBusy]} onPress={submit} disabled={busy}>
            {busy ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.ctaText}>
                {mode === 'signin' ? 'Sign in →' : 'Start calling →'}
              </Text>
            )}
          </Pressable>
        </View>

        <Text style={styles.foot}>A pool is data, not code. No take-backs.</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

function Field({
  label,
  ...props
}: { label: string } & React.ComponentProps<typeof TextInput>) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <TextInput
        {...props}
        style={styles.input}
        placeholderTextColor={palette.slateSoft}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1, backgroundColor: palette.ink },
  scroll: { paddingHorizontal: spacing.xl, paddingBottom: spacing.xxl, gap: spacing.lg },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  dot: {
    width: 30, height: 30, backgroundColor: palette.coral,
    alignItems: 'center', justifyContent: 'center', transform: [{ rotate: '-4deg' }],
  },
  dotText: { fontFamily: fonts.monoStrong, color: '#fff', fontSize: 16 },
  wordmark: { fontFamily: fonts.display, color: palette.paper, fontSize: 22, letterSpacing: -0.5 },
  eyebrow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: spacing.md },
  pip: { width: 7, height: 7, borderRadius: 4, backgroundColor: palette.coral },
  eyebrowText: { fontFamily: fonts.monoStrong, fontSize: 11, letterSpacing: 1.4, textTransform: 'uppercase', color: 'rgba(242,237,228,0.62)' },
  headline: { fontFamily: fonts.display, fontSize: 38, lineHeight: 40, letterSpacing: -1, color: palette.paper },
  headlineHl: { color: palette.coral },
  card: {
    backgroundColor: palette.paper, borderWidth: 1, borderColor: '#000',
    padding: spacing.lg, gap: spacing.md, marginTop: spacing.sm,
  },
  tabs: { flexDirection: 'row', borderWidth: 1, borderColor: palette.hairline },
  tab: { flex: 1, paddingVertical: spacing.sm, alignItems: 'center', backgroundColor: 'transparent' },
  tabOn: { backgroundColor: palette.ink },
  tabText: { fontFamily: fonts.monoStrong, fontSize: 12, color: palette.slate, letterSpacing: 0.5 },
  tabTextOn: { color: palette.paper },
  field: { gap: 5 },
  fieldLabel: { fontFamily: fonts.monoStrong, fontSize: 10, letterSpacing: 1.3, textTransform: 'uppercase', color: palette.slate },
  input: {
    borderWidth: 1, borderColor: palette.ink, backgroundColor: '#fff',
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
    fontFamily: fonts.mono, fontSize: 15, color: palette.ink,
  },
  error: { fontFamily: fonts.mono, fontSize: 12, color: palette.coral },
  cta: {
    backgroundColor: palette.coral, paddingVertical: 15, alignItems: 'center',
    marginTop: spacing.xs,
  },
  ctaBusy: { opacity: 0.7 },
  ctaText: { fontFamily: fonts.monoStrong, fontSize: 14, color: '#fff', letterSpacing: 0.3 },
  foot: { fontFamily: fonts.mono, fontSize: 12, color: 'rgba(242,237,228,0.55)', textAlign: 'center' },
});
