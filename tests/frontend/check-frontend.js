const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const frontendRoot = path.resolve(__dirname, '..', '..', 'frontend');
const entryFile = path.join(frontendRoot, 'index.html');

assert.ok(fs.existsSync(entryFile), 'Expected frontend/index.html to exist.');

const html = fs.readFileSync(entryFile, 'utf8');
const linkedAssets = [
  './css/styles.css',
  './js/utils.js',
  './login.html',
  './register.html'
];

assert.match(html, /<title>\s*[^<]+\s*<\/title>/i, 'Expected a page title in index.html.');

for (const asset of linkedAssets) {
  const assetPath = path.resolve(frontendRoot, asset);
  assert.ok(fs.existsSync(assetPath), `Expected linked asset to exist: ${asset}`);
}

console.log('Frontend validation passed.');
