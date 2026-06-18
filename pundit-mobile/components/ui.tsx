import { StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { blockShadow, colors, palette, spacing } from '../theme';
import { fonts, type } from '../theme/typography';

/** Uppercase mono section label — the printed-sheet header voice. */
export function SectionLabel({ children, onInk }: { children: React.ReactNode; onInk?: boolean }) {
  return <Text style={[styles.label, onInk && { color: 'rgba(242,237,228,0.62)' }]}>{children}</Text>;
}

/** A "printed card": white on paper, ink hairline border, hard offset shadow. */
export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  return <View style={[styles.card, style]}>{children}</View>;
}

/** Ink card header bar with mono title + right-aligned meta. */
export function CardHead({ title, meta }: { title: string; meta?: string }) {
  return (
    <View style={styles.cardHead}>
      <Text style={styles.cardTitle} numberOfLines={1}>{title}</Text>
      {meta ? <Text style={styles.cardMeta}>{meta}</Text> : null}
    </View>
  );
}

/** Screen title block: eyebrow label + Bricolage headline + sub. */
export function ScreenHeader({ label, title, sub }: { label: string; title: string; sub?: string }) {
  return (
    <View style={{ gap: 4 }}>
      <SectionLabel>{label}</SectionLabel>
      <Text style={styles.title}>{title}</Text>
      {sub ? <Text style={styles.sub}>{sub}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { ...type.overline, color: colors.textMuted },
  card: {
    backgroundColor: palette.white,
    borderWidth: 1,
    borderColor: palette.ink,
    ...blockShadow,
  },
  cardHead: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing.lg, paddingVertical: spacing.md,
    backgroundColor: palette.ink,
  },
  cardTitle: { ...type.monoStrong, color: palette.paper, flexShrink: 1 },
  cardMeta: { ...type.overline, color: 'rgba(242,237,228,0.6)', marginLeft: spacing.sm },
  title: { ...type.h1, color: colors.text },
  sub: { ...type.caption, color: colors.textMuted, marginTop: 2 },
});
