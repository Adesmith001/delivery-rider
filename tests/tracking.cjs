const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
function fixture() {
  let handler, registered = false, session = true, uploadError = null;
  let state = { enabled: false, lastSentAt: null, error: '' };
  const uploads = [], requests = [], starts = [];
  const position = (latitude = 6.44) => ({ timestamp: Date.now(), coords: { latitude, longitude: 3.47, accuracy: 15 } });
  const location = {
    Accuracy: { Balanced: 3 }, hasServicesEnabledAsync: async () => true,
    requestForegroundPermissionsAsync: async () => { requests.push('foreground'); return { granted: true }; },
    requestBackgroundPermissionsAsync: async () => { requests.push('background'); return { granted: true }; },
    getForegroundPermissionsAsync: async () => ({ granted: true }), getBackgroundPermissionsAsync: async () => ({ granted: true }),
    hasStartedLocationUpdatesAsync: async () => registered,
    startLocationUpdatesAsync: async (name, options) => { registered = true; starts.push({ name, options }); },
    stopLocationUpdatesAsync: async () => { registered = false; }, getCurrentPositionAsync: async () => position(),
  };
  const dependencies = {
    'expo-location': location,
    'expo-task-manager': { isTaskDefined: () => false, defineTask: (_name, callback) => { handler = callback; }, isAvailableAsync: async () => true },
    './client': { client: { rpc: async (_name, input) => { uploads.push(input); return { error: uploadError }; }, auth: { getSession: async () => ({ data: { session: session ? {} : null } }) } } },
    './tracking-state': { readTrackingState: async () => state, writeTrackingState: async changes => { state = { ...state, ...changes }; } },
  };
  const module = { exports: {} };
  const code = ts.transpile(fs.readFileSync('lib/tracking.native.ts', 'utf8'), { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 });
  vm.runInNewContext(`(function(require,module,exports){${code}\n})`, {})(name => dependencies[name], module, module.exports);
  return { api: module.exports, location, uploads, requests, starts, position, state: () => state, run: event => handler(event), signOut: () => { session = false; }, failUploads: problem => { uploadError = problem; } };
}
test('native tracking configures background delivery and uploads only the newest position', async () => {
  const f = fixture();
  await f.api.startTracking();
  assert.equal(f.requests.join(','), 'foreground,background');
  assert.equal(f.starts[0].options.timeInterval, 10000);
  assert.equal(f.starts[0].options.distanceInterval, 0);
  assert.equal(f.state().enabled, true);
  await f.run({ data: { locations: [f.position(6.40), f.position(6.45)] } });
  assert.equal(f.uploads.at(-1).p_lat, 6.45);
  assert.ok(f.state().lastSentAt);
  await f.api.stopTracking();
  assert.equal(f.state().enabled, false);
});
test('restore avoids permission prompts and signed-out tasks stop uploading', async () => {
  const f = fixture();
  await f.api.startTracking(false);
  assert.equal(f.requests.length, 0);
  f.signOut();
  const before = f.uploads.length;
  await f.run({ data: { locations: [f.position()] } });
  assert.equal(f.uploads.length, before);
  assert.equal(f.state().enabled, false);
});
test('permission denial and stale GPS remain actionable', async () => {
  const f = fixture();
  f.location.requestBackgroundPermissionsAsync = async () => ({ granted: false });
  await assert.rejects(f.api.startTracking(), /Enable Always location access/);
  assert.equal(f.starts.length, 0);
  const stale = { ...f.position(), timestamp: Date.now() - 180000 };
  await f.run({ data: { locations: [stale] } });
  assert.equal(f.uploads.length, 0);
  assert.match(f.state().error, /fresh GPS position/);
});
test('failed location uploads retry with the next position', async () => {
  const f = fixture();
  f.failUploads({ message: 'Network unavailable' });
  await f.run({ data: { locations: [f.position()] } });
  assert.equal(f.state().error, 'Network unavailable');
  f.failUploads(null);
  await f.run({ data: { locations: [f.position(6.46)] } });
  assert.equal(f.state().error, '');
  assert.equal(f.uploads.at(-1).p_lat, 6.46);
});
test('sign-out cleanup cancels a location start waiting for permission', async () => {
  const f = fixture();
  let grant;
  const permission = new Promise(resolve => { grant = resolve; });
  f.location.requestForegroundPermissionsAsync = async () => { await permission; return { granted: true }; };
  const start = f.api.startTracking();
  await new Promise(resolve => setImmediate(resolve));
  await f.api.stopTracking();
  grant();
  await start;
  assert.equal(f.starts.length, 0);
  assert.equal(f.state().enabled, false);
});
