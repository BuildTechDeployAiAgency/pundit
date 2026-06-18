import { StyleSheet, Text, View } from 'react-native';
import { groupColors, radii } from '../theme';
import { fonts } from '../theme/typography';

export function GroupBadge({ group }: { group?: string }) {
  if (!group) return null;
  const color = groupColors[group] ?? '#64748b';
  return (
    <View style={[styles.badge, { backgroundColor: color + '22', borderColor: color }]}>
      <Text style={[styles.text, { color }]}>{group}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 22,
    height: 22,
    borderRadius: radii.sm,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: { fontFamily: fonts.bodyBold, fontSize: 11 },
});
