import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { usePool } from '../../../components/pool-context';
import { GroupBadge } from '../../../components/GroupBadge';
import { buildStandings } from '../../../lib/scoring';
import { colors, palette, radii, spacing } from '../../../theme';
import { fonts, type } from '../../../theme/typography';
import type { Score } from '../../../lib/types';

export default function SimulatorScreen() {
  const { comp, results, standings: baseline, youName } = usePool();

  // Local hypothetical overlay — never touches the real results.
  const [overlay, setOverlay] = useState<Record<number, Score>>({});

  const upcoming = useMemo(() => comp.games.filter((g) => !results[g.n]).slice(0, 12), [comp.games, results]);
  const baseRank = useMemo(() => new Map(baseline.map((r) => [r.name, r.rank])), [baseline]);

  const projected = useMemo(
    () => buildStandings(comp, { ...results, ...overlay }),
    [comp, results, overlay]
  );

  const bump = (n: number, side: 0 | 1, delta: number) =>
    setOverlay((prev) => {
      const cur = prev[n] ?? [0, 0];
      const next: Score = side === 0 ? [Math.max(0, cur[0] + delta), cur[1]] : [cur[0], Math.max(0, cur[1] + delta)];
      return { ...prev, [n]: next };
    });

  const setCount = Object.keys(overlay).length;

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg, gap: spacing.lg }}>
      <View style={{ gap: 4 }}>
        <Text style={styles.intro}>Set hypothetical results for upcoming games and watch the board reorder. Nothing here is saved.</Text>
        {setCount > 0 && (
          <Pressable onPress={() => setOverlay({})} style={styles.reset}>
            <Text style={styles.resetText}>Reset {setCount} what-if{setCount > 1 ? 's' : ''}</Text>
          </Pressable>
        )}
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={styles.label}>Upcoming — set a score</Text>
        {upcoming.map((g) => {
          const ov = overlay[g.n];
          return (
            <View key={g.n} style={styles.simRow}>
              <GroupBadge group={g.grp} />
              <Text style={styles.simMatch} numberOfLines={1}>{g.h} v {g.a}</Text>
              <Stepper value={ov?.[0] ?? 0} onMinus={() => bump(g.n, 0, -1)} onPlus={() => bump(g.n, 0, 1)} dim={!ov} />
              <Text style={styles.dash}>–</Text>
              <Stepper value={ov?.[1] ?? 0} onMinus={() => bump(g.n, 1, -1)} onPlus={() => bump(g.n, 1, 1)} dim={!ov} />
            </View>
          );
        })}
      </View>

      <View style={{ gap: spacing.sm }}>
        <Text style={styles.label}>Projected board</Text>
        <View style={styles.table}>
          {projected.slice(0, 12).map((r, i) => {
            const was = baseRank.get(r.name) ?? r.rank;
            const move = was - r.rank; // +ve = climbed
            const mine = r.name === youName;
            return (
              <View key={r.name} style={[styles.tr, i === 11 && styles.lastTr, mine && styles.mine]}>
                <Text style={styles.rank}>{String(r.rank).padStart(2, '0')}</Text>
                <Text style={[styles.name, mine && styles.nameMine]} numberOfLines={1}>{r.name}{mine ? ' ·you' : ''}</Text>
                <Text style={[styles.move, move > 0 ? styles.up : move < 0 ? styles.down : styles.flat]}>
                  {move > 0 ? `▲${move}` : move < 0 ? `▼${-move}` : '—'}
                </Text>
                <Text style={styles.pts}>{r.pts}</Text>
              </View>
            );
          })}
        </View>
      </View>
    </ScrollView>
  );
}

function Stepper({ value, onMinus, onPlus, dim }: { value: number; onMinus: () => void; onPlus: () => void; dim?: boolean }) {
  return (
    <View style={styles.stepper}>
      <Pressable onPress={onMinus} hitSlop={6} style={styles.stepBtn}><Text style={styles.stepSign}>−</Text></Pressable>
      <Text style={[styles.stepVal, dim && styles.stepDim]}>{value}</Text>
      <Pressable onPress={onPlus} hitSlop={6} style={styles.stepBtn}><Text style={styles.stepSign}>+</Text></Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  intro: { ...type.body, color: colors.textMuted },
  reset: { alignSelf: 'flex-start', borderWidth: 1, borderColor: palette.coral, paddingHorizontal: spacing.md, paddingVertical: 6, marginTop: spacing.xs },
  resetText: { ...type.mono, fontSize: 12, color: palette.coral },
  label: { ...type.overline, color: colors.textMuted },
  simRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    backgroundColor: palette.white, borderWidth: 1, borderColor: palette.hairline, padding: spacing.sm,
  },
  simMatch: { ...type.body, fontSize: 13, color: colors.text, flex: 1 },
  dash: { ...type.mono, color: colors.textSubtle },
  stepper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: palette.ink },
  stepBtn: { paddingHorizontal: 8, paddingVertical: 4 },
  stepSign: { fontFamily: fonts.monoStrong, fontSize: 16, color: palette.coral, lineHeight: 18 },
  stepVal: { fontFamily: fonts.monoStrong, fontSize: 14, color: colors.text, minWidth: 18, textAlign: 'center' },
  stepDim: { color: colors.textSubtle },
  table: { borderWidth: 1, borderColor: palette.ink, backgroundColor: palette.white },
  tr: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, paddingVertical: 10, paddingHorizontal: spacing.md, borderBottomWidth: 1, borderBottomColor: palette.hairline },
  lastTr: { borderBottomWidth: 0 },
  mine: { backgroundColor: 'rgba(255,84,54,0.06)' },
  rank: { ...type.mono, fontSize: 12, color: colors.textMuted, width: 24 },
  name: { ...type.bodyStrong, color: colors.text, flex: 1 },
  nameMine: { fontFamily: fonts.bodyBold },
  move: { ...type.mono, fontSize: 12, width: 36, textAlign: 'right' },
  up: { color: palette.mint },
  down: { color: palette.coral },
  flat: { color: colors.textSubtle },
  pts: { fontFamily: fonts.monoStrong, fontSize: 14, color: colors.text, width: 40, textAlign: 'right' },
});
