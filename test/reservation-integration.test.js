import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newCampaignDraft,campaignReserveStock,campaignReleaseStock,campaignInventoryAvailable,campaignDiscardInventory,campaignSellWorkshopStock,campaignWorkshopPurchase,previewCampaignWorkshopProduction,validateCampaignDraft,saveCampaignDraft,loadCampaignDraft,restoreCampaignDraft,DRAFT_KEY,V11_DRAFT_KEY,V11_BACKUP_DRAFT_KEY} from '../src/campaign-state.js';
import {processProductionMonth} from '../src/production-system.js';
const storage=()=>{const map=new Map();return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),map};};

test('reservasi melindungi stok fisik dari penjualan dan pembuangan, dan pembatalan membuka kembali stok',()=>{
 const a=newCampaignDraft(),b=campaignReserveStock(a,5,'iron',900,'trade'),before=structuredClone(b);
 assert.deepEqual(campaignInventoryAvailable(b,5,'iron'),{total:1000,reserved:900,available:100});
 assert.throws(()=>campaignSellWorkshopStock(b,'iron',101));assert.throws(()=>campaignDiscardInventory(b,'iron',101));assert.deepEqual(b,before);
 const sold=campaignSellWorkshopStock(b,'iron',100);assert.equal(sold.stock.workshops[5].iron,900);assert.equal(sold.diplomacy.kingdoms.Singasari.coinsMilli,421800);
 assert.deepEqual(campaignInventoryAvailable(sold,5,'iron'),{total:900,reserved:900,available:0});
 const released=campaignReleaseStock(sold,b.stock.reservations[0].id);assert.equal(campaignInventoryAvailable(released,5,'iron').available,900);assert.throws(()=>campaignReleaseStock(released,b.stock.reservations[0].id));
 for(const [city,id,n,purpose] of [[6,'iron',1,'trade'],[5,'coal',201,'military'],[5,'iron',1,'other'],[5,'iron',0,'trade'],[5,'x',1,'trade']])assert.throws(()=>campaignReserveStock(a,city,id,n,purpose));
});
test('reservasi, rencana, penjualan, data lama dan cadangan bertahan simpan muat/migrasi',()=>{
 const raw=readFileSync(new URL('./fixtures/draft-v11.json',import.meta.url),'utf8'),old=JSON.parse(raw),db=storage();db.map.set(V11_DRAFT_KEY,raw);
 const state=loadCampaignDraft(db);assert.deepEqual(state,{...old,version:12,stock:{...old.stock,reservations:[],cityWarehouses:{}}});assert.equal(db.map.get(V11_DRAFT_KEY),raw);
 assert.ok(state.decisions.some(x=>x.type==='building-construction'));assert.ok(state.decisions.some(x=>x.type==='workshop-free-sale'));
 const next=campaignReserveStock(state,5,'iron',10,'military');saveCampaignDraft(db,next);assert.deepEqual(loadCampaignDraft(db),next);
 const backup=storage();backup.map.set(V11_BACKUP_DRAFT_KEY,raw);assert.deepEqual(restoreCampaignDraft(backup),state);assert.equal(backup.map.get(V11_BACKUP_DRAFT_KEY),raw);
 const bad=structuredClone(next);bad.stock.reservations[0].quantity++;assert.equal(validateCampaignDraft(bad),false);assert.throws(()=>saveCampaignDraft(db,bad));assert.deepEqual(loadCampaignDraft(db),next);
 const damaged=storage();old.stock.workshops[5].iron++;damaged.map.set(V11_DRAFT_KEY,JSON.stringify(old));assert.throws(()=>loadCampaignDraft(damaged));assert.equal(damaged.map.has(DRAFT_KEY),false);
});
test('mesin produksi tidak menggunakan stok yang dicadangkan dan gagal atomik untuk reservasi rusak',()=>{
 const input={lastProcessedTurn:null,coinsMilli:500,cities:[{id:5,availableWorkers:100,stock:{iron:100,coal:5},reserved:{iron:94,coal:2}}],buildings:[{id:'bengkel',cityId:5,type:'zirah2',tier:1,workers:100,enabled:true,damaged:false,priority:1}]};
 const before=structuredClone(input),result=processProductionMonth(input,1);assert.deepEqual(input,before);assert.equal(result.report[0].amount,3);assert.deepEqual(result.state.cities[0].stock,{iron:94,coal:2,zirah2:3});assert.equal(result.state.coinsMilli,0);
 const invalid=structuredClone(input);invalid.cities[0].reserved.iron=101;const snapshot=structuredClone(invalid);assert.throws(()=>processProductionMonth(invalid,1));assert.deepEqual(invalid,snapshot);
});
test('pratinjau memakai kas dan stok bebas kampanye sesungguhnya namun tidak memajukan atau mengubah state',()=>{
 let state=campaignWorkshopPurchase(newCampaignDraft(),'coal',3);state=campaignReserveStock(state,5,'iron',990,'construction');state=campaignReserveStock(state,5,'coal',200,'trade');
 const before=structuredClone(state),report=previewCampaignWorkshopProduction(state,'zirah',2);assert.equal(report.amount,3);assert.deepEqual(report.consumed,{iron:6,coal:3});assert.equal(report.costMilli,500);assert.deepEqual(state,before);
});

test('gudang kota berbeda memakai satu kas dan stok lokal, tanpa perpindahan otomatis',async()=>{
 const {campaignOpenCityWarehouse,campaignBuyCityMaterial,campaignSellCityStock,campaignDiscardCityInventory}=await import('../src/campaign-state.js');
 const start=newCampaignDraft();assert.throws(()=>campaignBuyCityMaterial(start,6,'iron',20));assert.throws(()=>campaignOpenCityWarehouse(start,10));assert.throws(()=>campaignOpenCityWarehouse(start,5));
 let s=campaignOpenCityWarehouse(start,6);assert.equal(campaignInventoryAvailable(s,6,'iron').total,0);assert.equal(campaignInventoryAvailable(s,5,'iron').total,1000);
 s=campaignBuyCityMaterial(s,6,'iron',100);assert.equal(s.diplomacy.kingdoms.Singasari.coinsMilli,418000);assert.equal(campaignInventoryAvailable(s,6,'iron').total,100);assert.equal(campaignInventoryAvailable(s,5,'iron').total,1000);
 s=campaignReserveStock(s,6,'iron',70,'construction');assert.throws(()=>campaignSellCityStock(s,6,'iron',31));assert.throws(()=>campaignDiscardCityInventory(s,6,'iron',31));
 const before=structuredClone(s);assert.throws(()=>campaignBuyCityMaterial(s,6,'iron',Number.MAX_SAFE_INTEGER));assert.deepEqual(s,before);
 s=campaignSellCityStock(s,6,'iron',30);assert.equal(s.diplomacy.kingdoms.Singasari.coinsMilli,418540);assert.deepEqual(campaignInventoryAvailable(s,6,'iron'),{total:70,reserved:70,available:0});assert.equal(campaignInventoryAvailable(s,5,'iron').total,1000);
 const db=storage();saveCampaignDraft(db,s);assert.deepEqual(loadCampaignDraft(db),s);s=campaignReleaseStock(loadCampaignDraft(db),s.stock.reservations[0].id);s=campaignDiscardCityInventory(s,6,'iron',20);assert.equal(campaignInventoryAvailable(s,6,'iron').total,50);
 const bad=structuredClone(s);bad.stock.cityWarehouses[6].iron++;assert.equal(validateCampaignDraft(bad),false);
});

test('reservasi kota lain tidak mengurangi pratinjau produksi Malang',async()=>{
 const {campaignOpenCityWarehouse,campaignBuyCityMaterial}=await import('../src/campaign-state.js');
 let s=campaignOpenCityWarehouse(newCampaignDraft(),6);s=campaignBuyCityMaterial(s,6,'iron',100);s=campaignReserveStock(s,6,'iron',100,'trade');
 const preview=previewCampaignWorkshopProduction(s,'senjata',1);assert.equal(preview.amount,60);assert.deepEqual(preview.consumed,{iron:120});assert.equal(s.stock.workshops[5].iron,1000);
});
