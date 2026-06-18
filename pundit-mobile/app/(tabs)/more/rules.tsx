import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { usePool } from '../../../components/pool-context';
import { colors, palette, spacing } from '../../../theme';
import { fonts, type } from '../../../theme/typography';

export default function RulesScreen() {
  const { comp } = usePool();
  const { rules } = comp;

  return (
    <ScrollView style={{ backgroundColor: colors.bg }} contentContainerStyle={{ padding: spacing.lg, gap: spacing.xl }}>
      <Text style={styles.intro}>
        How scoring, bonuses and the pot work. Only one tier applies per game — the best you qualify for.
      </Text>

      {rules.sections.map((s) => (
        <View key={s.id} style={{ gap: spacing.sm }}>
          <Text style={styles.sectionTitle}>{s.icon}  {s.title}</Text>
          {s.blurb ? <Text style={styles.blurb}>{s.blurb}</Text> : null}
          <View style={styles.table}>
            {s.rows.map((r, i) => (
              <View key={i} style={[styles.tr, i === s.rows.length - 1 && styles.lastTr]}>
                <Text style={styles.pts}>{r.pts}</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.label}>{r.label}</Text>
                  {r.desc ? <Text style={styles.desc}>{r.desc}</Text> : null}
                </View>
              </View>
            ))}
          </View>
        </View>
      ))}

      {rules.credit ? <Text style={styles.credit}>{rules.credit}</Text> : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  intro: { ...type.body, color: colors.textMuted },
  sectionTitle: { ...type.h3, color: colors.text, fontFamily: fonts.displayBold, fontSize: 17 },
  blurb: { ...type.mono, fontSize: 12, color: colors.textMuted, lineHeight: 17 },
  table: { borderWidth: 1, borderColor: palette.ink, backgroundColor: palette.white },
  tr: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md, padding: spacing.md, borderBottomWidth: 1, borderBottomColor: palette.hairline },
  lastTr: { borderBottomWidth: 0 },
  pts: { fontFamily: fonts.monoStrong, fontSize: 13, color: palette.coral, minWidth: 48 },
  label: { ...type.bodyStrong, color: colors.text },
  desc: { ...type.caption, color: colors.textMuted, marginTop: 2 },
  credit: { ...type.mono, fontSize: 11, color: colors.textSubtle, textAlign: 'center' },
});
