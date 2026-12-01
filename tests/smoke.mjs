import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium, expect } from '@playwright/test';
const root = path.resolve('dist');
const server = createServer(async (request, response) => {
  const filename = path.resolve(root, '.' + decodeURIComponent(request.url.split('?')[0]));
  if (!filename.startsWith(root + path.sep) && filename !== root) { response.writeHead(403).end(); return; }
  try {
    const file = filename === root ? path.join(root, 'index.html') : filename;
    const mime = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png' };
    response.setHeader('Content-Type', mime[path.extname(file)] || 'application/octet-stream');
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
  await page.goto(`http://127.0.0.1:${server.address().port}`);
  await expect(page.getByText('Connection setup required').or(page.getByText('Sign in', { exact: true }))).toBeVisible();
  await expect(page.getByText('DELIVERY / RIDER')).toBeVisible();
  await page.screenshot({ path: 'test-results/rider-setup.png', fullPage: true });
  expect(errors).toEqual([]);
  console.log('Rider setup screen renders at mobile width without runtime errors.');
} finally { await browser?.close(); await new Promise(resolve => server.close(resolve)); }
