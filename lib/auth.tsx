import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import type { Session } from '@supabase/supabase-js';
import * as Linking from 'expo-linking';
import { client, configured } from './client';
import { stopTracking } from './tracking';

type AuthState = { session: Session | null; ready: boolean; allowed: boolean; error: string; refresh: () => void };
const Context = createContext<AuthState | null>(null);
export function AuthProvider({ children }: { children: ReactNode }) {
  const linkingUrl = Linking.useURL();
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(!configured);
  const [allowedUser, setAllowedUser] = useState<string | null>(null);
  const [error, setError] = useState('');
  const [revision, setRevision] = useState(0);
  useEffect(() => {
    if (ready && !session) void stopTracking().catch(problem => setError(String(problem)));
  }, [ready, session]);
  useEffect(() => {
    if (!configured) return;
    client.auth.getSession().then(({ data, error: problem }) => {
      setSession(data.session); setError(problem?.message || ''); setReady(true);
    }).catch(problem => { setError(String(problem)); setReady(true); });
    const { data } = client.auth.onAuthStateChange((_event, current) => {
      setSession(current);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  useEffect(() => {
    if (!configured || !linkingUrl?.startsWith('delivery-rider:')) return;
    const parameters = new URLSearchParams(linkingUrl.split('#')[1] || linkingUrl.split('?')[1] || '');
    const accessToken = parameters.get('access_token');
    const refreshToken = parameters.get('refresh_token');
    const callbackError = parameters.get('error_description');
    if (callbackError) { queueMicrotask(() => setError(callbackError)); return; }
    if (!accessToken || !refreshToken) return;
    let active = true;
    client.auth.setSession({ access_token: accessToken, refresh_token: refreshToken })
      .then(({ error: problem }) => { if (active && problem) setError(problem.message); })
      .catch(problem => { if (active) setError(String(problem)); });
    return () => { active = false; };
  }, [linkingUrl]);
  useEffect(() => {
    if (!session) return;
    let active = true;
    client.from('profiles').select('role,active').eq('id', session.user.id).single().then(({ data, error: problem }) => {
      if (!active) return;
      setAllowedUser(data?.role === 'rider' && data.active === true ? session.user.id : null);
      setError(problem?.message || (data?.role !== 'rider' || !data?.active ? 'Your account needs an active rider invitation. Contact dispatch.' : ''));
    });
    return () => { active = false; };
  }, [session, revision]);
  return <Context.Provider value={{ session, ready, allowed: Boolean(session && allowedUser === session.user.id), error, refresh: () => setRevision(v => v + 1) }}>{children}</Context.Provider>;
}
export function useAuth() {
  const auth = useContext(Context);
  if (!auth) throw new Error('AuthProvider is required');
  return auth;
}
