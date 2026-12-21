// Produksi kota berbasis konfigurasi. Ini hanya satu subsistem ekonomi, BUKAN
// processor turn kampanye lengkap. Nilai pekerja/operasi dan produk meriam
// adalah angka keseimbangan playtest (lihat DECISIONS.md).
// Kapasitas produksi utama/industri T1–T3 memakai PDF §7.2–7.3 bila ada.
import {equipmentSpec} from './industry-system.js';
const define=(output,capacities,inputs={},stage=0)=>Object.freeze({output,capacities:Object.freeze(capacities),inputs:Object.freeze(inputs),stage,
  workers:Object.freeze([100,200,300]),upkeepMilli:Object.freeze([100,200,300])});
const equipment=(category,itemTier)=>{
 const tierOne=equipmentSpec({category,itemTier,workshopTier:1});
 const inputs=Object.fromEntries(Object.entries(tierOne.recipe).filter(([,amount])=>amount>0));
 return Object.freeze({...define(`${category}${itemTier}`,[1,2,3].map(workshopTier=>equipmentSpec({category,itemTier,workshopTier}).capacity),inputs,1),upkeepMilli:Object.freeze([500,1000,1500])});
};
export const PRODUCTION_TYPES=Object.freeze({
 sawah:define('beras',[100,500,800]), hutan:define('kayu',[100,400,600]),
 tambangBesi:define('iron',[20,40,80]), tambangEmas:define('emas',[5,10,16]),
 tambangBatu:define('batu',[100,400,600]), tambangBatuBara:define('coal',[50,200,400]),
 tebu:define('tebu',[120,500,800]), jagung:define('jagung',[100,450,750]),
 peternakanWol:define('wol',[50,200,350]), peternakanDaging:define('daging',[60,250,400]),
 herbal:define('herbal',[60,250,450]),
 // Rantai tambahan playtest: bahan mentah tidak muncul tanpa sumber.
 gaharu:define('gaharu',[100,400,600]), ulatSutera:define('ulatSutera',[100,400,600]),
 sutera:define('sutera',[10,25,45],{ulatSutera:1},1),
 kertas:define('kertas',[80,300,550],{kayu:1},1), dupa:define('dupa',[20,60,100],{gaharu:1},1),
 perhiasan:define('perhiasan',[5,12,22],{emas:1},1), gula:define('gula',[60,250,450],{tebu:1},1),
 kain:define('kain',[40,180,320],{wol:1},1), alkohol:define('alkohol',[30,120,220],{jagung:1},1),
 tuak:define('tuak',[30,100,180],{beras:1,gula:1},1), obat:define('obat',[10,30,60],{herbal:1,alkohol:1},1),
 senjata1:equipment('senjata',1),senjata2:equipment('senjata',2),senjata3:equipment('senjata',3),
 zirah1:equipment('zirah',1),zirah2:equipment('zirah',2),zirah3:equipment('zirah',3),
 meriam:define('meriam',[2,4,6],{iron:50,coal:20},1), amunisi:define('amunisi',[10,20,30],{iron:2,coal:1},1),
});
const validId=x=>typeof x==='string'&&/^[A-Za-z][A-Za-z0-9_-]{0,63}$/.test(x)&&!['__proto__','prototype'].includes(x)&&!Object.hasOwn(Object.prototype,x);
const natural=x=>Number.isSafeInteger(x)&&x>=0;
function validateTypes(types){
 if(!types||typeof types!=='object'||Array.isArray(types)||!Object.keys(types).length)throw Error('katalog produksi tidak valid');
 for(const [id,type] of Object.entries(types)){
  if(!validId(id)||!type||!validId(type.output)||!Number.isSafeInteger(type.stage)||type.stage<0||type.stage>1||!type.inputs||typeof type.inputs!=='object'||Array.isArray(type.inputs))throw Error('resep produksi tidak valid');
  for(const key of ['capacities','workers','upkeepMilli'])if(!Array.isArray(type[key])||type[key].length!==3||type[key].some(x=>!Number.isSafeInteger(x)||x<1))throw Error('konfigurasi tier tidak valid');
  if(Object.entries(type.inputs).some(([key,n])=>!validId(key)||!Number.isSafeInteger(n)||n<1||key===type.output))throw Error('bahan produksi tidak valid');
 }
}
// State: {lastProcessedTurn, coinsMilli, cities:[{id,availableWorkers,stock}], buildings:[
// {id,cityId,type,tier,workers,enabled,damaged,priority}]}. Stok kota
// hanya menerima hasil di kota itu; tidak ada perpindahan otomatis antar kota.
// Balikkan state baru, jangan mutasi input; jika error tidak ada hasil parsial.
export function processProductionMonth(state,turn,types=PRODUCTION_TYPES){
 validateTypes(types);
 if(!state||typeof state!=='object'||Array.isArray(state)||!Number.isInteger(turn)||turn<1||turn>1212||!(state.lastProcessedTurn===null||Number.isInteger(state.lastProcessedTurn)&&state.lastProcessedTurn>=1&&state.lastProcessedTurn<1212)||turn!==(state.lastProcessedTurn??0)+1||!natural(state.coinsMilli)||!Array.isArray(state.cities)||!Array.isArray(state.buildings))throw Error('state produksi tidak valid atau turn sudah diproses');
 const cities=new Map(),seenBuildings=new Set();
 for(const c of state.cities){
  if(!c||!Number.isSafeInteger(c.id)||c.id<1||cities.has(c.id)||!natural(c.availableWorkers)||!c.stock||typeof c.stock!=='object'||Array.isArray(c.stock)||Object.entries(c.stock).some(([id,n])=>!validId(id)||!natural(n)))throw Error('stok kota tidak valid');
  if(c.reserved!==undefined&&(!c.reserved||typeof c.reserved!=='object'||Array.isArray(c.reserved)||Object.entries(c.reserved).some(([id,n])=>!validId(id)||!natural(n)||n>(c.stock[id]??0))))throw Error('reservasi kota tidak valid');
  cities.set(c.id,c);
 }
 for(const b of state.buildings){
  if(!b||!validId(b.id)||seenBuildings.has(b.id)||!cities.has(b.cityId)||!Object.hasOwn(types,b.type)||!Number.isInteger(b.tier)||b.tier<1||b.tier>3||!natural(b.workers)||typeof b.enabled!=='boolean'||typeof b.damaged!=='boolean'||!Number.isSafeInteger(b.priority))throw Error('bangunan produksi tidak valid');
  seenBuildings.add(b.id);
 }
 // Semua alokasi, termasuk yang tidak aktif, memakai kuota kota yang sama.
 for(const [id,c] of cities){const assigned=state.buildings.filter(b=>b.cityId===id).reduce((sum,b)=>sum+BigInt(b.workers),0n);if(assigned>BigInt(c.availableWorkers))throw Error('alokasi pekerja melebihi kota');}
 const next=structuredClone(state),nextCities=new Map(next.cities.map(c=>[c.id,c])),report=[];
 // Bahan dasar sebelum pengolahan; prioritas tinggi dulu, seri menurut ID.
 const ordered=[...next.buildings].sort((a,b)=>types[a.type].stage-types[b.type].stage||b.priority-a.priority||(a.id<b.id?-1:a.id>b.id?1:0));
 for(const b of ordered){
  const spec=types[b.type],i=b.tier-1,city=nextCities.get(b.cityId),stock=city.stock,reserved=city.reserved??{},capacity=spec.capacities[i],required=spec.workers[i],cost=spec.upkeepMilli[i];
  let reason=null,amount=0;
  if(!b.enabled)reason='dinonaktifkan';
  else if(b.damaged)reason='rusak';
  else if(b.workers===0)reason='tanpa pekerja';
  else if(next.coinsMilli<cost)reason='kas tidak cukup';
  else {
   // BigInt avoids overflow when workers is a safe but very large integer.
   amount=Number(BigInt(capacity)*BigInt(Math.min(b.workers,required))/BigInt(required));
   for(const [id,n] of Object.entries(spec.inputs))amount=Math.min(amount,Math.floor(((stock[id]??0)-(reserved[id]??0))/n));
   if(!amount)reason='bahan atau pekerja tidak cukup';
  }
  const consumed={};
  if(!reason){
   if(!Number.isSafeInteger((stock[spec.output]??0)+amount))throw Error('stok hasil terlalu besar');
   for(const [id,n] of Object.entries(spec.inputs)){const used=amount*n;if(!Number.isSafeInteger(used))throw Error('pemakaian bahan terlalu besar');stock[id]-=used;consumed[id]=used;}
   stock[spec.output]=(stock[spec.output]??0)+amount;next.coinsMilli-=cost;
  }
  report.push({buildingId:b.id,cityId:b.cityId,output:spec.output,amount,consumed,costMilli:reason?0:cost,reason});
 }
 next.lastProcessedTurn=turn;
 return {state:next,report};
}
