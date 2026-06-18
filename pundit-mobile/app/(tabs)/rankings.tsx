import { FlatList, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePool } from '../../components/pool-context';
import { ScreenHeader } from '../../components/ui';
import { gamesPlayed } from '../../lib/scoring';
import { blockShadow, colors, palette, spacing } from '../../theme';
import { fonts, type } from '../../theme/typography';
import type { StandingRow } from '../../lib/types';

export default function RankingsScreen() {
  const { comp, results, standings, you, youName } = usePool();
  const insets = useSafeAreaInsets();
  const played = gamesPlayed(results);
  const aboveYou = you ? standings[you.rank - 2] : undefined;
  const gap = you && aboveYou ? aboveYou.pts - you.pts : 0;

  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, gap: spacing.sm }}
      data={standings}
      keyExtractor={(r) => r.name}
      ListHeaderComponent={
        <View style={{ gap: spacing.md, marginBottom: spacing.xs }}>
          <ScreenHeader
            label="The ledger"
            title="Rankings"
            sub={`${played} of ${comp.meta.totalGames ?? comp.games.length} scored · ${comp.players.length} players`}
          />

          {you && (
            <View style={styles.hero}>
              <View style={styles.heroTop}>
                <Text style={styles.heroLabel}>You · {youName}</Text>
                <Text style={styles.heroRankTag}>#{you.rank}</Text>
              </View>
              <Text style={styles.heroPts}>{you.pts} <Text style={styles.heroPtsUnit}>pts</Text></Text>
              <Text style={styles.heroMeta}>
                {you.byTier.exact ?? 0} exact · {you.byTier.result ?? 0} results
                {gap > 0 ? `  ·  ${gap} behind #${you.rank - 1}` : you.rank === 1 ? '  ·  top of the board' : ''}
              </Text>
            </View>
          )}

          <View style={styles.headRow}>
            <Text style={[styles.h, { width: 26 }]}>#</Text>
            <Text style={[styles.h, { flex: 1 }]}>Pundit</Text>
            <Text style={[styles.h, styles.num]}>5s</Text>
            <Text style={[styles.h, styles.num]}>3s</Text>
            <Text style={[styles.h, styles.num]}>Pts</Text>
          </View>
        </View>
      }
      renderItem={({ item }: { item: StandingRow }) => {
        const mine = item.name === youName;
        return (
          <View style={[styles.row, mine && styles.rowMine]}>
            <Text style={[styles.rank, { width: 26 }]}>{String(item.rank).padStart(2, '0')}</Text>
            <Text style={[styles.name, mine && styles.nameMine]} numberOfLines={1}>
              {item.name}
              {mine ? <Text style={styles.youTag}>  YOU</Text> : null}
            </Text>
            <Text style={[styles.cell, styles.num, styles.exact]}>{item.byTier.exact ?? 0}</Text>
            <Text style={[styles.cell, styles.num]}>{item.byTier.result ?? 0}</Text>
            <Text style={[styles.cell, styles.num, styles.pts]}>{item.pts}</Text>
          </View>
        );
      }}
      ListFooterComponent={
        <Text style={styles.legend}>5 exact · 3 result · manual bonuses included. Ties broken by exact hits, then sheet order.</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  hero: {
    backgroundColor: palette.ink, padding: spacing.lg, gap: 2,
    borderWidth: 1, borderColor: palette.ink, ...blockShadow,
  },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  heroLabel: { ...type.overline, color: palette.coral },
  heroRankTag: { ...type.monoStrong, color: palette.paper, fontSize: 13 },
  heroPts: { fontFamily: fonts.display, fontSize: 44, lineHeight: 46, color: palette.paper, letterSpacing: -1 },
  heroPtsUnit: { fontFamily: fonts.mono, fontSize: 16, color: 'rgba(242,237,228,0.6)' },
  heroMeta: { ...type.mono, fontSize: 12, color: 'rgba(242,237,228,0.7)', marginTop: 2 },
  headRow: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: spacing.md },
  h: { ...type.overline, color: colors.textMuted },
  row: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: palette.white, borderWidth: 1, borderColor: palette.hairline,
    paddingVertical: spacing.md, paddingHorizontal: spacing.md,
  },
  rowMine: { borderColor: palette.coral, borderLeftWidth: 3, backgroundColor: 'rgba(255,84,54,0.06)' },
  rank: { ...type.mono, fontSize: 13, color: colors.textMuted },
  name: { ...type.body, color: colors.text, flex: 1, fontFamily: fonts.bodyStrong },
  nameMine: { fontFamily: fonts.bodyBold },
  youTag: { fontFamily: fonts.monoStrong, fontSize: 10, color: palette.coral, letterSpacing: 1 },
  cell: { ...type.mono, color: colors.text },
  num: { width: 40, textAlign: 'right' },
  exact: { color: palette.mint, fontFamily: fonts.monoStrong },
  pts: { fontFamily: fonts.monoStrong, color: colors.text, fontSize: 15 },
  legend: { ...type.mono, fontSize: 11, color: colors.textSubtle, textAlign: 'center', marginTop: spacing.md, lineHeight: 16 },
});
