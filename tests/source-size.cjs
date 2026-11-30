const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
function inspect(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const filename = path.join(directory, entry.name);
    if (entry.isDirectory()) inspect(filename);
    else if (/\.(tsx?|cjs)$/.test(filename)) {
      assert.ok(fs.readFileSync(filename, 'utf8').trimEnd().split(/\r?\n/).length <= 200, filename + ' exceeds 200 lines');
    }
  }
}
for (const directory of ['lib', 'components', 'screens', 'src', 'tests']) inspect(directory);
console.log('Source size check passed.');
