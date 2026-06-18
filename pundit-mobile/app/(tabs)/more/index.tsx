import { ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { usePool } from '../../../components/pool-context';
import { ScreenHeader } from '../../../components/ui';
import { colors, palette, spacing } from '../../../theme';
import { fonts, type } from '../../../theme/typography';

const ITEMS = [
  { href: '/(tabs)/more/rules', icon: 'reader-outline', title: 'Rules', desc: 'Scoring, bonuses & the prize pot' },
  { href: '/(tabs)/more/simulator', icon: 'flask-outline', title: 'Simulator', desc: 'What-if: set results, see the board move' },
  { href: '/(tabs)/more/cup', icon: 'git-network-outline', title: 'The Cup', desc: 'Single-elimination knockout bracket' },
  { href: '/(tabs)/more/cup-rules', icon: 'document-text-outline', title: 'Cup Rules', desc: 'How the bracket & cup prize work' },
  { href: '/(tabs)/more/account', icon: 'person-outline', title: 'Account', desc: 'Your profile & sign out' },
] as const;

export default function MoreMenu() {
  const { comp } = usePool();
  const insets = useSafeAreaInsets();

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, gap: spacing.lg }}
    >
      <ScreenHeader label={comp.meta.name} title="More" sub="Everything else in the pool" />

      <View style={{ gap: spacing.sm }}>
        {ITEMS.map((it) => (
          <Link key={it.href} href={it.href} asChild>
            <Pressable style={styles.row}>
              <View style={styles.iconBox}>
                <Ionicons name={it.icon as any} size={18} color={palette.paper} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{it.title}</Text>
                <Text style={styles.desc}>{it.desc}</Text>
              </View>
              <Ionicons name="chevron-forward" size={18} color={palette.slate} />
            </Pressable>
          </Link>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
    backgroundColor: palette.white, borderWidth: 1, borderColor: palette.hairline,
    paddingHorizontal: spacing.md, paddingVertical: spacing.md,
  },
  iconBox: { width: 36, height: 36, backgroundColor: palette.ink, alignItems: 'center', justifyContent: 'center' },
  title: { ...type.bodyStrong, color: colors.text },
  desc: { ...type.mono, fontSize: 11, color: colors.textMuted, marginTop: 2 },
});
