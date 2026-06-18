import { useMemo } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePool } from '../../components/pool-context';
import { GroupBadge } from '../../components/GroupBadge';
import { ScreenHeader } from '../../components/ui';
import { buildGroupTables, type TeamRow } from '../../lib/groups';
import { colors, palette, spacing } from '../../theme';
import { fonts, type } from '../../theme/typography';

const COLS: { key: keyof TeamRow; label: string }[] = [
  { key: 'p', label: 'P' },
  { key: 'w', label: 'W' },
  { key: 'd', label: 'D' },
  { key: 'l', label: 'L' },
  { key: 'gd', label: 'GD' },
  { key: 'pts', label: 'PTS' },
];

export default function GroupsScreen() {
  const { comp, results } = usePool();
  const insets = useSafeAreaInsets();
  const tables = useMemo(() => buildGroupTables(comp, results), [comp, results]);

  return (
    <ScrollView
      style={{ backgroundColor: colors.bg }}
      contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, gap: spacing.lg }}
    >
      <ScreenHeader label="Standings" title="Groups" sub="Played, won, drawn, lost, goal difference, points" />

      {tables.map((t) => (
        <View key={t.group} style={{ gap: spacing.sm }}>
          <View style={styles.groupHead}>
            <GroupBadge group={t.group} />
            <Text style={styles.groupTitle}>Group {t.group}</Text>
          </View>

          <View style={styles.table}>
            <View style={[styles.tr, styles.headTr]}>
              <Text style={[styles.team, styles.headCell]}>Team</Text>
              {COLS.map((c) => (
                <Text key={c.key} style={[styles.col, styles.headCell, c.key === 'pts' && styles.ptsCol]}>{c.label}</Text>
              ))}
            </View>
            {t.rows.map((r, i) => (
              <View key={r.team} style={[styles.tr, i < 2 && styles.qualify, i === t.rows.length - 1 && styles.lastTr]}>
                <View style={styles.teamCell}>
                  {i < 2 && <View style={styles.qualBar} />}
                  <Text style={styles.team} numberOfLines={1}>{r.team}</Text>
                </View>
                {COLS.map((c) => (
                  <Text key={c.key} style={[styles.col, c.key === 'pts' && styles.ptsVal]}>
                    {c.key === 'gd' && r.gd > 0 ? `+${r.gd}` : r[c.key]}
                  </Text>
                ))}
              </View>
            ))}
          </View>
        </View>
      ))}
      <Text style={styles.legend}>Top two of each group (coral bar) advance. Tables update live as results land.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  groupHead: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  groupTitle: { ...type.h3, color: colors.text, fontFamily: fonts.displayBold },
  table: { borderWidth: 1, borderColor: palette.ink, backgroundColor: palette.white },
  tr: { flexDirection: 'row', alignItems: 'center', paddingVertical: 10, paddingHorizontal: spacing.md, borderBottomWidth: 1, borderBottomColor: palette.hairline },
  lastTr: { borderBottomWidth: 0 },
  headTr: { backgroundColor: palette.ink },
  headCell: { color: 'rgba(242,237,228,0.7)', fontFamily: fonts.monoStrong, fontSize: 10, letterSpacing: 1 },
  qualify: { backgroundColor: 'rgba(255,84,54,0.04)' },
  teamCell: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  qualBar: { width: 3, height: 16, backgroundColor: palette.coral },
  team: { ...type.bodyStrong, color: colors.text, flex: 1 },
  col: { ...type.mono, fontSize: 13, color: colors.textMuted, width: 30, textAlign: 'center' },
  ptsCol: { width: 36 },
  ptsVal: { width: 36, fontFamily: fonts.monoStrong, color: colors.text },
  legend: { ...type.mono, fontSize: 11, color: colors.textSubtle, textAlign: 'center', lineHeight: 16 },
});
