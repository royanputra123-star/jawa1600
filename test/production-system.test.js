import test from 'node:test';
import assert from 'node:assert/strict';
import {PRODUCTION_TYPES,processProductionMonth} from '../src/production-system.js';
import {calculateLimitedEconomyMonth} from '../src/monthly-economy.js';
const building=(id,cityId,type,tier=1,workers=100,more={})=>({id,cityId,type,tier,workers,enabled:true,damaged:false,priority:1,...more});
const initial=()=>({lastProcessedTurn:null,coinsMilli:1000,cities:[{id:1,availableWorkers:1000,stock:{tebu:0}},{id:2,availableWorkers:1000,stock:{tebu:5}}],buildings:[building('sugar',1,'gula'),building('field',1,'tebu'),building('sugar2',2,'gula')]});

test('produksi sesuai kapasitas, konsumsi bahan sebelum hasil, stok kota terpisah dan kas dipotong sekali',()=>{
 const s=initial(),before=structuredClone(s),out=processProductionMonth(s,1);
 assert.deepEqual(s,before);assert.deepEqual(out.state.cities,[{id:1,availableWorkers:1000,stock:{tebu:60,gula:60}},{id:2,availableWorkers:1000,stock:{tebu:0,gula:5}}]);
 assert.equal(out.state.coinsMilli,700);assert.equal(out.state.lastProcessedTurn,1);
 assert.deepEqual(out.report.map(r=>[r.buildingId,r.amount,r.costMilli,r.consumed]),[['field',120,100,{}],['sugar',60,100,{tebu:60}],['sugar2',5,100,{tebu:5}]]);
 assert.throws(()=>processProductionMonth(out.state,1));assert.throws(()=>processProductionMonth(out.state,3));
 const loaded=JSON.parse(JSON.stringify(out.state)),next=processProductionMonth(loaded,2);assert.equal(next.state.lastProcessedTurn,2);assert.equal(next.state.cities[0].stock.gula,120);
});
test('biaya, bahan, pekerja, kerusakan dan status menutup produksi tanpa membentuk barang gratis',()=>{
 const s={lastProcessedTurn:null,coinsMilli:100,cities:[{id:1,availableWorkers:1000,stock:{iron:4,coal:1}}],buildings:[building('meriam',1,'meriam'),building('kurang',1,'gula'),building('rusak',1,'sawah',1,100,{damaged:true}),building('mati',1,'sawah',1,100,{enabled:false}),building('kosong',1,'sawah',1,0),building('separuh',1,'sawah',1,50)]};
 const out=processProductionMonth(s,1);assert.equal(out.state.coinsMilli,0);assert.equal(out.state.cities[0].stock.beras,50);assert.equal(out.state.cities[0].stock.meriam,undefined);
 const report=Object.fromEntries(out.report.map(x=>[x.buildingId,x]));assert.equal(report.rusak.reason,'rusak');assert.equal(report.mati.reason,'dinonaktifkan');assert.equal(report.kosong.reason,'tanpa pekerja');
 assert.equal(report.meriam.amount,0);assert.equal(report.meriam.costMilli,0);assert.deepEqual(report.meriam.consumed,{});assert.equal(report.separuh.amount,50);
});
test('resep meriam dan amunisi tidak memproduksi lebih dari bahan tersedia',()=>{
 const s={lastProcessedTurn:null,coinsMilli:200,cities:[{id:1,availableWorkers:1000,stock:{iron:110,coal:41}}],buildings:[building('cannon',1,'meriam',1,100,{priority:2}),building('shot',1,'amunisi')]};
 const out=processProductionMonth(s,1);assert.deepEqual(out.state.cities[0].stock,{iron:8,coal:0,meriam:2,amunisi:1});assert.equal(out.state.coinsMilli,0);
});
test('semua tipe tier 1–3 memiliki konfigurasi positif, tidak valid atau overflow ditolak atomik',()=>{
 assert.ok(Object.keys(PRODUCTION_TYPES).length>=20);
 for(const type of Object.values(PRODUCTION_TYPES))for(let i=0;i<3;i++){assert.ok(type.capacities[i]>0&&type.workers[i]>0&&type.upkeepMilli[i]>0);}
 for(const edit of [x=>x.coinsMilli=-1,x=>x.cities.push(x.cities[0]),x=>x.buildings.push(x.buildings[0]),x=>x.buildings[0].tier=4,x=>x.buildings[0].workers=-1,x=>x.cities[0].availableWorkers=1,x=>x.cities[0].stock.tebu=NaN,x=>x.buildings[0].cityId=3,x=>x.cities[0].stock.gula=Number.MAX_SAFE_INTEGER]){
  const s=initial();edit(s);const before=structuredClone(s);assert.throws(()=>processProductionMonth(s,1));assert.deepEqual(s,before);
 }
 const evil=initial();evil.cities[0].stock.toString=1;assert.throws(()=>processProductionMonth(evil,1));
});
test('ekonomi terbatas terhubung produksi kota menggunakan kas yang sama tanpa membayar dua kali',()=>{
 const input={turn:1,lastProcessedTurn:null,treasury:{numerator:'1001',denominator:'2'},cities:[],buildings:[],workshops:[],cityProduction:{lastProcessedTurn:null,cities:[{id:1,availableWorkers:1000,stock:{}}],buildings:[building('field',1,'sawah')]}};
 const before=structuredClone(input),out=calculateLimitedEconomyMonth(input);
 assert.deepEqual(input,before);assert.deepEqual(out.state.treasury,{numerator:'801',denominator:'2'});assert.equal(out.report.cityProductionUpkeepMilli,100);assert.equal(out.state.cityProduction.cities[0].stock.beras,100);
 assert.throws(()=>calculateLimitedEconomyMonth(out.state));out.state.turn=2;const next=calculateLimitedEconomyMonth(out.state);assert.equal(next.state.cityProduction.cities[0].stock.beras,200);assert.deepEqual(next.state.treasury,{numerator:'601',denominator:'2'});
 const duplicate=structuredClone(input);duplicate.buildings.push({id:'field',enabled:true,priority:0,costMilli:1});assert.throws(()=>calculateLimitedEconomyMonth(duplicate));
});

test('bengkel menggunakan kapasitas dan bahan resep modul perlengkapan lama, tanpa membuat bahan',()=>{
 const s={lastProcessedTurn:null,coinsMilli:500,cities:[{id:5,availableWorkers:100,stock:{iron:100,coal:5}}],buildings:[building('armor',5,'zirah2')]};
 const out=processProductionMonth(s,1);assert.deepEqual(out.state.cities[0].stock,{iron:90,coal:0,zirah2:5});assert.equal(out.report[0].costMilli,500);
 assert.equal(out.state.coinsMilli,0);assert.equal(out.report[0].amount,5);
});

test('kertas dan sutera membutuhkan bahan; pekerja tidak dapat dipakai dua bangunan sekaligus',()=>{
 const s={lastProcessedTurn:null,coinsMilli:500,cities:[{id:1,availableWorkers:200,stock:{kayu:10}}],buildings:[building('paper',1,'kertas'),building('silk',1,'sutera')]};
 const out=processProductionMonth(s,1);assert.equal(out.state.cities[0].stock.kertas,10);assert.equal(out.state.cities[0].stock.kayu,0);assert.equal(out.state.cities[0].stock.sutera,undefined);assert.equal(out.state.coinsMilli,400);
 const over=structuredClone(s);over.cities[0].availableWorkers=199;assert.throws(()=>processProductionMonth(over,1));
});

test('pajak yang baru diterima tidak membiayai produksi yang tak mampu pada awal bulan',()=>{
 const input={turn:1,lastProcessedTurn:null,treasury:{numerator:'0',denominator:'1'},
 cities:[{id:1,npdMilli:1000,sharePercent:100,localOpinion:60,modifiersBp:[],activeModifiers:[]}],buildings:[],workshops:[],
 cityProduction:{lastProcessedTurn:null,cities:[{id:1,availableWorkers:100,stock:{}}],buildings:[building('field',1,'sawah')]}};
 const result=calculateLimitedEconomyMonth(input);assert.equal(result.report.cityProduction[0].reason,'kas tidak cukup');assert.equal(result.report.cityProductionUpkeepMilli,0);assert.deepEqual(result.state.treasury,{numerator:'1000',denominator:'1'});
});

test('produksi terisolasi 1.212 bulan konsisten setelah serialisasi; bukan simulasi kampanye',()=>{
 let s={turn:1,lastProcessedTurn:null,treasury:{numerator:'200000',denominator:'1'},cities:[],buildings:[],workshops:[],
  cityProduction:{lastProcessedTurn:null,cities:[{id:1,availableWorkers:100,stock:{}}],buildings:[building('field',1,'sawah')]}};
 for(let turn=1;turn<=1212;turn++){
  assert.equal(s.turn,turn);const out=calculateLimitedEconomyMonth(s);assert.equal(out.report.cityProduction[0].amount,100);assert.equal(out.report.cityProductionUpkeepMilli,100);
  assert.equal(out.state.cityProduction.cities[0].stock.beras,100*turn);assert.equal(BigInt(out.state.treasury.numerator),BigInt(200000-100*turn));
  if([1,12,100,781,1212].includes(turn))assert.throws(()=>calculateLimitedEconomyMonth(out.state));
  s=out.state;if([12,100,781].includes(turn))s=JSON.parse(JSON.stringify(s));s.turn=turn+1;
 }
 assert.equal(s.cityProduction.lastProcessedTurn,1212);assert.equal(s.treasury.numerator,'78800');
});
