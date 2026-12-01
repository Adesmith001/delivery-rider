import { Pressable, Text } from 'react-native';
import { colors } from '../lib/theme';
export function Button({ title, onPress, disabled = false, quiet = false }: {
  title: string; onPress: () => void; disabled?: boolean; quiet?: boolean;
}) {
  return <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}
    style={({ pressed }) => ({ minHeight: 52, justifyContent: 'center', alignItems: 'center', padding: 14,
      borderRadius: 16, backgroundColor: quiet ? colors.mint : colors.green, opacity: disabled ? 0.45 : pressed ? 0.75 : 1 })}>
    <Text style={{ color: quiet ? colors.green : '#FFF', fontSize: 16, fontWeight: '700' }}>{title}</Text>
  </Pressable>;
}
