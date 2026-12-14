import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createUnmappedRegions,validateRegions,canOperateRegion} from '../src/region-system.js';
import {slotStats,strikeDamage,maintenanceMilli,validateFormation} from '../src/military-system.js';
import {produceEquipment} from '../src/industry-system.js';
import {newTurnState,advancePhase,resolveTurnEvent,validateTurnState} from '../src/turn-system.js';
import {drawEvent,resolveFallback} from '../src/event-system.js';
import {saveSlot,loadSlot} from '../src/save-system.js';
import {calendar} from '../src/rules.js';
const map=JSON.parse(readFileSync(new URL('../assets/map/wilayah_47.json',import.meta.url)));
const kingdoms=['Singasari','Kadiri'];

test('struktur wilayah: kosong aman, referensi buruk dan identitas duplikat ditolak',()=>{
 const regions=createUnmappedRegions(map);
 assert.equal(regions.length,47); assert.deepEqual(validateRegions(regions,kingdoms),[]); assert.equal(canOperateRegion(regions,'region-01'),false);
 let r=structuredClone(regions);r[0].legalOwnerId='tidak-ada';assert.ok(validateRegions(r,kingdoms).some(x=>x.includes('legalOwnerId')));
 r=structuredClone(regions);r[1].parentCityId='region-99';assert.ok(validateRegions(r,kingdoms).some(x=>x.includes('induk')));
 r=structuredClone(regions);r[0].neighborsSea.push('region-99');assert.ok(validateRegions(r,kingdoms).some(x=>x.includes('jalur tidak valid')));
 r=structuredClone(regions);r[1].id=r[0].id;assert.ok(validateRegions(r,kingdoms).some(x=>x.includes('duplikat')));
 r=structuredClone(regions);r[0].verified=true;assert.ok(validateRegions(r,kingdoms).some(x=>x.includes('belum lengkap')));assert.equal(canOperateRegion(r,r[0].id,kingdoms),false);
 Object.assign(r[0],{canonicalId:5,name:'Malang',kingdomId:'Singasari',legalOwnerId:'Singasari',controllerId:'Singasari'});
 assert.deepEqual(validateRegions(r,kingdoms),[]);assert.equal(canOperateRegion(r,r[0].id,kingdoms),true);
 r[0].name='Nama rekaan';assert.equal(canOperateRegion(r,r[0].id,kingdoms),false);
});
test('ATK DEF blok lengkap, pemeliharaan, batas barisan dan benteng',()=>{
 assert.deepEqual(slotStats({troops:4000,weapons:[4000,0,0],armour:[0,4000,0]}),{baseAtk:84,baseDef:68,atk:84,def:68});
 assert.equal(slotStats({troops:4000,weapons:[3999,0,0],armour:[0,0,0]}).atk,83);
 assert.equal(slotStats({troops:4000,weapons:[0,0,4000],armour:[0,0,0]}).atk,92);
 assert.equal(slotStats({troops:4000,weapons:[4000,0,0],armour:[0,0,0],attackBonusPercent:50}).atk,117);
 assert.equal(strikeDamage({troops:4000,attackerAtk:84,defenderDef:68}),640);
 assert.equal(strikeDamage({troops:4000,attackerAtk:84,defenderDef:68,fortified:true}),428);
 assert.equal(maintenanceMilli(8000),32000);
 assert.equal(validateFormation(Array.from({length:5},(_,i)=>({troops:10000,generalId:String(i)}))),true);
 assert.equal(validateFormation(Array.from({length:6},(_,i)=>({troops:10000,generalId:String(i)}))),false);
 assert.equal(validateFormation([{troops:1,generalId:'a'},{troops:1,generalId:'a'}]),false);
 assert.equal(slotStats({troops:1000,weapons:[1000,1000,0],armour:[0,0,0]}).atk,22);
});
test('bengkel menggunakan resep & stok tanpa negatif',()=>{
 const input={category:'senjata',itemTier:2,workshopTier:1,stock:{iron:100,coal:3}};
 assert.deepEqual(produceEquipment(input),{amount:3,stock:{iron:94,coal:0}});assert.equal(input.stock.iron,100);
 assert.equal(produceEquipment({category:'zirah',itemTier:3,workshopTier:4,stock:{iron:9999,coal:9999}}).amount,90);
 assert.throws(()=>produceEquipment({...input,stock:{iron:-1,coal:0}}));
});
function handlers(){
 const h={};for(let i=1;i<=8;i++) h[i]=(data)=>{if (data.phases) data.phases.push(i)};
 h[9]=(data,turn)=>{const card=drawEvent({turn,rngState:data.rng,candidates:[],fallbackTargets:['city'],coinsMilli:data.coinsMilli});data.rng=card.rngState;return card;};
 h[10]=(data,turn)=>{if (data.phases) data.phases.push(10);return turn===1212?'won':'active';};return h;
}
const resolve=(data,card,choice)=>{const s=resolveFallback({coinsMilli:data.coinsMilli,legitimacy:data.legitimacy,cityOpinion:data.cityOpinion,pendingEvent:card},choice); data.coinsMilli=s.coinsMilli;data.legitimacy=s.legitimacy;data.cityOpinion=s.cityOpinion;};
test('fase berurutan: event menahan turn, gagal tidak mengubah state, save/load dan efek satu kali',()=>{
 let s=newTurnState({phases:[],rng:1,coinsMilli:1000,legitimacy:5,cityOpinion:{city:60}});
 assert.throws(()=>advancePhase(s,{}));assert.equal(s.phase,1);
 assert.throws(()=>advancePhase(s,{1:d=>{d.coinsMilli=-1;throw Error('gagal')}}));assert.equal(s.data.coinsMilli,1000);
 for(let i=1;i<=9;i++)s=advancePhase(s,handlers());
 assert.equal(s.phase,9);assert.throws(()=>advancePhase(s,handlers()));assert.throws(()=>resolveTurnEvent(s,'X',resolve));
 const store=new Map(),storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
 saveSlot(storage,'slot-1',{version:1,turn:s.turn,seed:1,rngState:s.data.rng,state:s},validateTurnState);
 s=loadSlot(storage,'slot-1',validateTurnState).state;
 s=resolveTurnEvent(s,'A',resolve);assert.equal(s.data.coinsMilli,0);assert.equal(s.data.cityOpinion.city,61);
 assert.throws(()=>resolveTurnEvent(s,'A',resolve));s=advancePhase(s,handlers());assert.equal(s.turn,2);assert.deepEqual(s.data.phases,[1,2,3,4,5,6,7,8,10]);
});
test('kerangka fase berjalan 1.212 turn dengan data uji eksplisit, bukan simulasi kampanye',()=>{
 let s=newTurnState({rng:123,coinsMilli:0,legitimacy:5,cityOpinion:{city:60}}),h=handlers();
 for(let t=1;t<=1212;t++){
  assert.equal(s.turn,t);if(t===780)assert.deepEqual(calendar(t),{year:1564,month:12});if(t===781)assert.deepEqual(calendar(t),{year:1565,month:1});
  for(let i=1;i<=9;i++)s=advancePhase(s,h);s=resolveTurnEvent(s,'B',resolve);s=advancePhase(s,h);
 }
 assert.equal(s.turn,1212);assert.equal(s.status,'won');assert.equal(s.lastCompletedTurn,1212);assert.throws(()=>advancePhase(s,h));
});
