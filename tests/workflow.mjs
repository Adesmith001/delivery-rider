import { spawnSync } from 'node:child_process';
import { Buffer } from 'node:buffer';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium, expect } from '@playwright/test';
const build = spawnSync(process.execPath, ['node_modules/expo/bin/cli', 'export', '--platform', 'web', '--max-workers', '2', '--output-dir', 'test-results/connected'], {
  env: { ...process.env, EXPO_PUBLIC_SUPABASE_URL: 'https://rider-test.supabase.co', EXPO_PUBLIC_SUPABASE_ANON_KEY: 'fixture-public-key' }, stdio: 'inherit',
});
if (build.status !== 0) throw new Error('Connected fixture export failed');
const root = path.resolve('test-results/connected');
const server = createServer(async (request, response) => {
  const filename = path.resolve(root, '.' + request.url.split('?')[0]);
  if (!filename.startsWith(root + path.sep) && filename !== root) { response.writeHead(403).end(); return; }
  try {
    const file = filename === root ? path.join(root, 'index.html') : filename;
    response.setHeader('Content-Type', path.extname(file) === '.html' ? 'text/html' : path.extname(file) === '.js' ? 'application/javascript' : 'application/octet-stream');
    response.end(await readFile(file));
  } catch { response.writeHead(404).end(); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
let browser;
try {
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const userId = '00000000-0000-4000-8000-000000000001';
  const expires = Math.floor(Date.now() / 1000) + 86400;
  const token = ['eyJhbGciOiJIUzI1NiJ9', Buffer.from(JSON.stringify({ sub: userId, exp: expires, role: 'authenticated' })).toString('base64url'), 'fixture'].join('.');
  await page.addInitScript(({ token, expires, userId }) => localStorage.setItem('sb-rider-test-auth-token', JSON.stringify({ access_token: token, refresh_token: 'fixture-refresh', token_type: 'bearer', expires_at: expires, user: { id: userId, email: 'rider@example.test' } })), { token, expires, userId });
  let order = { id: '00000000-0000-4000-8000-000000000002', rider_id: userId, customer_id: 'customer', status: 'ready', total_kobo: 770000,
    payment_method: 'cash', payment_status: 'pending', cash_collected: false, cash_reconciled: false, created_at: new Date().toISOString(),
    address: { name: 'Tomi Ade', address: '12 Admiralty Way, Lekki Phase 1', phone: '08012345678', lat: 6.44, lng: 3.47 } };
  let failLoad = true;
  let completions = 0;
  let available = true;
  await page.routeWebSocket('wss://rider-test.supabase.co/**', socket => socket.close());
  await page.route('https://rider-test.supabase.co/**', async route => {
    const resource = new URL(route.request().url()).pathname.split('/').pop();
    let data;
    if (resource === 'profiles') data = { role: 'rider', active: true };
    else if (resource === 'orders') {
      if (failLoad) { await route.fulfill({ status: 400, json: { message: 'Connection interrupted. Refresh to retry.' } }); return; }
      data = [order];
    } else if (resource === 'offers') data = [];
    else if (resource === 'riders') data = { available };
    else if (resource === 'settings') data = { name: 'Store', pickup_address: 'Lekki Phase 1', pickup_lat: 6.4474, pickup_lng: 3.4723 };
    else if (resource === 'order_items') data = [{ id: 'item', order_id: order.id, name: 'Jollof Rice & Chicken', quantity: 1, unit_kobo: 650000 }];
    else if (resource === 'set_rider_availability') { available = route.request().postDataJSON().p_available; data = null; }
    else if (resource === 'logout') data = {};
    else if (resource === 'transition_order') {
      const input = route.request().postDataJSON();
      if (input.p_status === 'delivered' && input.p_pin !== '123456') data = { error: 'Delivery PIN is incorrect' };
      else {
        if (input.p_status === 'delivered') { expect(input.p_cash_collected).toBe(true); completions++; }
        order = { ...order, status: input.p_status, cash_collected: input.p_status === 'delivered' };
        data = order;
      }
    } else throw new Error(`Unexpected request ${resource}`);
    await route.fulfill({ json: data });
  });
  await page.goto(`http://127.0.0.1:${server.address().port}`);
  await expect(page.getByText('Connection interrupted. Refresh to retry.')).toBeVisible();
  failLoad = false;
  await page.getByRole('button', { name: 'Refresh', exact: true }).click();
  await expect(page.getByText('Tomi Ade', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Confirm pickup', exact: true }).click();
  await expect(page.getByText('Deliver to the customer')).toBeVisible();
  await page.getByLabel('Delivery PIN').fill('000000');
  await expect(page.getByRole('button', { name: 'Complete delivery', exact: true })).toBeDisabled();
  await page.getByRole('checkbox').click();
  await page.getByRole('button', { name: 'Complete delivery', exact: true }).click();
  await expect(page.getByText('Delivery PIN is incorrect')).toBeVisible();
  await page.getByLabel('Delivery PIN').fill('123456');
  await page.getByRole('button', { name: 'Complete delivery', exact: true }).click();
  await expect(page.getByText('No active delivery')).toBeVisible();
  await page.getByRole('button', { name: 'Delivery history', exact: true }).click();
  await expect(page.getByText('Cash reconciliation pending')).toBeVisible();
  await page.screenshot({ path: 'test-results/rider-history.png', fullPage: true });
  expect(completions).toBe(1);
  await page.getByRole('button', { name: 'Sign out', exact: true }).click();
  await expect(page.getByRole('button', { name: 'Email me a sign-in link', exact: true })).toBeVisible();
  expect(available).toBe(false);
  expect(await page.evaluate(() => localStorage.getItem('sb-rider-test-auth-token'))).toBeNull();
  expect(errors).toEqual([]);
  console.log('Mocked connected rider flow passed retry, pickup, PIN failure, cash collection, history, and sign-out cleanup.');
} finally { await browser?.close(); await new Promise(resolve => server.close(resolve)); }
