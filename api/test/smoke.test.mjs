import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';

const esm = await import('../dist/index.js');
const cjs = createRequire(import.meta.url)('../dist/index.cjs');

for (const [name, mod] of [['esm', esm], ['cjs', cjs]]) {
  test(`${name}: exports the runtime helpers`, () => {
    for (const k of ['defineBlueApp', 'onBack', 'hasPermission', 'KNOWN_PERMISSIONS', 'PERMISSION_INFO']) {
      assert.ok(k in mod, `missing export ${k}`);
    }
  });

  test(`${name}: defineBlueApp is an identity helper`, () => {
    const mount = () => {};
    assert.equal(mod.defineBlueApp(mount), mount);
  });

  test(`${name}: PERMISSION_INFO covers every known permission`, () => {
    for (const p of mod.KNOWN_PERMISSIONS) assert.ok(mod.PERMISSION_INFO[p], p);
  });
}
