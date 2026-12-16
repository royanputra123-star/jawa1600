import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
test('Android meminta orientasi landscape yang mengikuti rotasi kiri/kanan',()=>{
 const manifest=readFileSync(new URL('../android/app/src/main/AndroidManifest.xml',import.meta.url),'utf8');
 assert.match(manifest,/<activity\b[^>]*android:name="\.MainActivity"[^>]*android:screenOrientation="sensorLandscape"/);
});
