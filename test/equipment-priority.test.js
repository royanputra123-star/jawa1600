import test from 'node:test';
import assert from 'node:assert/strict';
import {allocateEquipmentBlocks,slotEquipmentDetails,slotStats} from '../src/military-system.js';

test('alokasi campuran mendahulukan T3 lalu T2 lalu T1 untuk senjata dan zirah',()=>{
 const input={troops:4500,weapons:[5000,2100,1000],armour:[2000,1000,3000]};
 const original=structuredClone(input);
 assert.deepEqual(slotEquipmentDetails(input),{
  blocks:4,weapons:{active:[1,2,1],unarmedBlocks:0,bonus:8},
  armour:{active:[0,1,3],unarmedBlocks:0,bonus:11}
 });
 assert.deepEqual(slotStats(input),{baseAtk:88,baseDef:71,atk:88,def:71});
 assert.deepEqual(input,original);
});
test('blok tidak lengkap dan sisa prajurit tidak mendapatkan bonus; level tidak dicampur',()=>{
 const d=slotEquipmentDetails({troops:3999,weapons:[999,999,1999],armour:[1000,0,0]});
 assert.deepEqual(d.weapons,{active:[0,0,1],unarmedBlocks:2,bonus:3});
 assert.deepEqual(d.armour,{active:[1,0,0],unarmedBlocks:2,bonus:1});
 assert.deepEqual(allocateEquipmentBlocks([1000,1000,1000],0),{active:[0,0,0],unarmedBlocks:0,bonus:0});
 assert.deepEqual(allocateEquipmentBlocks([0,0,10000],10),{active:[0,0,10],unarmedBlocks:0,bonus:30});
});
test('jumlah tidak valid ditolak dan prioritas deterministik tanpa mengubah input',()=>{
 const units=[3000,3000,3000];const before=[...units];
 for(let i=0;i<3;i++)assert.deepEqual(allocateEquipmentBlocks(units,2),{active:[0,0,2],unarmedBlocks:0,bonus:6});
 assert.deepEqual(units,before);
 for(const bad of [[-1,0,0],[1.5,0,0],[Number.MAX_SAFE_INTEGER+1,0,0],[1,2]])assert.throws(()=>allocateEquipmentBlocks(bad,1));
 assert.throws(()=>allocateEquipmentBlocks(units,-1));assert.throws(()=>allocateEquipmentBlocks(units,11));
 assert.throws(()=>slotEquipmentDetails({troops:10001,weapons:units,armour:units}));
});
