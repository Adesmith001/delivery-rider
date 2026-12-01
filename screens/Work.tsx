import { useState } from 'react';
import { ScrollView, Text, View } from 'react-native';
import { client } from '../lib/client';
import { useDeliveries } from '../lib/deliveries';
import { styles } from '../lib/theme';
import { Button } from '../components/Button';
import { Job, money } from '../components/Job';
export function Work({ userId }: { userId: string }) {
  const deliveries = useDeliveries(userId);
  const [history, setHistory] = useState(false);
  const current = deliveries.orders.filter(order => !['delivered', 'cancelled'].includes(order.status));
  const previous = deliveries.orders.filter(order => ['delivered', 'cancelled'].includes(order.status));
  return <ScrollView contentContainerStyle={styles.content}>
    <View style={styles.row}><Text style={styles.label}>DELIVERY / RIDER</Text><Text style={styles.muted}>{deliveries.available ? 'On duty' : 'Off duty'}</Text></View>
    <Text style={styles.title}>{history ? 'Your deliveries.' : 'Ready for the road.'}</Text>
    <View style={styles.row}><View style={{ flex: 1 }}><Button quiet title={history ? 'Current delivery' : 'Delivery history'} onPress={() => setHistory(value => !value)} /></View>
      <View style={{ flex: 1 }}><Button quiet title="Refresh" onPress={() => { void deliveries.refresh(); }} /></View></View>
    {deliveries.error ? <Text accessibilityRole="alert" style={styles.error}>{deliveries.error}</Text> : null}
    {deliveries.loading ? <Text style={styles.body}>Loading deliveries…</Text> : history ? <>
      <Text style={styles.muted}>Your most recent 100 deliveries</Text>
      {previous.length ? previous.map(order => <View key={order.id} style={styles.panel}><Text style={styles.label}>{order.status.toUpperCase()}</Text>
        <Text style={styles.body}>#{order.id.slice(0, 8)} · {order.address.name}</Text><Text style={styles.heading}>{money(order.total_kobo)}</Text>
        <Text style={styles.muted}>{new Date(order.created_at).toLocaleDateString()} · {order.payment_method === 'cash' ? order.cash_reconciled ? 'Cash reconciled' : 'Cash reconciliation pending' : 'Online payment'}</Text></View>) : <Text style={styles.body}>Completed deliveries will appear here.</Text>}
    </> : <>
      <View style={styles.panel}><Text style={styles.heading}>{deliveries.available ? 'You’re on duty' : 'Go on duty'}</Text>
        <Text style={styles.muted}>{current.length ? 'Finish your current delivery before going off duty.' : 'Dispatch can assign deliveries while you’re on duty.'}</Text>
        <Button title={deliveries.available ? 'Go off duty' : 'Go on duty'} disabled={deliveries.busy || (deliveries.available && current.length > 0)} onPress={() => { void deliveries.perform(() => client.rpc('set_rider_availability', { p_available: !deliveries.available })); }} />
      </View>
      {current.map(order => <Job key={order.id} order={order} deliveries={deliveries} />)}
      {!current.length && <View style={styles.panel}><Text style={styles.heading}>No active delivery</Text><Text style={styles.muted}>Your next assigned delivery will appear here. Refresh if dispatch has just assigned a job.</Text></View>}
    </>}
    <Button quiet title="Sign out" disabled={deliveries.busy} onPress={() => { void deliveries.perform(async () => ({ ...await client.auth.signOut(), data: null })); }} />
  </ScrollView>;
}
