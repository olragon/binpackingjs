// Loaded by real Node.js (not Bun) in test/node-interop.test.ts.
// Uses package self-reference, so it resolves through package.json "exports"
// exactly as a consumer's require('binpackingjs') does (#49).
const assert = require('node:assert/strict');

const root = require('binpackingjs');
assert.equal(typeof root.pack2D, 'function', 'binpackingjs: pack2D');
assert.equal(typeof root.pack3D, 'function', 'binpackingjs: pack3D');

const bp2d = require('binpackingjs/2d');
assert.equal(typeof bp2d.pack2D, 'function', 'binpackingjs/2d: pack2D');
assert.equal(typeof bp2d.Packer2D, 'function', 'binpackingjs/2d: Packer2D');

const bp3d = require('binpackingjs/3d');
assert.equal(typeof bp3d.pack3D, 'function', 'binpackingjs/3d: pack3D');
assert.equal(typeof bp3d.Packer3D, 'function', 'binpackingjs/3d: Packer3D');

const r2 = root.pack2D({ bins: [{ width: 100, height: 50 }], boxes: [{ width: 50, height: 50 }, { width: 10, height: 40 }] });
assert.equal(r2.packedBins[0].boxes.length, 2);
const r3 = root.pack3D({
  bins: [{ name: 'Bin', width: 100, height: 100, depth: 100, maxWeight: 1000 }],
  items: [{ name: 'Item', width: 50, height: 50, depth: 50, weight: 10 }],
});
assert.equal(r3.packedBins[0].items.length, 1);

console.log('cjs ok');
