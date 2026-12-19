import test from 'node:test';
import assert from 'node:assert/strict';
import {access, readFile} from 'node:fs/promises';
import {FAMILY_ROSTER} from '../src/family-roster.js';
import {OFFICE_ROSTER} from '../src/office-roster.js';
import {newCampaignDraft} from '../src/campaign-state.js';
import {familyPortrait,characterPortrait,PORTRAIT_POOLS} from '../src/family-portraits.js';

test('seluruh karakter draft dan wangsa memiliki potret sesuai gender', async () => {
 const draft=newCampaignDraft();
 assert.equal(FAMILY_ROSTER.length,58);
 assert.equal(draft.characters.length,128);
 for (const p of draft.characters) {
  const result=characterPortrait(p);assert.ok(result, p.name);
  if(p.relationship==='Kepala keluarga') assert.equal(result.gender,'laki-laki');
  if(p.relationship==='Pasangan') assert.equal(result.gender,'perempuan');
  if(p.family)assert.deepEqual(result,familyPortrait(p.id,p.age));
  await access(new URL(result.path, new URL('../web/',import.meta.url)));
 }
 assert.equal(characterPortrait(OFFICE_ROSTER.find(p=>p.id===1066)).gender,'perempuan');
 assert.equal(characterPortrait(draft.characters.find(p=>p.id===1058)).gender,'perempuan');
 for(const id of [1075,1080,1084,1088,1093,1098,1102,1106,1110,1114,1119,1123,1128]) assert.equal(familyPortrait(id,20).gender,'perempuan');
 for(const id of [1073,1074,1078,1079,1083,1087,1089,1092,1094,1097,1101,1105,1109,1113,1115,1118,1122,1124,1127]) assert.equal(familyPortrait(id,20).gender,'laki-laki');
});

test('transisi usia 19 dan hasil stabil, termasuk karakter baru',()=>{
 for(const gender of ['laki-laki','perempuan']){
  const p={id:2001,gender,age:18};
  const child=characterPortrait(p);assert.equal(child.stage,'anak');
  assert.equal(characterPortrait({...p,age:0}).path,child.path);
  assert.equal(characterPortrait(JSON.parse(JSON.stringify(p))).path,child.path);
  const adult=characterPortrait({...p,age:19});assert.equal(adult.stage,'dewasa');
  assert.notEqual(adult.path,child.path);
  assert.equal(characterPortrait({...p,age:90}).path,adult.path);
 }
 assert.equal(familyPortrait(9999,20),null);
 assert.equal(characterPortrait({id:9999,age:20}),null);
 assert.equal(characterPortrait({id:1,age:-1,gender:'perempuan'}),null);
});

test('semua variasi unik dapat dipilih dan berkas tersedia offline',async()=>{
 for(const gender of ['laki-laki','perempuan'])for(const [stage,age] of [['anak',10],['dewasa',25]]){
  const pool=PORTRAIT_POOLS[gender][stage], seen=new Set();
  for(let id=2000;id<4000;id++)seen.add(characterPortrait({id,age,gender}).path);
  assert.deepEqual([...seen].sort(),[...pool].sort());
  for(const path of pool)await access(new URL(path,new URL('../web/',import.meta.url)));
 }
 for(let i=1;i<=6;i++){
  const a=await readFile(new URL(`../assets/karakter/karakter raja/karakter raja ${i}.png`,import.meta.url));
  const b=await readFile(new URL(`../assets/karakter/karakter barat/karakter raja ${i}.png`,import.meta.url));
  assert.deepEqual(a,b);
 }
});
