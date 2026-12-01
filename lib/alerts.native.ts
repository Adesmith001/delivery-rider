import { Platform } from 'react-native';
import * as Device from 'expo-device';
import Constants from 'expo-constants';
import { AndroidImportance, addPushTokenListener, getExpoPushTokenAsync, getPermissionsAsync, requestPermissionsAsync, setNotificationChannelAsync, setNotificationHandler } from 'expo-notifications';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { client } from './client';
const key = 'delivery-rider-push-token';
setNotificationHandler({ handleNotification: async () => ({ shouldShowBanner: true, shouldShowList: true, shouldPlaySound: true, shouldSetBadge: false }) });
export async function registerAlerts(requestPermissions = true) {
  if (!Device.isDevice) throw new Error('Delivery alerts require a physical device.');
  const projectId = Constants.easConfig?.projectId || Constants.expoConfig?.extra?.eas?.projectId || process.env.EXPO_PUBLIC_EAS_PROJECT_ID;
  if (!projectId) throw new Error('Link the rider app to its Expo project before enabling delivery alerts.');
  if (Platform.OS === 'android') await setNotificationChannelAsync('deliveries', { name: 'Deliveries', importance: AndroidImportance.MAX });
  const permissions = requestPermissions ? await requestPermissionsAsync() : await getPermissionsAsync();
  if (!permissions.granted) throw new Error('Allow notifications in device Settings to receive delivery alerts.');
  const token = (await getExpoPushTokenAsync({ projectId })).data;
  const { error } = await client.rpc('register_push_token', { p_token: token });
  if (error) throw new Error(error.message);
  await AsyncStorage.setItem(key, token);
}
export async function restoreAlerts() {
  if (await AsyncStorage.getItem(key)) await registerAlerts(false);
}
export async function unregisterAlerts() {
  const token = await AsyncStorage.getItem(key);
  if (!token) return;
  const { error } = await client.from('push_tokens').delete().eq('token', token);
  if (error) throw new Error(error.message);
  await AsyncStorage.removeItem(key);
}
export function watchAlertChanges(onError: (message: string) => void) {
  const subscription = addPushTokenListener(() => {
    void restoreAlerts().catch(problem => onError(problem instanceof Error ? problem.message : 'Could not update delivery alerts. Retry enabling alerts.'));
  });
  return () => subscription.remove();
}
