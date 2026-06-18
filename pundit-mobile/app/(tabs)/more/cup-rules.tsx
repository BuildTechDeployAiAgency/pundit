import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, palette, spacing } from '../../../theme';
import { fonts, type } from '../../../theme/typography';

const PRIZES = [
  { label: 'Cup winner', value: '$750' },
  { label: 'Cup finalist', value: '$450' },
];

export default function CupRulesScreen() {
  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg, gap: spacing.xl }}>
      <Text style={styles.intro}>
        How the knockout bracket works, round by round — a separate competition with its own prize, running on the
        same predictions as the main pool.
      </Text>

      <View style={{ gap: spacing.sm }}>
        <Text style={styles.h}>⚙️  Scoring method — all rounds</Text>
        <View style={styles.card}>
          <Text style={styles.body}>
            Each player accumulates points (5 exact, 3 correct result) across that round's range of matches. The player
            with the higher cumulative total advances. Ties are resolved by tiebreaker games, then by seeding.
          </Text>
        </View>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={styles.h}>🎟️  Seeding & byes</Text>
        <View style={styles.card}>
          <Text style={styles.body}>
            All players are seeded by their main-pool Rankings total at the cut-off game. The top 5 seeds receive a
            first-round bye; everyone else enters in Round 1.
          </Text>
        </View>
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={styles.h}>💰  Cup prize money</Text>
        <View style={styles.table}>
          {PRIZES.map((p, i) => (
            <View key={p.label} style={[styles.tr, i === PRIZES.length - 1 && styles.lastTr]}>
              <Text style={styles.prizeLabel}>{p.label}</Text>
              <Text style={styles.prizeValue}>{p.value}</Text>
            </View>
          ))}
        </View>
        <Text style={styles.note}>$1,200 total cup prize, separate from the main-pool pot.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  intro: { ...type.body, color: colors.textMuted },
  h: { ...type.h3, color: colors.text, fontFamily: fonts.displayBold, fontSize: 17 },
  card: { borderWidth: 1, borderColor: palette.hairline, backgroundColor: palette.white, padding: spacing.md },
  body: { ...type.body, fontSize: 14, color: colors.textMuted, lineHeight: 20 },
  table: { borderWidth: 1, borderColor: palette.ink, backgroundColor: palette.white },
  tr: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.md, borderBottomWidth: 1, borderBottomColor: palette.hairline },
  lastTr: { borderBottomWidth: 0 },
  prizeLabel: { ...type.bodyStrong, color: colors.text },
  prizeValue: { fontFamily: fonts.monoStrong, fontSize: 15, color: palette.coral },
  note: { ...type.mono, fontSize: 11, color: colors.textSubtle },
});
