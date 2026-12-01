export async function registerAlerts(_requestPermissions = true) { throw new Error('Delivery alerts require the installed Android or iOS rider app.'); }
export async function restoreAlerts() {}
export async function unregisterAlerts() {}
export function watchAlertChanges(_onError: (message: string) => void) { return () => {}; }
