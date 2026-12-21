// State awal PARSIAL. Ini belum mengaktifkan kampanye/turn: banyak sistem belum diisi.
// Data kota: revisi h.10–12 dan profil kota h.102–106; wangsa h.115–119;
// empat pejabat h.16; poin awal sesuai keputusan desain; stok dan peta belum tersedia.
import {CITIES} from './cities.js';
import {VILLAGES} from './villages.js';
import {CITY_PROFILES} from './city-profiles.js';
import {FAMILY_ROSTER} from './family-roster.js';
import {OFFICE_ROSTER} from './office-roster.js';
import {initialLedger, readLedger} from './diplomatic-ledger.js';
import {giveMoney} from './diplomacy-system.js';
import {assignMission,recallMission} from './diplomatic-mission.js';
import {equipmentSpec} from './industry-system.js';
import {taxPolicyRule,clampOpinion} from './rules.js';
import {INVENTORY_ITEMS,inventoryQuantity} from './inventory-catalog.js';
import {GENERAL_BUILDINGS} from './building-catalog.js';
import {processProductionMonth} from './production-system.js';

const opinionByCity={1:60,2:52,3:56,5:62,6:54,7:58,9:57,10:61,11:50,12:55,14:48,15:60,16:58,17:53,19:59,20:51,21:57,23:50,24:62,25:53,26:55,28:51,29:61,30:57,31:52};
const families=[['Rajasa',68],['Panjalu',66],['Kalingga',64],['Isyana',70],['Syailendra',62],['Sanjaya',63],['Medang',61],['Brawijaya',39],['Amoghapasa',46],['Janggala',34],['Galuh',52],['Tarumanagara',57],['Mangkunegaran',31]];
const officials=[{id:1055,name:'Mpu Naradipa',role:'Penasihat Utama',age:50,intelligence:67},{id:1056,name:'Rakryan Dharmakara',role:'Hakim Agung',age:48,intelligence:67},{id:1057,name:'Ki Wira Candra',role:'Diplomat',age:43,intelligence:45},{id:1058,name:'Dyah Ganggawati',role:'Bendahara',age:39,intelligence:56}];
const MAX_DECISIONS=10000;
export const DRAFT_KEY='jawa1600.campaign-draft.v12';
export const BACKUP_DRAFT_KEY='jawa1600.campaign-draft.v12.backup';
export const V11_DRAFT_KEY='jawa1600.campaign-draft.v11';
export const V11_BACKUP_DRAFT_KEY='jawa1600.campaign-draft.v11.backup';
export const V10_DRAFT_KEY='jawa1600.campaign-draft.v10';
export const V10_BACKUP_DRAFT_KEY='jawa1600.campaign-draft.v10.backup';
export const V9_DRAFT_KEY='jawa1600.campaign-draft.v9';
export const V9_BACKUP_DRAFT_KEY='jawa1600.campaign-draft.v9.backup';
export const V8_DRAFT_KEY='jawa1600.campaign-draft.v8';
export const V8_BACKUP_DRAFT_KEY='jawa1600.campaign-draft.v8.backup';
export const V7_DRAFT_KEY='jawa1600.campaign-draft.v7';
export const V7_BACKUP_DRAFT_KEY='jawa1600.campaign-draft.v7.backup';
export const V6_DRAFT_KEY='jawa1600.campaign-draft.v6';
export const V6_BACKUP_DRAFT_KEY='jawa1600.campaign-draft.v6.backup';
export const V5_DRAFT_KEY='jawa1600.campaign-draft.v5';
export const V5_BACKUP_DRAFT_KEY='jawa1600.campaign-draft.v5.backup';
export const V4_DRAFT_KEY='jawa1600.campaign-draft.v4';
export const V3_DRAFT_KEY='jawa1600.campaign-draft.v3';
export const PREVIOUS_DRAFT_KEY='jawa1600.campaign-draft.v2';
export const LEGACY_DRAFT_KEY='jawa1600.campaign-draft.v1';

function base(version=12) {
 return {
  version,kind:'incomplete-campaign-draft',turn:1,date:{year:1500,month:1},status:'incomplete',
  points:version>=6?{legitimacy:25,law:25,diplomacy:25}:{legitimacy:null,law:null,diplomacy:null},
  cities:CITIES.map(c=>{const profile=CITY_PROFILES.find(p=>p.id===c.id);if(!profile || opinionByCity[c.id]===undefined)throw Error('profil kota tidak lengkap');return {...c,opinion:opinionByCity[c.id],profile:structuredClone(profile)};}),
  villages:VILLAGES.map(v=>({...v})),
  families:families.map(([name,opinion])=>({name,opinion})),
  characters:structuredClone(version===1 ? officials : [...officials,...FAMILY_ROSTER,...(version>=4?OFFICE_ROSTER:[])]).map(c=>version>=6 && c.id>=1055 && c.id<=1058?{...c,alive:true,imprisoned:false}:version>=6 && c.retiredCity?{...c,appointmentStatus:'free-candidate'}:c),
  // null artinya belum ditranskripsikan, bukan daftar kosong atau angka awal.
  // Hanya stok bengkel Malang adalah asumsi playtest; stok lain belum diketahui.
  stock:version>=8?{playtest:true,workshops:{5:{iron:1000,coal:200,senjata:[0,0,0],zirah:[0,0,0]}},...(version>=12?{reservations:[],cityWarehouses:{}}:{})}:null,
  // 8.000 prajurit kerajaan menurut h.127; lokasi awal tidak ditetapkan.
  military:version>=9?{initialTroops:8000,initialLocation:null,recruitment:{}}:null,
  agreements:null,events:null,geography:null,
  ...(version>=5?{workshopPlans:{}}:{}),
  ...(version>=7?{taxPolicy:null,taxPolicySetTurn:null}:{}),
  diplomacy:{...readLedger(initialLedger()),...(version>=3?{mission:null,lastMissionTurn:0}:{})}, decisions:[]
 };
}
export function newCampaignDraft(){return base();}
function applyGift(draft, target, amountMilli) {
 if(draft.decisions.length>=MAX_DECISIONS)throw Error('batas catatan keputusan tercapai');
 const out=giveMoney(draft.diplomacy,{sender:'Singasari',target,amountMilli,turn:draft.turn});
 draft.diplomacy=out.state;draft.decisions.push({type:'gift',target,amountMilli});
}
// Pada turn awal, pejabat yang tercantum mengisi jabatan telah memenuhi
// syarat hidup/bebas untuk posisi awal (h.15–16); perubahan status belum tersedia.
function applyMission(draft,target){
 if(draft.decisions.length>=MAX_DECISIONS)throw Error('batas catatan keputusan tercapai');
 const officer=draft.characters.find(c=>c.id===1057);
 const person=draft.version>=6?officer:officer?{...officer,alive:true,imprisoned:false}:null;
 draft.diplomacy=target===null?recallMission(draft.diplomacy,{turn:draft.turn}):assignMission(draft.diplomacy,{turn:draft.turn,officer:person,target});
 draft.decisions.push({type:'mission',target});
}
// Pilihan awal turn belum memproduksi barang; stok dan fase 5 belum tersedia.
function applyWorkshopPlan(draft,cityId,category,itemTier){
 if(draft.decisions.length>=MAX_DECISIONS)throw Error('batas catatan keputusan tercapai');
 const city=draft.cities.find(c=>c.id===cityId);
 const match=city?.profile?.industry?.match(/^Bengkel Senjata T([1-4])$/);
 if(!city || city.kingdom!=='Singasari' || !match)throw Error('bengkel milik pemain tidak tersedia');
 equipmentSpec({category,itemTier,workshopTier:Number(match[1])});
 draft.workshopPlans[cityId]={category,itemTier};
 draft.decisions.push({type:'workshop',cityId,category,itemTier});
}
// PDF fisik h.135 §22.2.5 dan h.138 §22.6.1. Draft hanya turn 1;
// dampak pajak dan Opinion berkala menunggu fase ekonomi/Opinion nyata.
function applyTaxPolicy(draft,policy){
 if(draft.decisions.length>=MAX_DECISIONS)throw Error('batas catatan keputusan tercapai');
 taxPolicyRule(policy);
 if(draft.taxPolicySetTurn===draft.turn)throw Error('kebijakan sudah ditetapkan turn ini');
 if(draft.points.legitimacy<2)throw Error('Legitimasi tidak cukup');
 draft.points.legitimacy-=2;draft.taxPolicy=policy;draft.taxPolicySetTurn=draft.turn;
 draft.decisions.push({type:'tax-policy',policy});
}
// PDF h.138 §22.6.1: konversi hanya Kadipaten legal pemain,
// sekali per kejadian. Penghitung delapan turn belum berjalan pada draft.
function applyRoyalConversion(draft,cityId){
 if(draft.decisions.length>=MAX_DECISIONS)throw Error('batas catatan keputusan tercapai');
 if(!Number.isSafeInteger(cityId))throw Error('ID kota tidak valid');
 const city=draft.cities.find(c=>c.id===cityId);
 if(!city||city.kingdom!=='Singasari'||city.status!=='kadipaten')throw Error('kota bukan Kadipaten milik pemain');
 if(draft.points.legitimacy<10)throw Error('Legitimasi tidak cukup');
 draft.points.legitimacy-=10;city.status='kerajaan';city.sharePercent=100;
 city.opinion=clampOpinion(city.opinion-30);
 city.royalConversion={turn:draft.turn,recoveryBlockedTurns:8};
 draft.decisions.push({type:'royal-conversion',cityId});
}
// Pembelian sementara playtest: pasar langsung tak terbatas pada harga dasar
// h.21 (tanpa biaya tambahan). Ini belum perdagangan dan harga dinamis.
const WORKSHOP_INPUT_PRICES=Object.freeze({iron:20,coal:12}); // milli-koin
export function workshopInputQuote(material,quantity){
 if(!Object.hasOwn(WORKSHOP_INPUT_PRICES,material)||!Number.isSafeInteger(quantity)||quantity<1)throw Error('bahan atau jumlah tidak valid');
 const costMilli=WORKSHOP_INPUT_PRICES[material]*quantity;
 if(!Number.isSafeInteger(costMilli))throw Error('jumlah terlalu besar');
 return {material,quantity,costMilli};
}
function applyWorkshopPurchase(draft,material,quantity){
 if(draft.decisions.length>=MAX_DECISIONS)throw Error('batas catatan keputusan tercapai');
 const quote=workshopInputQuote(material,quantity),stock=draft.stock.workshops[5],cash=draft.diplomacy.kingdoms.Singasari;
 if(quote.costMilli>cash.coinsMilli)throw Error('kas tidak cukup');
 if(!Number.isSafeInteger(stock[material]+quantity))throw Error('stok terlalu besar');
 cash.coinsMilli-=quote.costMilli;stock[material]+=quantity;
 draft.decisions.push({type:'workshop-purchase',material,quantity});
}
// Pengurangan memakai stok yang sama dengan bengkel/pembelian, tanpa kas.
function applyInventoryDiscard(draft,itemId,quantity){
 if(draft.decisions.length>=MAX_DECISIONS||!INVENTORY_ITEMS.some(item=>item.id===itemId)||!Number.isSafeInteger(quantity)||quantity<1)throw Error('barang atau jumlah tidak valid');
 const stock=draft.stock.workshops[5],available=inventoryQuantity(stock,itemId)-(draft.version>=12?reservedQuantity(draft,5,itemId):0);
 if(!Number.isSafeInteger(available)||available<quantity)throw Error('stok tidak cukup');
 if(itemId==='iron'||itemId==='coal')stock[itemId]-=quantity;
 else {const match=/^(senjata|zirah)([1-3])$/.exec(itemId);stock[match[1]][Number(match[2])-1]-=quantity;}
 draft.decisions.push({type:'inventory-discard',itemId,quantity});
}
// Selesai seketika sebagai keputusan playtest: PDF tidak menetapkan durasi
// pembangunan umum. Akademia dan Kastil belum dibuka karena pemilik dan
// sasaran Opinion aristokrat belum terhubung; jangan mengarang sasarannya.
const PUBLIC_BUILDING_BONUS=Object.freeze({Pasar:5,Benteng:2,Arena:5});
function applyBuildingConstruction(draft,cityId,name){
 if(draft.decisions.length>=MAX_DECISIONS||!Number.isSafeInteger(cityId)||!Object.hasOwn(PUBLIC_BUILDING_BONUS,name))throw Error('bangunan tidak tersedia');
 const city=draft.cities.find(c=>c.id===cityId),building=GENERAL_BUILDINGS.find(b=>b.name===name);
 if(!city||city.kingdom!=='Singasari')throw Error('kota bukan milik pemain');
 if(city.profile.buildings.length>=3)throw Error('slot bangunan umum penuh');
 if(city.profile.buildings.includes(name))throw Error('bangunan tersebut sudah ada');
 const cash=draft.diplomacy.kingdoms.Singasari;
 if(cash.coinsMilli<building.costMilli)throw Error('kas tidak cukup');
 if(draft.points.legitimacy<1)throw Error('Legitimasi tidak cukup');
 cash.coinsMilli-=building.costMilli;draft.points.legitimacy--;
 city.profile.buildings.push(name);city.opinion=clampOpinion(city.opinion+PUBLIC_BUILDING_BONUS[name]);
 draft.decisions.push({type:'building-construction',cityId,name});
}
// Penjualan stok bebas (§9.10): 90% harga dasar per unit, tanpa biaya
// 10% kedua. Harga tetap sampai mesin harga dan turn tersambung.
const FREE_MARKET_PRICES=Object.freeze({iron:20,coal:12}); // milli-koin/unit
export function workshopFreeSaleQuote(material,quantity){
 if(!Object.hasOwn(FREE_MARKET_PRICES,material)||!Number.isSafeInteger(quantity)||quantity<1)throw Error('barang atau jumlah tidak valid');
 const total=BigInt(FREE_MARKET_PRICES[material])*BigInt(quantity)*9n/10n;
 if(total<1n||total>BigInt(Number.MAX_SAFE_INTEGER))throw Error('nilai transaksi di luar batas');
 return {material,quantity,proceedsMilli:Number(total)};
}
function applyWorkshopFreeSale(draft,material,quantity){
 if(draft.decisions.length>=MAX_DECISIONS)throw Error('batas catatan keputusan tercapai');
 const quote=workshopFreeSaleQuote(material,quantity),stock=draft.stock.workshops[5],cash=draft.diplomacy.kingdoms.Singasari;
 if(stock[material]-(draft.version>=12?reservedQuantity(draft,5,material):0)<quantity)throw Error('stok bebas tidak cukup');
 if(!Number.isSafeInteger(cash.coinsMilli+quote.proceedsMilli))throw Error('kas terlalu besar');
 stock[material]-=quantity;cash.coinsMilli+=quote.proceedsMilli;
 draft.decisions.push({type:'workshop-free-sale',material,quantity});
}
// Reservasi manual pada stok fisik yang sama, bukan stok kedua atau kontrak.
// Saat ini hanya gudang Malang mempunyai saldo awal yang diketahui.
function reservedQuantity(draft,cityId,itemId){
 return draft.stock.reservations.filter(r=>r.cityId===cityId&&r.itemId===itemId).reduce((n,r)=>n+r.quantity,0);
}
function cityWarehouse(draft,cityId){
 if(!Number.isSafeInteger(cityId)||!draft.cities.some(c=>c.id===cityId&&c.kingdom==='Singasari'))throw Error('kota bukan milik pemain');
 const stock=cityId===5?draft.stock.workshops[5]:draft.stock.cityWarehouses[cityId];
 if(!stock)throw Error('gudang kota belum dibuka');return stock;
}
export function campaignInventoryAvailable(state,cityId,itemId){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const total=inventoryQuantity(cityWarehouse(state,cityId),itemId),reserved=reservedQuantity(state,cityId,itemId);
 return {total,reserved,available:total-reserved};
}
function applyOpenWarehouse(draft,cityId){
 if(draft.decisions.length>=MAX_DECISIONS||!Number.isSafeInteger(cityId)||cityId===5||!draft.cities.some(c=>c.id===cityId&&c.kingdom==='Singasari')||Object.hasOwn(draft.stock.cityWarehouses,cityId))throw Error('gudang tidak tersedia atau sudah dibuka');
 // Akun gudang kerajaan BARU dimulai kosong; bukan klaim seluruh stok kota nol.
 draft.stock.cityWarehouses[cityId]={iron:0,coal:0,senjata:[0,0,0],zirah:[0,0,0]};draft.decisions.push({type:'warehouse-open',cityId});
}
function applyCityPurchase(draft,cityId,material,quantity){
 if(draft.decisions.length>=MAX_DECISIONS)throw Error('batas catatan keputusan tercapai');
 const quote=workshopInputQuote(material,quantity),stock=cityWarehouse(draft,cityId),cash=draft.diplomacy.kingdoms.Singasari;
 if(quote.costMilli>cash.coinsMilli)throw Error('kas tidak cukup');if(!Number.isSafeInteger(stock[material]+quantity))throw Error('stok terlalu besar');
 stock[material]+=quantity;cash.coinsMilli-=quote.costMilli;draft.decisions.push({type:'city-purchase',cityId,material,quantity});
}
function applyCitySale(draft,cityId,material,quantity){
 if(draft.decisions.length>=MAX_DECISIONS)throw Error('batas catatan keputusan tercapai');
 const quote=workshopFreeSaleQuote(material,quantity),stock=cityWarehouse(draft,cityId),cash=draft.diplomacy.kingdoms.Singasari;
 if(stock[material]-reservedQuantity(draft,cityId,material)<quantity)throw Error('stok bebas tidak cukup');
 if(!Number.isSafeInteger(cash.coinsMilli+quote.proceedsMilli))throw Error('kas terlalu besar');
 stock[material]-=quantity;cash.coinsMilli+=quote.proceedsMilli;draft.decisions.push({type:'city-sale',cityId,material,quantity});
}
function applyCityDiscard(draft,cityId,itemId,quantity){
 if(draft.decisions.length>=MAX_DECISIONS||!INVENTORY_ITEMS.some(i=>i.id===itemId)||!Number.isSafeInteger(quantity)||quantity<1)throw Error('barang atau jumlah tidak valid');
 const stock=cityWarehouse(draft,cityId),available=inventoryQuantity(stock,itemId)-reservedQuantity(draft,cityId,itemId);if(available<quantity)throw Error('stok bebas tidak cukup');
 if(itemId==='iron'||itemId==='coal')stock[itemId]-=quantity;else{const m=/^(senjata|zirah)([1-3])$/.exec(itemId);stock[m[1]][Number(m[2])-1]-=quantity;}
 draft.decisions.push({type:'city-discard',cityId,itemId,quantity});
}
function applyStockReservation(draft,cityId,itemId,quantity,purpose){
 if(draft.decisions.length>=MAX_DECISIONS||!INVENTORY_ITEMS.some(i=>i.id===itemId)||!Number.isSafeInteger(quantity)||quantity<1||!['construction','trade','military'].includes(purpose))throw Error('reservasi tidak valid');
 const available=inventoryQuantity(cityWarehouse(draft,cityId),itemId)-reservedQuantity(draft,cityId,itemId);
 if(quantity>available)throw Error('stok bebas tidak cukup');
 const id=`R${draft.decisions.length+1}`;
 draft.stock.reservations.push({id,cityId,itemId,quantity,purpose});
 draft.decisions.push({type:'stock-reservation',cityId,itemId,quantity,purpose});
}
function applyReservationRelease(draft,id){
 if(draft.decisions.length>=MAX_DECISIONS||typeof id!=='string')throw Error('reservasi tidak valid');
 const index=draft.stock.reservations.findIndex(r=>r.id===id);if(index<0)throw Error('reservasi tidak ditemukan');
 draft.stock.reservations.splice(index,1);draft.decisions.push({type:'stock-release',id});
}
// h.130 §5.2, 1.000 orang/batch dan empat turn. Lokasi ibu kota
// terpisah dari lokasi 8.000 pasukan awal yang belum diketahui.
export function recruitmentCostMilli(city){
 if(!city||city.kingdom!=='Singasari'||!Number.isFinite(city.opinion)||city.opinion<0||city.opinion>100)throw Error('kota perekrutan tidak valid');
 const resource=/Tambang Besi|Peternakan Wol|Peternakan Daging/.test(city.profile.production);
 // Tidak ada infrastruktur atau perang yang berjalan pada draft Januari.
 return 60000*(resource?90:100)*(city.opinion<40?110:100)/10000;
}
function applyRecruitment(draft,cityId){
 if(draft.decisions.length>=MAX_DECISIONS||!Number.isSafeInteger(cityId))throw Error('permintaan tidak valid');
 const city=draft.cities.find(c=>c.id===cityId);const cost=recruitmentCostMilli(city);
 const queue=draft.military.recruitment[cityId]??[];
 if(queue.length>=3)throw Error('antrean kota sudah penuh');
 const cash=draft.diplomacy.kingdoms.Singasari;
 // Hanya batch pertama dapat mulai; batch berikutnya belum dibayar.
 const starts=queue.length===0&&cash.coinsMilli>=cost;
 if(starts)cash.coinsMilli-=cost;
 queue.push({troops:1000,queuedTurn:draft.turn,startedTurn:starts?draft.turn:null,dueTurn:starts?draft.turn+4:null,paidMilli:starts?cost:0});
 draft.military.recruitment[cityId]=queue;
 draft.decisions.push({type:'recruitment',cityId});
}
// Structural equality: urutan properti JSON tak memengaruhi validitas.
function equal(a,b){
 if(a===b)return true;
 if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
 const ak=Object.keys(a),bk=Object.keys(b);
 return ak.length===bk.length && ak.every(k=>Object.hasOwn(b,k)&&equal(a[k],b[k]));
}
// Satu dispatcher untuk validasi dan laporan: tidak ada rumus kas kedua.
function replayDecision(expected,d,version){
 if(!d || typeof d!=='object' || Array.isArray(d))throw Error('keputusan tidak valid');
 if(d.type==='gift' && Object.keys(d).length===3 && typeof d.target==='string' && Number.isSafeInteger(d.amountMilli) && d.amountMilli>0)applyGift(expected,d.target,d.amountMilli);
 else if(version>=5 && d.type==='workshop' && Object.keys(d).length===4 && Number.isInteger(d.cityId) && typeof d.category==='string' && Number.isInteger(d.itemTier))applyWorkshopPlan(expected,d.cityId,d.category,d.itemTier);
 else if(version>=7 && d.type==='royal-conversion' && Object.keys(d).length===2 && Number.isSafeInteger(d.cityId))applyRoyalConversion(expected,d.cityId);
 else if(version>=7 && d.type==='tax-policy' && Object.keys(d).length===2 && typeof d.policy==='string')applyTaxPolicy(expected,d.policy);
 else if(version>=12 && d.type==='warehouse-open' && Object.keys(d).length===2 && Number.isSafeInteger(d.cityId))applyOpenWarehouse(expected,d.cityId);
 else if(version>=12 && d.type==='city-purchase' && Object.keys(d).length===4 && Number.isSafeInteger(d.cityId) && typeof d.material==='string' && Number.isSafeInteger(d.quantity))applyCityPurchase(expected,d.cityId,d.material,d.quantity);
 else if(version>=12 && d.type==='city-sale' && Object.keys(d).length===4 && Number.isSafeInteger(d.cityId) && typeof d.material==='string' && Number.isSafeInteger(d.quantity))applyCitySale(expected,d.cityId,d.material,d.quantity);
 else if(version>=12 && d.type==='city-discard' && Object.keys(d).length===4 && Number.isSafeInteger(d.cityId) && typeof d.itemId==='string' && Number.isSafeInteger(d.quantity))applyCityDiscard(expected,d.cityId,d.itemId,d.quantity);
 else if(version>=12 && d.type==='stock-reservation' && Object.keys(d).length===5 && Number.isSafeInteger(d.cityId) && typeof d.itemId==='string' && Number.isSafeInteger(d.quantity) && typeof d.purpose==='string')applyStockReservation(expected,d.cityId,d.itemId,d.quantity,d.purpose);
 else if(version>=12 && d.type==='stock-release' && Object.keys(d).length===2 && typeof d.id==='string')applyReservationRelease(expected,d.id);
 else if(version>=11 && d.type==='building-construction' && Object.keys(d).length===3 && Number.isSafeInteger(d.cityId) && typeof d.name==='string')applyBuildingConstruction(expected,d.cityId,d.name);
 else if(version>=11 && d.type==='workshop-free-sale' && Object.keys(d).length===3 && typeof d.material==='string' && Number.isSafeInteger(d.quantity))applyWorkshopFreeSale(expected,d.material,d.quantity);
 else if(version>=10 && d.type==='inventory-discard' && Object.keys(d).length===3 && typeof d.itemId==='string' && Number.isSafeInteger(d.quantity))applyInventoryDiscard(expected,d.itemId,d.quantity);
 else if(version>=9 && d.type==='workshop-purchase' && Object.keys(d).length===3 && typeof d.material==='string' && Number.isSafeInteger(d.quantity))applyWorkshopPurchase(expected,d.material,d.quantity);
 else if(version>=9 && d.type==='recruitment' && Object.keys(d).length===2 && Number.isSafeInteger(d.cityId))applyRecruitment(expected,d.cityId);
 else if(version>=3 && d.type==='mission' && Object.keys(d).length===2 && (typeof d.target==='string'||d.target===null))applyMission(expected,d.target);
 else throw Error('jenis keputusan tidak dikenal');
}
function validateVersion(state,version) {
 try{
  if(!state || !Array.isArray(state.decisions) || state.decisions.length>MAX_DECISIONS)return false;
  const expected=base(version);
  for(const d of state.decisions)replayDecision(expected,d,version);
  return equal(state,expected);
 }catch{return false;}
}
export function validateCampaignDraft(state){return validateVersion(state,12);}
export function campaignOpenCityWarehouse(state,cityId){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');const next=structuredClone(state);applyOpenWarehouse(next,cityId);return next;
}
export function campaignBuyCityMaterial(state,cityId,material,quantity){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');const next=structuredClone(state);applyCityPurchase(next,cityId,material,quantity);return next;
}
export function campaignSellCityStock(state,cityId,material,quantity){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');const next=structuredClone(state);applyCitySale(next,cityId,material,quantity);return next;
}
export function campaignDiscardCityInventory(state,cityId,itemId,quantity){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');const next=structuredClone(state);applyCityDiscard(next,cityId,itemId,quantity);return next;
}
export function campaignReserveStock(state,cityId,itemId,quantity,purpose){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const next=structuredClone(state);applyStockReservation(next,cityId,itemId,quantity,purpose);return next;
}
export function campaignReleaseStock(state,id){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const next=structuredClone(state);applyReservationRelease(next,id);return next;
}
// Laporan kas nyata pada draft Januari; ini bukan laporan bulanan/pajak.
// Nominal diambil dari replay transaksi itu sendiri, termasuk biaya rekrutmen
// yang hanya dibayar saat batch mulai, bukan dari prakiraan UI.
export function campaignCashHistory(state){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const running=base(),openingMilli=running.diplomacy.kingdoms.Singasari.coinsMilli,entries=[];
 for(const decision of state.decisions){
  const before=running.diplomacy.kingdoms.Singasari.coinsMilli;
  replayDecision(running,decision,12);
  const after=running.diplomacy.kingdoms.Singasari.coinsMilli;
  if(before!==after)entries.push({decision:structuredClone(decision),incomeMilli:Math.max(0,after-before),expenseMilli:Math.max(0,before-after),balanceMilli:after});
 }
 return {openingMilli,closingMilli:running.diplomacy.kingdoms.Singasari.coinsMilli,entries};
}
// Pratinjau murni dari data draft yang sama, tidak menyimpan hasil dan tidak
// menggerakkan turn. 100 pekerja adalah asumsi tampilan sampai populasi ada.
export function previewCampaignWorkshopProduction(state,category,itemTier){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 equipmentSpec({category,itemTier,workshopTier:1});
 const legacy=state.stock.workshops[5],stock={iron:legacy.iron,coal:legacy.coal};
 for(const kind of ['senjata','zirah'])for(let tier=1;tier<=3;tier++)stock[`${kind}${tier}`]=legacy[kind][tier-1];
 const reserved={};for(const r of state.stock.reservations.filter(r=>r.cityId===5))reserved[r.itemId]=(reserved[r.itemId]??0)+r.quantity;
 const result=processProductionMonth({lastProcessedTurn:null,coinsMilli:state.diplomacy.kingdoms.Singasari.coinsMilli,
  cities:[{id:5,availableWorkers:100,stock,reserved}],buildings:[{id:'malang-workshop',cityId:5,type:`${category}${itemTier}`,tier:1,workers:100,enabled:true,damaged:false,priority:1}]},1);
 return result.report[0];
}
export function campaignBuildPublic(state,cityId,name){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const next=structuredClone(state);applyBuildingConstruction(next,cityId,name);return next;
}
export function campaignSellWorkshopStock(state,material,quantity){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const next=structuredClone(state);applyWorkshopFreeSale(next,material,quantity);return next;
}
export function campaignDiscardInventory(state,itemId,quantity){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const next=structuredClone(state);applyInventoryDiscard(next,itemId,quantity);return next;
}
export function campaignWorkshopPurchase(state,material,quantity){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const next=structuredClone(state);applyWorkshopPurchase(next,material,quantity);return next;
}
export function campaignRecruitment(state,cityId){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const next=structuredClone(state);applyRecruitment(next,cityId);return next;
}
export function campaignGift(state,target,amountMilli){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const next=structuredClone(state);applyGift(next,target,amountMilli);return next;
}
export function campaignMission(state,target){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const next=structuredClone(state);applyMission(next,target);return next;
}
export function campaignWorkshopPlan(state,cityId,category,itemTier){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const next=structuredClone(state);applyWorkshopPlan(next,cityId,category,itemTier);return next;
}
export function campaignTaxPolicy(state,policy){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const next=structuredClone(state);applyTaxPolicy(next,policy);return next;
}
export function campaignRoyalConversion(state,cityId){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const next=structuredClone(state);applyRoyalConversion(next,cityId);return next;
}
// Pratinjau menggunakan aturan transfer yang sama, tanpa mengubah state.
export function previewCampaignGift(state,target,amountMilli){
 const next=campaignGift(state,target,amountMilli);
 return {amountMilli,bonus:next.diplomacy.relations[target].Singasari-state.diplomacy.relations[target].Singasari};
}
export function campaignDraftFromLedger(ledger){
 readLedger(ledger);const draft=base();for(const gift of ledger.gifts)applyGift(draft,gift.target,gift.amountMilli);return draft;
}
export function saveCampaignDraft(storage,state){
 if(!validateCampaignDraft(state))throw Error('state kampanye parsial tidak valid');
 const json=JSON.stringify(state);if(!validateCampaignDraft(JSON.parse(json)))throw Error('serialisasi state tidak valid');
 // Jangan menimpa cadangan baik dengan data utama yang telah rusak.
 const old=storage.getItem(DRAFT_KEY);
 if(old!==null && old!==json){let previous;try{previous=JSON.parse(old);}catch{/* data utama rusak */}
  if(validateCampaignDraft(previous))storage.setItem(BACKUP_DRAFT_KEY,old);
 }
 storage.setItem(DRAFT_KEY,json);
}
// Replay diverifikasi sebelum perubahan versi; format lama tidak dihapus.
function migrateDraft(state, version){
 if(!validateVersion(state,version))throw Error('draft lama rusak atau versi tidak didukung');
 const migrated=base();
 // Gunakan dispatcher validasi yang sama: jenis keputusan baru tidak
 // boleh diam-diam hilang dari migrasi berikutnya.
 for(const d of state.decisions)replayDecision(migrated,d,version);
 return migrated;
}
export function restoreCampaignDraft(storage){
 let raw=storage.getItem(BACKUP_DRAFT_KEY),legacy=0;
 if(raw===null){raw=storage.getItem(V11_BACKUP_DRAFT_KEY);if(raw!==null)legacy=11;}
 if(raw===null){raw=storage.getItem(V10_BACKUP_DRAFT_KEY);if(raw!==null)legacy=10;}
 if(raw===null){raw=storage.getItem(V9_BACKUP_DRAFT_KEY);if(raw!==null)legacy=9;}
 if(raw===null){raw=storage.getItem(V8_BACKUP_DRAFT_KEY);if(raw!==null)legacy=8;}
 if(raw===null){raw=storage.getItem(V7_BACKUP_DRAFT_KEY);if(raw!==null)legacy=7;}
 if(raw===null){raw=storage.getItem(V6_BACKUP_DRAFT_KEY);if(raw!==null)legacy=6;}
 if(raw===null){raw=storage.getItem(V5_BACKUP_DRAFT_KEY);if(raw!==null)legacy=5;}
 if(raw===null)throw Error('tidak ada cadangan');
 let state;try{state=JSON.parse(raw);}catch{throw Error('cadangan rusak: JSON tidak valid');}
 if(legacy)state=migrateDraft(state,legacy);
 else if(!validateCampaignDraft(state))throw Error('cadangan rusak atau versi tidak didukung');
 // Salin langsung: jangan menimpa cadangan dengan data utama yang rusak.
 storage.setItem(DRAFT_KEY,JSON.stringify(state));return state;
}
export function loadCampaignDraft(storage){
 let raw=storage.getItem(DRAFT_KEY),legacy=0;
 if(raw===null){raw=storage.getItem(V11_DRAFT_KEY);if(raw!==null)legacy=11;}
 if(raw===null){raw=storage.getItem(V10_DRAFT_KEY);if(raw!==null)legacy=10;}
 if(raw===null){raw=storage.getItem(V9_DRAFT_KEY);if(raw!==null)legacy=9;}
 if(raw===null){raw=storage.getItem(V8_DRAFT_KEY);if(raw!==null)legacy=8;}
 if(raw===null){raw=storage.getItem(V7_DRAFT_KEY);if(raw!==null)legacy=7;}
 if(raw===null){raw=storage.getItem(V6_DRAFT_KEY);if(raw!==null)legacy=6;}
 if(raw===null){raw=storage.getItem(V5_DRAFT_KEY);if(raw!==null)legacy=5;}
 if(raw===null){raw=storage.getItem(V4_DRAFT_KEY);if(raw!==null)legacy=4;}
 if(raw===null){raw=storage.getItem(V3_DRAFT_KEY);if(raw!==null)legacy=3;}
 if(raw===null){raw=storage.getItem(PREVIOUS_DRAFT_KEY);if(raw!==null)legacy=2;}
 if(raw===null){raw=storage.getItem(LEGACY_DRAFT_KEY);if(raw!==null)legacy=1;}
 if(raw===null)return null;
 let state;try{state=JSON.parse(raw);}catch{throw Error('draft rusak: JSON tidak valid');}
 if(legacy){
  const migrated=migrateDraft(state,legacy);
  saveCampaignDraft(storage,migrated);return migrated;
 }
 if(!validateCampaignDraft(state))throw Error('draft rusak atau versi tidak didukung');return state;
}
