import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import { client, configured } from './client';

type AuthState = { session: Session | null; ready: boolean; allowed: boolean; error: string; refresh: () => void };
const Context = createContext<AuthState | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(!configured);
  const [allowed, setAllowed] = useState(false);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    if (!configured) return;
    client.auth.getSession().then(({ data, error: problem }) => {
      setSession(data.session); setError(problem?.message || ''); setReady(true);
    }).catch(problem => { setError(String(problem)); setReady(true); });
    const { data } = client.auth.onAuthStateChange((_event, current) => {
      setAllowed(false); setSession(current);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!session) return;
    let active = true;
    client.from('profiles').select('role,active').eq('id', session.user.id).single().then(({ data, error: problem }) => {
      if (!active) return;
      setAllowed(data?.role === 'rider' && data.active === true);
      setError(problem?.message || (data?.role !== 'rider' || !data?.active ? 'Your account needs an active rider invitation. Contact dispatch.' : ''));
    });
    return () => { active = false; };
  }, [session, revision]);
  return <Context.Provider value={{ session, ready, allowed, error, refresh: () => setRevision(v => v + 1) }}>{children}</Context.Provider>;
}
export function useAuth() {
  const auth = useContext(Context);
  if (!auth) throw new Error('AuthProvider is required');
  return auth;
}
