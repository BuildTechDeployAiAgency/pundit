import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { usePool } from '../../../components/pool-context';
import { colors, palette, spacing } from '../../../theme';
import { fonts, type } from '../../../theme/typography';

const ROUNDS = [
  { name: 'Round 1', detail: 'Seeds 6–16 vs 17–27 (reversed). Top 5 seeds get byes.' },
  { name: 'Round 2', detail: 'Bye holders enter vs Round 1 winners.' },
  { name: 'Quarter-finals', detail: 'Last 8 — draw by seed: 1v8, 2v7, 3v6, 4v5.' },
  { name: 'Semi-finals', detail: 'QF winners face off. +1.5pt qualifier bonus.' },
  { name: 'Final', detail: 'Two left. Highest cumulative points over the round lifts the cup.' },
];

export default function CupScreen() {
  const { comp, standings } = usePool();

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}>
      <View style={styles.banner}>
        <Text style={styles.bannerTitle}>The Cup</Text>
        <Text style={styles.bannerText}>
          A single-elimination knockout running alongside the main pool. All {comp.players.length} players are seeded
          by their Rankings total, then drawn into a bracket. Win your tie, advance. Lose, you're out.
        </Text>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={styles.label}>Top seeds (live)</Text>
        <View style={styles.table}>
          {standings.slice(0, 5).map((r, i) => (
            <View key={r.name} style={[styles.tr, i === 4 && styles.lastTr]}>
              <Text style={styles.seed}>SEED {i + 1}</Text>
              <Text style={styles.name} numberOfLines={1}>{r.name}</Text>
              <Text style={styles.pts}>{r.pts} pts · bye</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={styles.label}>Bracket rounds</Text>
        {ROUNDS.map((r) => (
          <View key={r.name} style={styles.round}>
            <Text style={styles.roundName}>{r.name}</Text>
            <Text style={styles.roundDetail}>{r.detail}</Text>
          </View>
        ))}
      </View>

      <Text style={styles.foot}>Full scoring and prizes are on the Cup Rules page.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  banner: { backgroundColor: palette.ink, padding: spacing.lg, gap: spacing.sm },
  bannerTitle: { fontFamily: fonts.display, fontSize: 28, color: palette.paper, letterSpacing: -0.6 },
  bannerText: { ...type.mono, fontSize: 12, color: 'rgba(242,237,228,0.75)', lineHeight: 18 },
  label: { ...type.overline, color: colors.textMuted },
  table: { borderWidth: 1, borderColor: palette.ink, backgroundColor: palette.white },
  tr: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, paddingVertical: 10, paddingHorizontal: spacing.md, borderBottomWidth: 1, borderBottomColor: palette.hairline },
  lastTr: { borderBottomWidth: 0 },
  seed: { ...type.mono, fontSize: 10, color: palette.coral, letterSpacing: 1, width: 56 },
  name: { ...type.bodyStrong, color: colors.text, flex: 1 },
  pts: { ...type.mono, fontSize: 11, color: colors.textMuted },
  round: { borderWidth: 1, borderColor: palette.hairline, backgroundColor: palette.white, padding: spacing.md, gap: 3 },
  roundName: { ...type.bodyStrong, color: colors.text },
  roundDetail: { ...type.mono, fontSize: 11, color: colors.textMuted, lineHeight: 16 },
  foot: { ...type.mono, fontSize: 11, color: colors.textSubtle, textAlign: 'center' },
});
