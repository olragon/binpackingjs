// Loaded by real Node.js (not Bun) in test/node-interop.test.ts (#49).
import assert from 'node:assert/strict';
import { pack2D, pack3D } from 'binpackingjs';
import { Packer2D } from 'binpackingjs/2d';
import { Packer3D } from 'binpackingjs/3d';

assert.equal(typeof pack2D, 'function');
assert.equal(typeof pack3D, 'function');
assert.equal(typeof Packer2D, 'function');
assert.equal(typeof Packer3D, 'function');

console.log('esm ok');
