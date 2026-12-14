import test from 'node:test';
import assert from 'node:assert/strict';
import {calculateLimitedEconomyMonth} from '../src/monthly-economy.js';
// Data buatan khusus unit/integrasi: bukan data awal atau turn kampanye.
function fixture(){return {turn:1,lastProcessedTurn:null,treasury:{numerator:'0',denominator:'1'},
 cities:[{id:6,npdMilli:11000,sharePercent:35,localOpinion:54,modifiersBp:[800],activeModifiers:[{buildingId:'pasar',modifierBp:500}]}],
 buildings:[{id:'pasar',enabled:true,priority:2,costMilli:500},{id:'bengkel',enabled:true,priority:1,costMilli:500}],
 workshops:[{buildingId:'bengkel',workshop:{category:'zirah',itemTier:2,workshopTier:1,lastProcessedTurn:null},stock:{iron:100,coal:5,senjata:[0,0,0],zirah:[0,0,0]}}]};}
test('ekonomi terbatas memproses pajak, biaya dan produksi atomik sekali pada data uji',()=>{
 const input=fixture(),before=structuredClone(input),out=calculateLimitedEconomyMonth(input);
 assert.deepEqual(input,before);assert.deepEqual(out.report.cityTax,{numerator:'8701',denominator:'2'});
 assert.equal(out.report.upkeepMilli,1000);assert.deepEqual(out.state.treasury,{numerator:'6701',denominator:'2'});
 assert.deepEqual(out.report.production,[{buildingId:'bengkel',amount:5}]);assert.deepEqual(out.state.workshops[0].stock,{iron:90,coal:0,senjata:[0,0,0],zirah:[0,5,0]});
 const loaded=JSON.parse(JSON.stringify(out.state));assert.throws(()=>calculateLimitedEconomyMonth(loaded));
 loaded.turn=2;const next=calculateLimitedEconomyMonth(loaded);assert.equal(next.report.turn,2);assert.equal(next.report.production[0].amount,0);
});
test('bangunan berhenti dan modifier pajaknya dihitung ulang sebelum produksi',()=>{
 const input=fixture();input.cities[0].npdMilli=1000;input.cities[0].sharePercent=100;
 input.buildings[0].costMilli=800;input.buildings[1].costMilli=500;
 // 1.130 pajak tidak cukup membayar 1.300; bengkel prioritas rendah berhenti.
 let result=calculateLimitedEconomyMonth(input);assert.deepEqual(result.report.cityTax,{numerator:'1130',denominator:'1'});
 assert.deepEqual(result.report.buildings,[{id:'pasar',active:true},{id:'bengkel',active:false}]);assert.equal(result.report.production[0].amount,0);
 // Jika Pasar yang berprioritas rendah berhenti, +5% tak lagi dihitung.
 input.buildings[0].priority=0;result=calculateLimitedEconomyMonth(input);
 assert.deepEqual(result.report.cityTax,{numerator:'1080',denominator:'1'});assert.deepEqual(result.report.buildings,[{id:'pasar',active:false},{id:'bengkel',active:true}]);
});
test('state tidak valid dan risiko overflow ditolak tanpa memutasi masukan',()=>{
 for(const change of [x=>x.treasury.denominator='0',x=>x.cities[0].sharePercent=101,x=>x.workshops[0].stock.iron=-1,x=>x.cities[0].activeModifiers[0].buildingId='missing',x=>x.buildings.push({...x.buildings[0]})]){
  const input=fixture();change(input);const before=structuredClone(input);assert.throws(()=>calculateLimitedEconomyMonth(input));assert.deepEqual(input,before);
 }
});

test('hitung ulang setiap penghentian sehingga modifier negatif tidak menghentikan bangunan berlebihan',()=>{
 const input=fixture();input.cities[0].npdMilli=1000;input.cities[0].sharePercent=100;input.cities[0].modifiersBp=[];
 input.cities[0].activeModifiers=[{buildingId:'pasar',modifierBp:-4000}];
 input.buildings[0].priority=1;input.buildings[0].costMilli=300;input.buildings[1].priority=2;input.buildings[1].costMilli=700;
 const result=calculateLimitedEconomyMonth(input);
 assert.deepEqual(result.report.cityTax,{numerator:'1000',denominator:'1'});
 assert.deepEqual(result.report.buildings,[{id:'pasar',active:false},{id:'bengkel',active:true}]);
 assert.equal(result.report.production[0].amount,5);
});
