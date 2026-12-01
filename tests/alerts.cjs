const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');
function fixture() {
  const storage = new Map(), calls = [];
  let granted = true, failure = null, listener;
  const dependencies = {
    'react-native': { Platform: { OS: 'android' } }, 'expo-device': { isDevice: true },
    'expo-constants': { __esModule: true, default: { easConfig: { projectId: 'fixture-project' } } },
    'expo-notifications': {
      AndroidImportance: { MAX: 7 }, setNotificationHandler: () => {},
      setNotificationChannelAsync: async () => {},
      getPermissionsAsync: async () => ({ granted }), requestPermissionsAsync: async () => ({ granted }),
      getExpoPushTokenAsync: async () => ({ data: 'ExponentPushToken[fixture]' }),
      addPushTokenListener: callback => { listener = callback; return { remove: () => { listener = null; } }; },
    },
    '@react-native-async-storage/async-storage': { __esModule: true, default: {
      getItem: async key => storage.get(key), setItem: async (key, value) => { storage.set(key, value); }, removeItem: async key => { storage.delete(key); },
    } },
    './client': { client: {
      rpc: async (name, args) => { calls.push([name, args.p_token]); return { error: failure }; },
      from: table => ({ delete: () => ({ eq: async (field, value) => { calls.push([table, field, value]); return { error: failure }; } }) }),
    } },
  };
  const module = { exports: {} };
  const code = ts.transpile(fs.readFileSync('lib/alerts.native.ts', 'utf8'), { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 });
  vm.runInNewContext(`(function(require,module,exports){${code}\n})`, { process: { env: {} } })(name => dependencies[name], module, module.exports);
  return { api: module.exports, storage, calls, deny: () => { granted = false; }, fail: problem => { failure = problem; }, rotate: () => listener?.() };
}
test('push registration claims the installation token and sign-out removes it', async () => {
  const f = fixture();
  await f.api.registerAlerts();
  assert.equal(f.calls[0][0], 'register_push_token');
  assert.equal(f.calls[0][1], 'ExponentPushToken[fixture]');
  assert.equal(f.storage.size, 1);
  await f.api.unregisterAlerts();
  assert.equal(f.calls.at(-1)[0], 'push_tokens');
  assert.equal(f.calls.at(-1)[1], 'token');
  assert.equal(f.storage.size, 0);
});
test('failed enrollment stays disabled and denied permission is actionable', async () => {
  const f = fixture();
  f.fail({ message: 'Connection unavailable' });
  await assert.rejects(f.api.registerAlerts(), /Connection unavailable/);
  assert.equal(f.storage.size, 0);
  f.fail(null); f.deny();
  await assert.rejects(f.api.registerAlerts(), /Allow notifications/);
});
test('push token changes re-register a previously enrolled installation', async () => {
  const f = fixture();
  await f.api.registerAlerts();
  const stop = f.api.watchAlertChanges(message => assert.fail(message));
  f.rotate();
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(f.calls.length, 2);
  stop();
});
