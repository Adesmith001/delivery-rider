import { useEffect, useState } from 'react';
import { AppState, Linking, Text, View } from 'react-native';
import { styles } from '../lib/theme';
import { startTracking, stopTracking, trackingStatus } from '../lib/tracking';
import { registerAlerts, restoreAlerts, watchAlertChanges } from '../lib/alerts';
import type { TrackingState } from '../lib/tracking-state';
import { Button } from './Button';
export function LocationStatus({ available, refresh }: { available: boolean; refresh: () => Promise<void> }) {
  const [state, setState] = useState<TrackingState>({ enabled: false, lastSentAt: null, error: '' });
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    let active = true;
    async function update() {
      try { const next = await trackingStatus(); if (active) { setState(next); setNow(Date.now()); } }
      catch (problem) { if (active) setMessage(String(problem)); }
    }
    const timer = setInterval(() => { void update(); }, 10000);
    const initial = setTimeout(() => {
      void (async () => {
        try { if (available) await startTracking(false); else await stopTracking(); await restoreAlerts(); }
        catch (problem) { if (active) setMessage(problem instanceof Error ? problem.message : String(problem)); }
        await update();
      })();
    }, 0);
    const listener = AppState.addEventListener('change', status => { if (status === 'active') { void update(); void refresh(); } });
    const stopAlerts = watchAlertChanges(problem => { if (active) setMessage(problem); });
    return () => { active = false; clearInterval(timer); clearTimeout(initial); listener.remove(); stopAlerts(); };
  }, [available, refresh]);
  async function run(action: () => Promise<void>, success: string) {
    setBusy(true); setMessage('');
    try { await action(); setState(await trackingStatus()); setNow(Date.now()); setMessage(success); }
    catch (problem) { setMessage(problem instanceof Error ? problem.message : String(problem)); }
    finally { setBusy(false); }
  }
  const stale = state.lastSentAt ? now - new Date(state.lastSentAt).getTime() > 60000 : true;
  return <View style={styles.panel}>
    <Text style={styles.heading}>Location & alerts</Text>
    <Text style={styles.body}>{!available ? 'Location sharing is off' : state.enabled && !stale ? 'Your location is reaching dispatch' : 'Location needs attention'}</Text>
    {available && <Text style={styles.muted}>{state.lastSentAt ? `Last sent ${new Date(state.lastSentAt).toLocaleTimeString()}` : 'Waiting for your first GPS position.'}</Text>}
    {state.error ? <Text style={styles.error}>{state.error}</Text> : null}
    {message ? <Text accessibilityRole="alert" style={styles.muted}>{message}</Text> : null}
    {available && <Button quiet title="Retry location sharing" disabled={busy} onPress={() => { void run(() => startTracking(), 'Location sharing started.'); }} />}
    <Button quiet title="Enable delivery alerts" disabled={busy} onPress={() => { void run(() => registerAlerts(), 'Delivery alerts enabled.'); }} />
    <Button quiet title="Open device settings" onPress={() => { void Linking.openSettings().catch(() => setMessage('Open your device settings to adjust location and notifications.')); }} />
  </View>;
}
