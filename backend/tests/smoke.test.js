const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const serverFile = path.join(projectRoot, 'server.js');
const packageFile = path.join(projectRoot, 'package.json');

assert.ok(fs.existsSync(serverFile), 'Expected backend/server.js to exist.');
assert.ok(fs.existsSync(packageFile), 'Expected backend/package.json to exist.');

const serverSource = fs.readFileSync(serverFile, 'utf8');
const packageJson = JSON.parse(fs.readFileSync(packageFile, 'utf8'));

assert.match(serverSource, /app\.get\(['"`]\/api\/health['"`]/, 'Expected /api/health route.');
assert.equal(packageJson.main, 'server.js', 'Expected package main entry to be server.js.');
assert.equal(packageJson.name, 'startup-idea-analyser-backend', 'Unexpected backend package name.');

console.log('Backend smoke test passed.');
