import { useMemo, useState } from 'react';
import { FlatList, Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { usePool } from '../../components/pool-context';
import { GroupBadge } from '../../components/GroupBadge';
import { PointsPill } from '../../components/PointsPill';
import { ScreenHeader, SectionLabel } from '../../components/ui';
import { scoreOne, gamesPlayed } from '../../lib/scoring';
import { colors, palette, radii, spacing } from '../../theme';
import { fonts, type } from '../../theme/typography';
import type { Game, Score } from '../../lib/types';

const TODAY = '2026-06-18'; // anchored to the live pool date

type Filter = 'all' | 'past' | 'today' | 'upcoming';
const FILTERS: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'past', label: 'Played' },
  { id: 'today', label: 'Today' },
  { id: 'upcoming', label: 'Upcoming' },
];

const KO_ROUNDS = [
  { name: 'Round of 32', n: 16 },
  { name: 'Round of 16', n: 8 },
  { name: 'Quarter-finals', n: 4 },
  { name: 'Semi-finals', n: 2 },
  { name: 'Final', n: 1 },
];

export default function MatchesScreen() {
  const { comp, results, you, source, isCommissioner, setResult } = usePool();
  const insets = useSafeAreaInsets();
  const [filter, setFilter] = useState<Filter>('all');
  const [editing, setEditing] = useState<Game | null>(null);
  const me = you?.i ?? 0;

  const played = gamesPlayed(results);
  const goals = useMemo(
    () => Object.values(results).reduce((sum, [h, a]) => sum + h + a, 0),
    [results]
  );

  const data = useMemo(
    () =>
      comp.games.filter((g) => {
        const has = !!results[g.n];
        if (filter === 'all') return true;
        if (filter === 'past') return has;
        if (filter === 'today') return !has && g.d === TODAY;
        return !has && g.d !== TODAY;
      }),
    [comp.games, results, filter]
  );

  return (
    <>
      <FlatList
        style={{ backgroundColor: colors.bg }}
        contentContainerStyle={{ padding: spacing.lg, paddingTop: insets.top + spacing.md, gap: spacing.sm }}
        data={data}
        keyExtractor={(g) => String(g.n)}
        ListHeaderComponent={
          <View style={{ gap: spacing.md, marginBottom: spacing.xs }}>
            <ScreenHeader label="Group stage · fixtures" title="Matches" sub={comp.meta.name} />

            <View style={styles.summary}>
              <View style={styles.summaryLeft}>
                <SourceTag source={source} />
                <Text style={styles.summaryText}>
                  {played} / {comp.meta.totalGames ?? comp.games.length} final
                </Text>
              </View>
              <Text style={styles.summaryText}>
                Goals <Text style={styles.summaryNum}>{goals}</Text>
              </Text>
            </View>

            {isCommissioner && (
              <Text style={styles.commishHint}>You're the commissioner — tap a match to enter or edit the score.</Text>
            )}

            <View style={styles.filters}>
              {FILTERS.map((f) => (
                <Pressable key={f.id} onPress={() => setFilter(f.id)} style={[styles.chip, filter === f.id && styles.chipOn]}>
                  <Text style={[styles.chipText, filter === f.id && styles.chipTextOn]}>{f.label}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        }
        renderItem={({ item }: { item: Game }) => {
          const pred = item.p[me];
          const res = results[item.n];
          const scored = !!res;
          const s = scored ? scoreOne(pred, res, comp.scoring.tiers) : null;
          const Row = isCommissioner ? Pressable : View;
          return (
            <Row style={styles.row} onPress={isCommissioner ? () => setEditing(item) : undefined}>
              <Text style={styles.matchNo}>{String(item.n).padStart(2, '0')}</Text>
              <GroupBadge group={item.grp} />
              <View style={{ flex: 1 }}>
                <Text style={styles.match} numberOfLines={1}>{item.h} v {item.a}</Text>
                <Text style={styles.meta}>
                  pick {pred[0]}–{pred[1]}
                  {scored ? `  ·  final ${res[0]}–${res[1]}` : `  ·  ${item.d === TODAY ? 'today' : 'upcoming'}`}
                </Text>
              </View>
              {s ? <PointsPill tier={s.tier} pts={s.pts} /> : <Text style={styles.soon}>{isCommissioner ? '＋' : '—'}</Text>}
            </Row>
          );
        }}
        ListFooterComponent={
          <View style={{ gap: spacing.sm, marginTop: spacing.lg }}>
            <SectionLabel>Knockout stage</SectionLabel>
            {KO_ROUNDS.map((r) => (
              <View key={r.name} style={[styles.row, styles.koRow]}>
                <Text style={styles.koName}>{r.name}</Text>
                <Text style={styles.koMeta}>{r.n} games · opens after groups</Text>
              </View>
            ))}
          </View>
        }
      />

      <ScoreEditor
        key={editing?.n ?? 'closed'}
        game={editing}
        current={editing ? results[editing.n] ?? null : null}
        onClose={() => setEditing(null)}
        onSave={async (score) => {
          const g = editing;
          setEditing(null);
          if (g) await setResult(g.n, score);
        }}
      />
    </>
  );
}

function SourceTag({ source }: { source: 'loading' | 'live' | 'local' }) {
  if (source === 'loading') return null;
  const live = source === 'live';
  return (
    <View style={[styles.tag, live ? styles.tagLive : styles.tagDemo]}>
      <Text style={[styles.tagText, live ? styles.tagTextLive : styles.tagTextDemo]}>
        {live ? 'LIVE' : 'DEMO'}
      </Text>
    </View>
  );
}

function ScoreEditor({
  game,
  current,
  onClose,
  onSave,
}: {
  game: Game | null;
  current: Score | null;
  onClose: () => void;
  onSave: (score: Score | null) => void | Promise<void>;
}) {
  // Fresh per open: the call site keys this component by game number,
  // so initial state reflects the current result each time it mounts.
  const [score, setScore] = useState<Score>(current ?? [0, 0]);
  const [busy, setBusy] = useState(false);

  if (!game) return null;
  const bump = (side: 0 | 1, d: number) =>
    setScore((s) => (side === 0 ? [Math.max(0, s[0] + d), s[1]] : [s[0], Math.max(0, s[1] + d)]));

  const run = async (val: Score | null) => {
    setBusy(true);
    try {
      await onSave(val);
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal transparent visible animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.sheet} onPress={() => {}}>
          <Text style={styles.sheetLabel}>Match {game.n} · Group {game.grp}</Text>
          <Text style={styles.sheetTitle}>{game.h} v {game.a}</Text>

          <View style={styles.editRow}>
            <Editor name={game.h} value={score[0]} onMinus={() => bump(0, -1)} onPlus={() => bump(0, 1)} />
            <Text style={styles.editDash}>–</Text>
            <Editor name={game.a} value={score[1]} onMinus={() => bump(1, -1)} onPlus={() => bump(1, 1)} />
          </View>

          <Pressable style={[styles.saveBtn, busy && { opacity: 0.6 }]} disabled={busy} onPress={() => run(score)}>
            <Text style={styles.saveText}>Save result</Text>
          </Pressable>
          <View style={styles.sheetFoot}>
            {current && (
              <Pressable disabled={busy} onPress={() => run(null)}><Text style={styles.clearText}>Clear result</Text></Pressable>
            )}
            <Pressable disabled={busy} onPress={onClose}><Text style={styles.cancelText}>Cancel</Text></Pressable>
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

function Editor({ name, value, onMinus, onPlus }: { name: string; value: number; onMinus: () => void; onPlus: () => void }) {
  return (
    <View style={styles.editor}>
      <Text style={styles.editName} numberOfLines={1}>{name}</Text>
      <View style={styles.editStepper}>
        <Pressable onPress={onMinus} hitSlop={8} style={styles.editBtn}><Text style={styles.editSign}>−</Text></Pressable>
        <Text style={styles.editVal}>{value}</Text>
        <Pressable onPress={onPlus} hitSlop={8} style={styles.editBtn}><Text style={styles.editSign}>＋</Text></Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  summary: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    borderWidth: 1, borderColor: palette.hairline, backgroundColor: palette.paper2,
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm,
  },
  summaryLeft: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  summaryText: { ...type.mono, color: colors.textMuted },
  summaryNum: { fontFamily: fonts.monoStrong, color: colors.text },
  tag: { paddingHorizontal: 7, paddingVertical: 2, borderWidth: 1 },
  tagLive: { borderColor: palette.mint, backgroundColor: 'rgba(31,181,143,0.1)' },
  tagDemo: { borderColor: palette.slate },
  tagText: { fontFamily: fonts.monoStrong, fontSize: 10, letterSpacing: 1 },
  tagTextLive: { color: palette.mint },
  tagTextDemo: { color: palette.slate },
  commishHint: { ...type.mono, fontSize: 11, color: palette.coral, lineHeight: 16 },
  filters: { flexDirection: 'row', gap: spacing.sm },
  chip: { paddingHorizontal: spacing.md, paddingVertical: 6, borderRadius: radii.sm, borderWidth: 1, borderColor: palette.hairline, backgroundColor: palette.white },
  chipOn: { backgroundColor: palette.ink, borderColor: palette.ink },
  chipText: { ...type.mono, fontSize: 12, color: colors.textMuted },
  chipTextOn: { color: palette.paper, fontFamily: fonts.monoStrong },
  row: {
    flexDirection: 'row', alignItems: 'center', gap: spacing.md,
    backgroundColor: palette.white, borderWidth: 1, borderColor: palette.hairline,
    paddingHorizontal: spacing.md, paddingVertical: spacing.md,
  },
  matchNo: { ...type.mono, fontSize: 12, color: colors.textSubtle, width: 22 },
  match: { ...type.bodyStrong, color: colors.text },
  meta: { ...type.mono, fontSize: 12, color: colors.textMuted, marginTop: 2 },
  soon: { ...type.mono, color: colors.textSubtle, width: 36, textAlign: 'right' },
  koRow: { justifyContent: 'space-between' },
  koName: { ...type.bodyStrong, color: colors.text },
  koMeta: { ...type.mono, fontSize: 12, color: colors.textSubtle },
  // editor modal
  backdrop: { flex: 1, backgroundColor: 'rgba(22,24,29,0.55)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: palette.paper, borderTopWidth: 2, borderColor: palette.ink, padding: spacing.xl, gap: spacing.md },
  sheetLabel: { ...type.overline, color: palette.coral },
  sheetTitle: { fontFamily: fonts.displayBold, fontSize: 22, color: colors.text },
  editRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.lg, marginVertical: spacing.sm },
  editDash: { fontFamily: fonts.display, fontSize: 28, color: palette.slate },
  editor: { alignItems: 'center', gap: spacing.sm, width: 120 },
  editName: { ...type.mono, fontSize: 12, color: colors.textMuted, textTransform: 'uppercase' },
  editStepper: { flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: palette.ink },
  editBtn: { paddingHorizontal: 12, paddingVertical: 6 },
  editSign: { fontFamily: fonts.monoStrong, fontSize: 20, color: palette.coral },
  editVal: { fontFamily: fonts.display, fontSize: 30, color: colors.text, minWidth: 36, textAlign: 'center' },
  saveBtn: { backgroundColor: palette.coral, paddingVertical: 14, alignItems: 'center' },
  saveText: { fontFamily: fonts.monoStrong, fontSize: 14, color: '#fff', letterSpacing: 0.3 },
  sheetFoot: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: spacing.xs },
  clearText: { ...type.mono, fontSize: 13, color: palette.coral },
  cancelText: { ...type.mono, fontSize: 13, color: colors.textMuted },
});
