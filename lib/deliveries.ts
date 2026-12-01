import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { client } from './client';
import type { Order, Offer } from './api';
type Item = { id: string; order_id: string; name: string; quantity: number; unit_kobo: number };
type Pickup = { name: string; pickup_address: string; pickup_lat: number; pickup_lng: number };
type Result = PromiseLike<{ data: unknown; error: { message: string } | null }>;
export function useDeliveries(userId: string) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [items, setItems] = useState<Item[]>([]);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [available, setAvailable] = useState(false);
  const [pickup, setPickup] = useState<Pickup | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const locked = useRef(false);
  const refresh = useCallback(async () => {
    try {
      const results = await Promise.all([
        client.from('orders').select('*').eq('rider_id', userId).order('created_at', { ascending: false }).limit(100),
        client.from('offers').select('*').eq('rider_id', userId).eq('status', 'pending'),
        client.from('riders').select('available').eq('id', userId).maybeSingle(),
        client.from('settings').select('*').eq('id', 'store').single(),
      ]);
      for (const result of results) if (result.error) throw result.error;
      const nextOrders = results[0].data as unknown as Order[];
      setOrders(nextOrders); setOffers(results[1].data as Offer[]);
      setAvailable(Boolean(results[2].data?.available)); setPickup(results[3].data);
      const activeIds = nextOrders.filter(order => !['delivered', 'cancelled'].includes(order.status)).map(order => order.id);
      if (activeIds.length) {
        const result = await client.from('order_items').select('id,order_id,name,quantity,unit_kobo').in('order_id', activeIds);
        if (result.error) throw result.error;
        setItems(result.data);
      } else setItems([]);
      setError('');
    } catch (problem) { setError(problem instanceof Error ? problem.message : (problem as { message?: string }).message || 'Could not refresh deliveries. Check your connection and retry.'); }
    finally { setLoading(false); }
  }, [userId]);
  useEffect(() => {
    const initial = setTimeout(() => { void refresh(); }, 0);
    const timer = setInterval(() => { void refresh(); }, 15000);
    const subscription = AppState.addEventListener('change', state => { if (state === 'active') void refresh(); });
    const channel = client.channel(`rider-${userId}`)
      .on('postgres_changes', { event: '*', schema: 'public', table: 'orders', filter: `rider_id=eq.${userId}` }, () => { void refresh(); })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'offers', filter: `rider_id=eq.${userId}` }, () => { void refresh(); }).subscribe();
    return () => { clearTimeout(initial); clearInterval(timer); subscription.remove(); void client.removeChannel(channel); };
  }, [refresh, userId]);
  async function perform(action: () => Result) {
    if (locked.current) return false;
    locked.current = true; setBusy(true); setError('');
    try {
      const { data, error: problem } = await action();
      if (problem) throw new Error(problem.message);
      if (data && typeof data === 'object' && 'error' in data) throw new Error(String(data.error));
      await refresh(); return true;
    } catch (problem) {
      await refresh();
      setError(problem instanceof Error ? problem.message : 'The update failed. Refresh and retry.'); return false;
    } finally { locked.current = false; setBusy(false); }
  }
  return { orders, items, offers, pickup, available, loading, error, busy, refresh, perform };
}
