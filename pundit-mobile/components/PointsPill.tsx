import { StyleSheet, Text, View } from 'react-native';
import { colors, radii } from '../theme';
import { fonts } from '../theme/typography';

const TIER_COLOR: Record<string, string> = {
  exact: colors.positive,
  result: colors.info,
  miss: colors.textSubtle,
};

const GLYPH: Record<string, string> = { exact: '●', result: '●', miss: '○' };

/** Shared points pill — colour + glyph carry the tier (colourblind-safe). */
export function PointsPill({ tier, pts }: { tier: string; pts: number }) {
  const color = TIER_COLOR[tier] ?? colors.textSubtle;
  return (
    <View style={[styles.pill, { borderColor: color }]}>
      <Text style={[styles.glyph, { color }]}>{GLYPH[tier] ?? '○'}</Text>
      <Text style={[styles.pts, { color }]}>+{pts}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    borderWidth: 1,
    borderRadius: radii.pill,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  glyph: { fontSize: 10 },
  pts: { fontFamily: fonts.bodyBold, fontSize: 13, fontVariant: ['tabular-nums'] },
});
