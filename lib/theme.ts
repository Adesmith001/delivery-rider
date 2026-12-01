import { StyleSheet } from 'react-native';
export const colors = { ink: '#121B18', muted: '#858C88', green: '#0D503F', mint: '#E7F5EF', paper: '#FFFFFF', line: '#E9ECEA', alert: '#D74F35', yellow: '#FFE9A1', orange: '#F26846' };
export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.paper },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 22, gap: 20, paddingBottom: 64 },
  title: { fontSize: 36, fontWeight: '700', color: colors.ink, letterSpacing: -1.3 },
  heading: { fontSize: 22, fontWeight: '700', color: colors.ink, letterSpacing: -0.5 },
  body: { fontSize: 16, lineHeight: 24, color: colors.ink },
  muted: { fontSize: 14, lineHeight: 21, color: colors.muted },
  label: { fontSize: 13, fontWeight: '700', color: colors.green, letterSpacing: 1 },
  panel: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.line, borderRadius: 24, padding: 22, gap: 14 },
  input: { minHeight: 56, borderWidth: 1, borderColor: colors.line, borderRadius: 14, backgroundColor: '#F5F6F5', padding: 14, fontSize: 16, color: colors.ink },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  error: { color: colors.alert, fontSize: 14, lineHeight: 21 },
});
