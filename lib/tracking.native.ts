import * as Location from 'expo-location';
import * as TaskManager from 'expo-task-manager';
import { client } from './client';
import { readTrackingState, writeTrackingState } from './tracking-state';
const task = 'delivery-rider-location-v1';
let revision = 0;

async function sendLocation(location: Location.LocationObject) {
  if (Date.now() - location.timestamp > 120000) throw new Error('Waiting for a fresh GPS position.');
  const { error } = await client.rpc('update_location', { p_lat: location.coords.latitude,
    p_lng: location.coords.longitude, p_accuracy: location.coords.accuracy ?? 0 });
  if (error) throw new Error(error.message);
  await writeTrackingState({ enabled: true, lastSentAt: new Date().toISOString(), error: '' });
}
if (!TaskManager.isTaskDefined(task)) {
  TaskManager.defineTask<{ locations: Location.LocationObject[] }>(task, async ({ data, error }) => {
    try {
      if (error) throw new Error(error.message);
      const { data: session } = await client.auth.getSession();
      if (!session.session) { await stopTracking(); return; }
      const position = data?.locations.at(-1);
      if (position) await sendLocation(position);
    } catch (problem) {
      await writeTrackingState({ error: problem instanceof Error ? problem.message : 'Location upload failed. Retrying with the next GPS update.' });
    }
  });
}
export async function startTracking(requestPermissions = true) {
  const started = ++revision;
  if (!await TaskManager.isAvailableAsync()) throw new Error('Background GPS needs the installed development or production rider app.');
  const foreground = requestPermissions ? await Location.requestForegroundPermissionsAsync() : await Location.getForegroundPermissionsAsync();
  if (!foreground.granted) throw new Error('Allow location access to share your position with dispatch.');
  const background = requestPermissions ? await Location.requestBackgroundPermissionsAsync() : await Location.getBackgroundPermissionsAsync();
  if (!background.granted) throw new Error('Enable Always location access in Settings, then retry location sharing.');
  if (!await Location.hasServicesEnabledAsync()) throw new Error('Turn on device location services, then retry.');
  const { data } = await client.auth.getSession();
  if (!data.session) throw new Error('Sign in before sharing your location.');
  if (started !== revision) return;
  await Location.startLocationUpdatesAsync(task, {
    accuracy: Location.Accuracy.Balanced, timeInterval: 10000, distanceInterval: 0,
    showsBackgroundLocationIndicator: true,
    foregroundService: { notificationTitle: 'On duty', notificationBody: 'Your location is shared with dispatch while you are on duty.' },
  });
  if (started !== revision) { await stopTracking(); return; }
  await writeTrackingState({ enabled: true, error: '' });
  try {
    const position = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
    if (started === revision) await sendLocation(position);
  }
  catch (problem) {
    await writeTrackingState({ error: problem instanceof Error ? problem.message : 'Waiting for GPS. The next location update will retry.' });
    throw problem;
  }
}
export async function stopTracking() {
  revision++;
  if (await TaskManager.isAvailableAsync() && await Location.hasStartedLocationUpdatesAsync(task)) await Location.stopLocationUpdatesAsync(task);
  await writeTrackingState({ enabled: false, lastSentAt: null, error: '' });
}
export async function trackingStatus() {
  const state = await readTrackingState();
  if (!await TaskManager.isAvailableAsync()) return { ...state, enabled: false };
  return { ...state, enabled: await Location.hasStartedLocationUpdatesAsync(task) };
}
