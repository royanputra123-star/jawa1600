import test from 'node:test';
import assert from 'node:assert/strict';
import {access} from 'node:fs/promises';
import {FAMILY_ROSTER} from '../src/family-roster.js';
import {familyPortrait} from '../src/family-portraits.js';

test('seluruh wangsa memiliki ilustrasi sesuai jenis kelamin dan aset ada', async () => {
 assert.equal(FAMILY_ROSTER.length,58);
 for (const p of FAMILY_ROSTER) {
  const result=familyPortrait(p.id,p.age);
  assert.ok(result);
  if(p.relationship==='Kepala keluarga') assert.equal(result.gender,'laki-laki');
  if(p.relationship==='Pasangan') assert.equal(result.gender,'perempuan');
  assert.match(result.path,new RegExp(result.gender==='perempuan'?'wanita':'pria'));
  await access(new URL(result.path, new URL('../web/',import.meta.url)));
 }
 for(const id of [1075,1080,1084,1088,1093,1098,1102,1106,1110,1114,1119,1123,1128]) assert.equal(familyPortrait(id,20).gender,'perempuan');
 for(const id of [1073,1074,1078,1079,1083,1087,1089,1092,1094,1097,1101,1105,1109,1113,1115,1118,1122,1124,1127]) assert.equal(familyPortrait(id,20).gender,'laki-laki');
 assert.match(familyPortrait(1075,17).path,/anak2/);
 assert.match(familyPortrait(1075,18).path,/dewasa/);
 assert.equal(familyPortrait(9999,20),null);
 assert.equal(familyPortrait(1071,-1),null);
});
