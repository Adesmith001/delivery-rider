import { AppState, Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import { createClient } from '@supabase/supabase-js';
import type { Database } from '../contracts/database.types';

const url = process.env.EXPO_PUBLIC_SUPABASE_URL;
const key = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;
export const configured = Boolean(url && key);
const storage = {
  getItem: (name: string) => Platform.OS === 'web'
    ? Promise.resolve(typeof localStorage === 'undefined' ? null : localStorage.getItem(name))
    : SecureStore.getItemAsync(name),
  setItem: (name: string, value: string) => Platform.OS === 'web'
    ? Promise.resolve(localStorage.setItem(name, value)) : SecureStore.setItemAsync(name, value, { keychainAccessible: SecureStore.AFTER_FIRST_UNLOCK_THIS_DEVICE_ONLY }),
  removeItem: (name: string) => Platform.OS === 'web'
    ? Promise.resolve(localStorage.removeItem(name)) : SecureStore.deleteItemAsync(name),
};
export const client = createClient<Database>(url || 'https://unconfigured.supabase.co', key || 'unconfigured', {
  auth: { storage, autoRefreshToken: true, persistSession: true, detectSessionInUrl: false },
});
if (Platform.OS !== 'web') {
  AppState.addEventListener('change', state => {
    if (state === 'active') client.auth.startAutoRefresh();
    else client.auth.stopAutoRefresh();
  });
}
