import { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePool } from '../../components/pool-context';
import { GroupBadge } from '../../components/GroupBadge';
import { PointsPill } from '../../components/PointsPill';
import { ScreenHeader, SectionLabel } from '../../components/ui';
import { scoreOne } from '../../lib/scoring';
import { colors, palette, radii, spacing } from '../../theme';
import { fonts, type } from '../../theme/typography';
import type { Game } from '../../lib/types';

export default function PredictionsScreen() {
  const { comp, results, standings, youName } = usePool();
  const insets = useSafeAreaInsets();
  const [selected, setSelected] = useState<string>(youName);

  const idx = comp.players.indexOf(selected);
  const row = standings.find((r) => r.name === selected);

  // Order the picker: "you" first, then by current rank.
  const ordered = useMemo(() => {
    const byRank = [...standings].map((s) => s.name);
    return [youName, ...byRank.filter((n) => n !== youName)];
  }, [standings, youName]);

  return (
    <FlatList
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, gap: spacing.sm }}
      data={comp.games}
      keyExtractor={(g) => String(g.n)}
      ListHeaderComponent={
        <View style={{ gap: spacing.md, marginBottom: spacing.xs }}>
          <ScreenHeader label="Every call, on the record" title="Predictions" sub="Pick a player to read their full card" />

          <View style={{ gap: spacing.xs }}>
            <SectionLabel>View a player</SectionLabel>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: spacing.sm, paddingVertical: 2 }}>
              {ordered.map((name) => {
                const on = name === selected;
                return (
                  <Pressable key={name} onPress={() => setSelected(name)} style={[styles.pchip, on && styles.pchipOn]}>
                    <Text style={[styles.pchipText, on && styles.pchipTextOn]}>
                      {name}{name === youName ? ' ·you' : ''}
                    </Text>
                  </Pressable>
                );
              })}
            </ScrollView>
          </View>

          {row && (
            <View style={styles.summary}>
              <View>
                <Text style={styles.summaryName}>{row.name}</Text>
                <Text style={styles.summaryMeta}>{row.byTier.exact ?? 0} exact · {row.byTier.result ?? 0} results · {row.played} played</Text>
              </View>
              <View style={styles.summaryRight}>
                <Text style={styles.summaryRank}>#{row.rank}</Text>
                <Text style={styles.summaryPts}>{row.pts} pts</Text>
              </View>
            </View>
          )}

          <View style={styles.f4}>
            <Text style={styles.f4Title}>🏆  Final 4 — champion picks</Text>
            <Text style={styles.f4Meta}>Set before kickoff, locked for the tournament. Reveals as the bracket resolves.</Text>
          </View>

          <SectionLabel>All {comp.games.length} group predictions</SectionLabel>
        </View>
      }
      renderItem={({ item }: { item: Game }) => {
        const pred = item.p[idx];
        const res = results[item.n];
        const s = res ? scoreOne(pred, res, comp.scoring.tiers) : null;
        return (
          <View style={styles.row}>
            <Text style={styles.no}>{String(item.n).padStart(2, '0')}</Text>
            <GroupBadge group={item.grp} />
            <Text style={styles.match} numberOfLines={1}>{item.h} v {item.a}</Text>
            <Text style={styles.pick}>{pred[0]}–{pred[1]}</Text>
            {s ? <PointsPill tier={s.tier} pts={s.pts} /> : <Text style={styles.soon}>—</Text>}
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  pchip: { paddingHorizontal: spacing.md, paddingVertical: 7, borderRadius: radii.sm, borderWidth: 1, borderColor: palette.hairline, backgroundColor: palette.white },
  pchipOn: { backgroundColor: palette.ink, borderColor: palette.ink },
  pchipText: { ...type.mono, fontSize: 12, color: colors.textMuted },
  pchipTextOn: { color: palette.paper, fontFamily: fonts.monoStrong },
  summary: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: palette.ink, padding: spacing.lg, borderWidth: 1, borderColor: palette.ink,
  },
  summaryName: { fontFamily: fonts.displayBold, fontSize: 20, color: palette.paper },
  summaryMeta: { ...type.mono, fontSize: 11, color: 'rgba(242,237,228,0.65)', marginTop: 3 },
  summaryRight: { alignItems: 'flex-end' },
  summaryRank: { ...type.monoStrong, color: palette.coral, fontSize: 13 },
  summaryPts: { fontFamily: fonts.monoStrong, fontSize: 18, color: palette.paper, marginTop: 2 },
  f4: { borderWidth: 1, borderColor: palette.hairline, backgroundColor: palette.paper2, padding: spacing.md, gap: 3 },
  f4Title: { ...type.bodyStrong, color: colors.text },
  f4Meta: { ...type.mono, fontSize: 11, color: colors.textMuted, lineHeight: 16 },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    backgroundColor: palette.white, borderWidth: 1, borderColor: palette.hairline,
    paddingHorizontal: spacing.md, paddingVertical: 10,
  },
  no: { ...type.mono, fontSize: 11, color: colors.textSubtle, width: 20 },
  match: { ...type.body, fontSize: 14, color: colors.text, flex: 1 },
  pick: { fontFamily: fonts.monoStrong, fontSize: 14, color: colors.text, width: 44, textAlign: 'center' },
  soon: { ...type.mono, color: colors.textSubtle, width: 36, textAlign: 'right' },
});
