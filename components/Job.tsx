import { useState } from 'react';
import { Linking, Pressable, Text, TextInput, View } from 'react-native';
import { client } from '../lib/client';
import type { Order } from '../lib/api';
import type { useDeliveries } from '../lib/deliveries';
import { colors, styles } from '../lib/theme';
import { Button } from './Button';
export const money = (amount: number) => `₦${(amount / 100).toLocaleString('en-NG', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
export function Job({ order, deliveries }: { order: Order; deliveries: ReturnType<typeof useDeliveries> }) {
  const [pin, setPin] = useState('');
  const [cash, setCash] = useState(false);
  const [linkError, setLinkError] = useState('');
  const pickup = deliveries.pickup;
  const picked = order.status === 'picked_up';
  const terminal = ['delivered', 'cancelled', 'delivery_exception'].includes(order.status);
  async function navigate() {
    const destination = picked ? `${order.address.lat},${order.address.lng}` : pickup ? `${pickup.pickup_lat},${pickup.pickup_lng}` : null;
    if (!destination) { setLinkError('Pickup location is unavailable. Contact dispatch.'); return; }
    try { await Linking.openURL(`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}&travelmode=driving`); }
    catch { setLinkError('Navigation could not open. Use the address shown below.'); }
  }
  return <View style={styles.panel}>
    <View style={styles.row}><Text style={styles.label}>{order.status.replaceAll('_', ' ').toUpperCase()}</Text><Text style={styles.muted}>#{order.id.slice(0, 8)}</Text></View>
    <Text style={styles.heading}>{picked ? 'Deliver to the customer' : terminal ? 'Delivery record' : 'Collect from the store'}</Text>
    {!picked && !terminal && <><Text style={styles.body}>{pickup?.name}</Text><Text style={styles.muted}>{pickup?.pickup_address || 'Loading pickup location…'}</Text></>}
    <Text style={styles.body}>{order.address.name}</Text><Text style={styles.muted}>{order.address.address}</Text>
    {!terminal && <Button quiet title="Call customer" onPress={() => { void Linking.openURL(`tel:${order.address.phone.replace(/\D/g, '')}`).catch(() => setLinkError(`Call ${order.address.phone} to reach the customer.`)); }} />}
    {deliveries.items.filter(item => item.order_id === order.id).map(item => <Text key={item.id} style={styles.body}>{item.quantity} × {item.name}</Text>)}
    <Text style={styles.heading}>{money(order.total_kobo)}</Text>
    <Text style={styles.muted}>{order.payment_method === 'cash' ? order.cash_collected ? 'Cash collected' : 'Collect cash at delivery' : `Online payment · ${order.payment_status}`}</Text>
    {order.exception_reason ? <Text style={styles.error}>{order.exception_reason}</Text> : null}
    {!terminal && <Button quiet title={picked ? 'Navigate to customer' : 'Navigate to pickup'} onPress={navigate} />}
    {linkError ? <Text style={styles.error}>{linkError}</Text> : null}
    {order.status === 'ready' && <Button title="Confirm pickup" disabled={deliveries.busy} onPress={() => { void deliveries.perform(() => client.rpc('transition_order', { p_order_id: order.id, p_status: 'picked_up' })); }} />}
    {['placed', 'preparing'].includes(order.status) && <Text style={styles.muted}>Wait for the store to mark this order ready before confirming pickup.</Text>}
    {picked && <>
      <Text style={styles.body}>Ask the customer for their delivery PIN.</Text>
      <TextInput accessibilityLabel="Delivery PIN" value={pin} onChangeText={setPin} keyboardType="number-pad" style={styles.input} />
      {order.payment_method === 'cash' && <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: cash }} onPress={() => setCash(value => !value)} style={styles.row}>
        <Text style={{ fontSize: 24, color: colors.green }}>{cash ? '☑' : '☐'}</Text><Text style={[styles.body, { flex: 1 }]}>I collected the full {money(order.total_kobo)} in cash</Text>
      </Pressable>}
      <Button title="Complete delivery" disabled={deliveries.busy || !pin.trim() || (order.payment_method === 'cash' && !cash)} onPress={() => { void deliveries.perform(() => client.rpc('transition_order', { p_order_id: order.id, p_status: 'delivered', p_pin: pin.trim(), p_cash_collected: cash })); }} />
      <Button quiet title="Report failed handoff" disabled={deliveries.busy} onPress={() => { void deliveries.perform(() => client.rpc('transition_order', { p_order_id: order.id, p_status: 'delivery_exception' })); }} />
    </>}
  </View>;
}
