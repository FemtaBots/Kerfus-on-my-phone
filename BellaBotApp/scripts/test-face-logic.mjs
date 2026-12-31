import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import ts from 'typescript';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const source = readFileSync(join(root, 'src/faceLogic.ts'), 'utf8');
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2020 },
}).outputText;
const moduleUrl = `data:text/javascript;base64,${Buffer.from(compiled).toString('base64')}`;
const logic = await import(moduleUrl);

assert.deepEqual(logic.FACE_NAMES, [
  'default',
  'happy',
  'cute',
  'wink',
  'dizzy',
  'sleepy',
  'angry',
]);
assert.equal(logic.DEFAULT_FACE, 'default');
assert.equal(logic.CUTE_FACE, 'cute');
assert.equal(logic.WINK_FACE, 'wink');
assert.equal(logic.LONG_PRESS_MS, 450);

let face = logic.DEFAULT_FACE;
const seen = new Set([face]);
for (let i = 0; i < logic.FACE_NAMES.length; i += 1) {
  face = logic.nextTapFace(face);
  seen.add(face);
}
assert.equal(face, logic.DEFAULT_FACE);
assert.equal(seen.size, 7);

assert.equal(logic.shouldIdleWink(20_000, 0, 0, 'default'), true);
assert.equal(logic.shouldIdleWink(3_000, 0, 0, 'default'), false);
assert.equal(logic.shouldIdleWink(20_000, 0, 0, 'wink'), false);
assert.equal(logic.shouldIdleWink(15_000, 0, 10_000, 'default'), false);

const faceScreen = readFileSync(join(root, 'src/screens/FaceScreen.tsx'), 'utf8');
assert.match(faceScreen, /resizeMode="contain"/);
assert.match(faceScreen, /delayLongPress=\{LONG_PRESS_MS\}/);
assert.match(faceScreen, /showFace\(CUTE_FACE\)/);
assert.match(faceScreen, /showFace\(WINK_FACE\)/);
assert.match(faceScreen, /showFace\(DEFAULT_FACE\)/);
for (const name of logic.FACE_NAMES) {
  assert.match(faceScreen, new RegExp(`assets/faces/${name}\\.webp`));
}

const app = readFileSync(join(root, 'App.tsx'), 'utf8');
assert.match(app, /FaceScreen/);
assert.doesNotMatch(app, /LoginScreen/);

console.log('face logic tests passed');
