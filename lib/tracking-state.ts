import AsyncStorage from '@react-native-async-storage/async-storage';
export type TrackingState = { enabled: boolean; lastSentAt: string | null; error: string };
const key = 'rider-tracking-status-v1';
export async function readTrackingState(): Promise<TrackingState> {
  const value = await AsyncStorage.getItem(key);
  if (!value) return { enabled: false, lastSentAt: null, error: '' };
  try { return JSON.parse(value); }
  catch { return { enabled: false, lastSentAt: null, error: '' }; }
}
export async function writeTrackingState(changes: Partial<TrackingState>) {
  await AsyncStorage.setItem(key, JSON.stringify({ ...await readTrackingState(), ...changes }));
}
