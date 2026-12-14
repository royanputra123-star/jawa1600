import test from 'node:test';
import assert from 'node:assert/strict';
import {CITIES, RETIRED_CITY_IDS} from '../src/cities.js';
import {calendar,turnFor,clampOpinion,averageOpinion,taxOpinionModifier,rebellionProbability,canRollRebellion,cityRebelTroops,transferMoney,allianceProbability,militaryAccessProbability,canMoveOneEdge} from '../src/rules.js';

test('kalender: batas kampanye, pergantian tahun, dan invers 1.212 turn', () => {
  assert.deepEqual(calendar(1), {year:1500,month:1});
  assert.deepEqual(calendar(12), {year:1500,month:12});
  assert.deepEqual(calendar(13), {year:1501,month:1});
  assert.deepEqual(calendar(780), {year:1564,month:12});
  assert.deepEqual(calendar(781), {year:1565,month:1});
  assert.deepEqual(calendar(1212), {year:1600,month:12});
  for (let n=1;n<=1212;n++) { const d=calendar(n); assert.equal(turnFor(d.year,d.month),n); }
  assert.throws(()=>calendar(0)); assert.throws(()=>calendar(1213)); assert.throws(()=>turnFor(1500,13));
});
test('25 kota revisi dan total dasar sebelum desa', () => {
  assert.equal(CITIES.length,25); assert.equal(new Set(CITIES.map(c=>c.id)).size,25);
  assert.ok(CITIES.every(c=>!RETIRED_CITY_IDS.includes(c.id)));
  assert.equal(CITIES.reduce((s,c)=>s+c.npd,0),456);
  // Persen × NPD adalah integer, hindari membandingkan float.
  assert.equal(CITIES.reduce((s,c)=>s+c.npd*c.sharePercent,0),33640);
  assert.deepEqual(['kerajaan','kadipaten','otonom'].map(s=>CITIES.filter(c=>c.status===s).length),[8,10,7]);
  assert.equal(CITIES.filter(c=>c.capital).length,7);
});
test('opinion individual, rata-rata tanpa pembobotan dan batas modifier pajak', () => {
  assert.equal(averageOpinion([60,70]),65); assert.equal(averageOpinion([]),null);
  assert.equal(clampOpinion(-4),0); assert.equal(clampOpinion(105),100);
  for (const [x,mod] of [[0,-.4],[9.999,-.4],[10,-.25],[24.999,-.25],[25,-.1],[39.999,-.1],[40,-.05],[49.999,-.05],[50,0],[69.999,0],[70,.1],[100,.1]]) assert.equal(taxOpinionModifier(x),mod);
  assert.throws(()=>taxOpinionModifier(101)); assert.throws(()=>clampOpinion(NaN));
});
test('risiko dan cooldown pemberontakan individual', () => {
  for (const [x,p] of [[0,1],[34.999,1],[35,.5],[40,.3],[45,.2],[50,.1],[55,.05],[60,.05],[60.001,.01],[100,.01]]) assert.equal(rebellionProbability(x),p);
  for (let n=101;n<=118;n++) assert.equal(canRollRebellion(n,100,false),false);
  assert.equal(canRollRebellion(119,100,false),true);
  assert.equal(canRollRebellion(119,100,true),false);
  assert.equal(cityRebelTroops(0),5000); assert.equal(cityRebelTroops(60),2000); assert.equal(cityRebelTroops(100),1000);
});
test('transfer atomik, tanpa saldo negatif dan bonus terarah', () => {
  let a=transferMoney({sender:100000,receiver:500,amount:40000,targetOpinion:97,turn:1});
  assert.deepEqual(a,{sender:60000,receiver:40500,targetOpinion:99,bonus:2,lastBonusTurn:1});
  let b=transferMoney({sender:a.sender,receiver:a.receiver,amount:20000,targetOpinion:a.targetOpinion,turn:5,lastBonusTurn:a.lastBonusTurn});
  assert.equal(b.bonus,0); assert.equal(b.sender,40000); assert.equal(b.receiver,60500);
  let c=transferMoney({sender:b.sender,receiver:b.receiver,amount:20000,targetOpinion:b.targetOpinion,turn:6,lastBonusTurn:b.lastBonusTurn});
  assert.equal(c.bonus,1); assert.equal(c.targetOpinion,100);
  assert.throws(()=>transferMoney({sender:1,receiver:0,amount:2,targetOpinion:50,turn:1}));
  assert.throws(()=>transferMoney({sender:1,receiver:0,amount:0,targetOpinion:50,turn:1}));
});
test('probabilitas diplomasi dan gerakan satu edge tanpa menciptakan graf', () => {
  assert.equal(allianceProbability(80),.5); assert.equal(allianceProbability(100),.9);
  assert.throws(()=>allianceProbability(79)); assert.equal(militaryAccessProbability(0),.05); assert.equal(militaryAccessProbability(100),.9);
  const adjacency={a:['b'],b:['a','c'],c:['b']};
  assert.equal(canMoveOneEdge({from:'a',to:'b',adjacency,hasAccess:true,atWar:false}),true);
  assert.equal(canMoveOneEdge({from:'a',to:'c',adjacency,hasAccess:true,atWar:false}),false);
  assert.equal(canMoveOneEdge({from:'a',to:'b',adjacency,hasAccess:false,atWar:false}),false);
  assert.equal(canMoveOneEdge({from:'a',to:'b',adjacency:{},hasAccess:true,atWar:true}),false);
});

test('desa sumber terhubung ke kota yang dipertahankan dan pajak dasar 50', async () => {
 const {VILLAGES}=await import('../src/villages.js');
 assert.equal(VILLAGES.length,22); assert.equal(new Set(VILLAGES.map(v=>v.id)).size,22);
 assert.equal(new Set(VILLAGES.map(v=>v.headId)).size,22);
 assert.ok(VILLAGES.every(v=>CITIES.some(c=>c.id===v.parentCityId)));
 assert.equal(VILLAGES.reduce((s,v)=>s+v.baseTax,0),50);
});
test('pajak kota aditif dan pajak desa terpisah', async () => {
 const {cityTax,villageTax}=await import('../src/rules.js');
 assert.ok(Math.abs(cityTax({npd:36,sharePercent:100,localOpinion:60,modifiers:[.05,.05,.08,.10]}) - 46.08)<1e-9);
 assert.ok(Math.abs(cityTax({npd:11,sharePercent:35,localOpinion:75,modifiers:[.05]}) - 4.4275)<1e-9);
 assert.equal(cityTax({npd:34,sharePercent:100,localOpinion:60,sanjayaYogyakarta:true}),36);
 assert.ok(Math.abs(villageTax({baseTax:3,headIntelligence:70,localOpinion:70,occupied:false,recoveringFromLoot:false})-3.63)<1e-9);
 assert.equal(villageTax({baseTax:3,headIntelligence:null,localOpinion:50,occupied:true,recoveringFromLoot:false}),0);
 assert.equal(villageTax({baseTax:3,headIntelligence:null,localOpinion:50,occupied:false,recoveringFromLoot:true}),0);
});
