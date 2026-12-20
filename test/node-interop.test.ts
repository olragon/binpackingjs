import { describe, it, expect } from 'bun:test';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

// Bun's own require() is lenient about "type": "module", so these run the
// built package under real Node.js, the way consumers load it (#49).
const root = join(import.meta.dir, '..');
const node = Bun.which('node');
const built = existsSync(join(root, 'dist/cjs/index.js')) && existsSync(join(root, 'dist/esm/index.js'));

function runNode(fixture: string) {
  const proc = Bun.spawnSync([node!, join(import.meta.dir, 'fixtures', fixture)], { cwd: root, stderr: 'pipe', stdout: 'pipe' });
  return { code: proc.exitCode, out: proc.stdout.toString(), err: proc.stderr.toString() };
}

describe.skipIf(!node || !built)('Node.js interop (built package)', () => {
  it('require() of binpackingjs, /2d and /3d returns the real exports', () => {
    const r = runNode('require.cjs');
    expect(r.err).toBe('');
    expect(r.out.trim()).toBe('cjs ok');
    expect(r.code).toBe(0);
  });

  it('import of binpackingjs, /2d and /3d returns the real exports', () => {
    const r = runNode('import.mjs');
    expect(r.err).toBe('');
    expect(r.out.trim()).toBe('esm ok');
    expect(r.code).toBe(0);
  });
});
