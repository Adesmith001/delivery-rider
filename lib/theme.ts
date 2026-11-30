import { StyleSheet } from 'react-native';
export const colors = { ink: '#102F2B', muted: '#667B75', green: '#175B47', mint: '#DFEEE6', paper: '#F4F7F4', line: '#D5DFD9', alert: '#A33627' };
export const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: colors.paper },
  content: { width: '100%', maxWidth: 620, alignSelf: 'center', padding: 24, gap: 22, paddingBottom: 48 },
  title: { fontSize: 34, fontWeight: '700', color: colors.ink, letterSpacing: -1 },
  heading: { fontSize: 22, fontWeight: '600', color: colors.ink },
  body: { fontSize: 16, lineHeight: 24, color: colors.ink },
  muted: { fontSize: 14, lineHeight: 21, color: colors.muted },
  label: { fontSize: 13, fontWeight: '700', color: colors.green, letterSpacing: 1 },
  panel: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: colors.line, borderRadius: 18, padding: 22, gap: 14 },
  input: { minHeight: 52, borderWidth: 1, borderColor: colors.line, borderRadius: 10, backgroundColor: '#FFF', padding: 14, fontSize: 16, color: colors.ink },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  error: { color: colors.alert, fontSize: 14, lineHeight: 21 },
});
