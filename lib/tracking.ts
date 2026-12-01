import { readTrackingState, writeTrackingState } from './tracking-state';
export async function startTracking(_requestPermissions = true) {
  throw new Error('Background GPS requires the installed Android or iOS rider app.');
}
export async function stopTracking() { await writeTrackingState({ enabled: false, lastSentAt: null, error: '' }); }
export async function trackingStatus() { return { ...await readTrackingState(), enabled: false }; }
