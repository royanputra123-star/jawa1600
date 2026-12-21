// Perhitungan EKONOMI TERBATAS yang murni, bukan siklus turn kampanye.
// Cakupan: pajak kota, biaya bangunan, produksi bengkel. Pemanggil harus
// menyediakan pemilik/kota, modifier, stok dan daftar bangunan yang sah.
// Tidak memproses pajak desa, kebutuhan, harga, perdagangan atau kewajiban lain.
import {taxOpinionModifier,taxPolicyRule} from './rules.js';
import {settleBuildingUpkeep} from './economy-system.js';
import {processWorkshopProduction} from './industry-system.js';
import {processProductionMonth} from './production-system.js';
const safe=(v,label)=>{if(!Number.isSafeInteger(v)||v<0)throw Error(`${label} tidak valid`);};
function gcd(a,b){while(b){const r=a%b;a=b;b=r;}return a;}
function frac(n,d){if(d<=0n||n<0n)throw Error('jumlah uang tidak valid');const g=gcd(n,d);return [n/g,d/g];}
function read(r){
 if(!r||typeof r!=='object'||Array.isArray(r)||Object.keys(r).length!==2||typeof r.numerator!=='string'||typeof r.denominator!=='string'||!/^(0|[1-9][0-9]{0,4095})$/.test(r.numerator)||!/^[1-9][0-9]{0,4095}$/.test(r.denominator))throw Error('jumlah uang tidak valid');
 return frac(BigInt(r.numerator),BigInt(r.denominator));
}
const obj=([n,d])=>({numerator:String(n),denominator:String(d)});
const add=([a,b],[c,d])=>frac(a*d+c*b,b*d);
function cityTaxExact(city,active,buildingIds,policyBp){
 if(!city||!Number.isSafeInteger(city.id)||city.id<1)throw Error('kota tidak valid');
 safe(city.npdMilli,'NPD');if(!Number.isInteger(city.sharePercent)||city.sharePercent<0||city.sharePercent>100)throw Error('bagian raja tidak valid');
 if(!Array.isArray(city.modifiersBp)||!Array.isArray(city.activeModifiers))throw Error('modifier pajak tidak valid');
 let modifier=BigInt(Math.round(taxOpinionModifier(city.localOpinion)*10000))+BigInt(policyBp);
 for(const x of city.modifiersBp){if(!Number.isSafeInteger(x))throw Error('modifier pajak tidak valid');modifier+=BigInt(x);}
 const used=new Set();
 for(const m of city.activeModifiers){
  if(!m||typeof m.buildingId!=='string'||!buildingIds.has(m.buildingId)||used.has(m.buildingId)||!Number.isSafeInteger(m.modifierBp))throw Error('modifier bangunan tidak valid');
  used.add(m.buildingId);if(active.has(m.buildingId))modifier+=BigInt(m.modifierBp);
 }
 modifier=modifier+10000n;if(modifier<0n)modifier=0n;
 return frac(BigInt(city.npdMilli)*modifier*BigInt(city.sharePercent),1000000n);
}
// Prakiraan pajak kota murni memakai rumus yang sama dengan prototipe bulanan.
// Pemanggil bertanggung jawab atas legalitas pemilik, modifier dan status operasi.
export function estimateCityTax({city,activeBuildingIds,taxPolicy=null}) {
 if(!Array.isArray(activeBuildingIds)||activeBuildingIds.some(id=>typeof id!=='string'||!id)||new Set(activeBuildingIds).size!==activeBuildingIds.length)throw Error('bangunan aktif tidak valid');
 const ids=new Set(activeBuildingIds);
 return obj(cityTaxExact(city,ids,ids,taxPolicy===null?0:taxPolicyRule(taxPolicy).taxModifierBp));
}
// Pembayaran diuji dengan prakiraan pajak tiap himpunan bangunan aktif;
// jika kas tidak cukup, turunkan prioritas, hitung ulang pajak, lalu produksi
// hanya bangunan yang mampu beroperasi. Semua hasil dikomit sekaligus.
export function calculateLimitedEconomyMonth(input){
 if(!input||typeof input!=='object'||!Number.isInteger(input.turn)||input.turn<1||input.turn>1212||!(input.lastProcessedTurn===null||Number.isInteger(input.lastProcessedTurn)&&input.lastProcessedTurn>=1&&input.lastProcessedTurn<input.turn)||!Array.isArray(input.cities)||!Array.isArray(input.buildings)||!Array.isArray(input.workshops))throw Error('state ekonomi tidak valid atau bulan sudah diproses');
 // Jika disediakan, kebijakan diterapkan tepat sekali secara aditif.
 const policyBp=input.taxPolicy==null?0:taxPolicyRule(input.taxPolicy).taxModifierBp;
 const initial=read(input.treasury), ids=new Set(), cityIds=new Set();
 for(const b of input.buildings){if(!b||typeof b.id!=='string'||!b.id||ids.has(b.id)||typeof b.enabled!=='boolean'||!Number.isSafeInteger(b.priority))throw Error('bangunan tidak valid');safe(b.costMilli,'biaya');ids.add(b.id);}
 for(const c of input.cities){if(!c||cityIds.has(c.id))throw Error('kota duplikat');cityIds.add(c.id);}
 const workshopIds=new Set();
 for(const w of input.workshops){if(!w||typeof w.buildingId!=='string'||!ids.has(w.buildingId)||workshopIds.has(w.buildingId))throw Error('bengkel tidak valid');workshopIds.add(w.buildingId);}
 // Reserve production operating costs against opening funds before tax, so
 // a building cannot produce using revenue that does not exist yet. The
 // reservation is settled exactly once in this calculation.
 let cityProduction,cityProductionReport=[],cityProductionUpkeepMilli=0,netInitial=initial;
 if(input.cityProduction!==undefined){
  if(!input.cityProduction||input.cityProduction.lastProcessedTurn!==input.lastProcessedTurn||Object.hasOwn(input.cityProduction,'coinsMilli'))throw Error('state produksi kota tidak cocok');
  if(!Array.isArray(input.cityProduction.buildings)||input.cityProduction.buildings.some(b=>ids.has(b?.id)))throw Error('bangunan terdaftar dua kali');
  const funds=Number(initial[0]/initial[1]);if(!Number.isSafeInteger(funds))throw Error('kas terlalu besar');
  const result=processProductionMonth({...structuredClone(input.cityProduction),coinsMilli:funds},input.turn);
  cityProductionUpkeepMilli=funds-result.state.coinsMilli;netInitial=frac(initial[0]-BigInt(cityProductionUpkeepMilli)*initial[1],initial[1]);
  delete result.state.coinsMilli;cityProduction=result.state;cityProductionReport=result.report;
 }
 let active=new Set(input.buildings.filter(b=>b.enabled).map(b=>b.id)),tax,available,settlement;
 while(true){
  tax=[0n,1n];for(const c of input.cities)tax=add(tax,cityTaxExact(c,active,ids,policyBp));
  available=add(netInitial,tax);const floor=available[0]/available[1];
  if(floor>BigInt(Number.MAX_SAFE_INTEGER))throw Error('kas terlalu besar');
  settlement=settleBuildingUpkeep({treasuryMilli:Number(floor),buildings:input.buildings.filter(b=>active.has(b.id)).map(({id,costMilli,priority})=>({id,costMilli,priority}))});
  const removed=settlement.buildings.filter(b=>!b.active);
  if(!removed.length)break;
  // Setelah satu penghentian, pajak dapat berubah (termasuk modifier negatif);
  // jangan langsung menghentikan lebih banyak bangunan dari yang diperlukan.
  const candidates=input.buildings.filter(b=>removed.some(r=>r.id===b.id));
  candidates.sort((a,b)=>a.priority-b.priority||(a.id<b.id?-1:a.id>b.id?1:0));
  active.delete(candidates[0].id);
 }
 const workshops=[],production=[];
 for(const w of input.workshops){
  const result=processWorkshopProduction({turn:input.turn,workshop:{...structuredClone(w.workshop),active:active.has(w.buildingId)},stock:w.stock});
  workshops.push({...structuredClone(w),workshop:result.workshop,stock:result.stock});
  production.push({buildingId:w.buildingId,amount:result.amount});
 }
 const paid=BigInt(settlement.paidMilli);let remaining=frac(available[0]-paid*available[1],available[1]);
 return {state:{...structuredClone(input),lastProcessedTurn:input.turn,treasury:obj(remaining),buildings:input.buildings.map(b=>({...structuredClone(b),active:active.has(b.id)})),workshops,...(cityProduction?{cityProduction}:{})},report:{turn:input.turn,cityTax:obj(tax),upkeepMilli:settlement.paidMilli,buildings:input.buildings.map(b=>({id:b.id,active:active.has(b.id)})),production,...(cityProduction?{cityProduction:cityProductionReport,cityProductionUpkeepMilli}:{})}};
}
