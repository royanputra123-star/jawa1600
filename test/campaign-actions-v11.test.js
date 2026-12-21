import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newCampaignDraft,campaignBuildPublic,campaignSellWorkshopStock,workshopFreeSaleQuote,campaignWorkshopPurchase,campaignDiscardInventory,validateCampaignDraft,saveCampaignDraft,loadCampaignDraft,restoreCampaignDraft,DRAFT_KEY,V10_DRAFT_KEY,V10_BACKUP_DRAFT_KEY} from '../src/campaign-state.js';
const store=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),m};};

test('konstruksi aktual membayar kas dan legitimasi serta memberi Opinion sekali',()=>{
 const initial=newCampaignDraft(),next=campaignBuildPublic(initial,5,'Benteng');
 assert.equal(initial.diplomacy.kingdoms.Singasari.coinsMilli,420000);assert.equal(next.diplomacy.kingdoms.Singasari.coinsMilli,70000);
 assert.equal(next.points.legitimacy,24);assert.equal(next.cities.find(c=>c.id===5).opinion,64);assert.deepEqual(next.cities.find(c=>c.id===5).profile.buildings,['Kastil','Pasar','Benteng']);
 const before=structuredClone(next);
 for(const [id,name] of [[5,'Benteng'],[5,'Arena'],[10,'Benteng'],[999,'Pasar'],[6,'Kastil'],[6,'Perpustakaan/Akademia'],[6,'Infrastruktur']])assert.throws(()=>campaignBuildPublic(next,id,name));
 assert.deepEqual(next,before);assert.throws(()=>campaignBuildPublic(campaignBuildPublic(newCampaignDraft(),5,'Benteng'),6,'Arena')); // kas tidak cukup
 const built=campaignBuildPublic(newCampaignDraft(),6,'Benteng');assert.equal(built.cities.find(c=>c.id===6).opinion,56);
});
test('jual stok bebas memakai stok yang sama dan 90% harga tanpa biaya kedua',()=>{
 let s=newCampaignDraft();assert.deepEqual(workshopFreeSaleQuote('iron',100),{material:'iron',quantity:100,proceedsMilli:1800});
 s=campaignWorkshopPurchase(s,'iron',100);s=campaignDiscardInventory(s,'iron',50);
 const before=structuredClone(s),sold=campaignSellWorkshopStock(s,'iron',100);
 assert.equal(sold.stock.workshops[5].iron,950);assert.equal(sold.diplomacy.kingdoms.Singasari.coinsMilli,before.diplomacy.kingdoms.Singasari.coinsMilli+1800);assert.deepEqual(s,before);
 for(const [material,quantity] of [['iron',1051],['coal',201],['senjata1',1],['iron',0],['iron',-1],['iron',0.1],['iron','10'],['iron',Number.MAX_SAFE_INTEGER]])assert.throws(()=>campaignSellWorkshopStock(s,material,quantity));
 const tampered=structuredClone(sold);tampered.diplomacy.kingdoms.Singasari.coinsMilli++;assert.equal(validateCampaignDraft(tampered),false);
});
test('v10 migrasi replay lengkap dan cadangan tetap tidak berubah',()=>{
 const old=readFileSync(new URL('./fixtures/draft-v10.json',import.meta.url),'utf8'),source=JSON.parse(old),db=store();db.m.set(V10_DRAFT_KEY,old);
 const migrated=loadCampaignDraft(db);assert.deepEqual(migrated,{...source,version:12,stock:{...source.stock,reservations:[],cityWarehouses:{}}});assert.equal(db.m.get(V10_DRAFT_KEY),old);
 const stored=campaignSellWorkshopStock(migrated,'iron',20);saveCampaignDraft(db,stored);assert.deepEqual(loadCampaignDraft(db),stored);
 const backup=store();backup.m.set(V10_BACKUP_DRAFT_KEY,old);assert.deepEqual(restoreCampaignDraft(backup),migrated);assert.equal(backup.m.get(V10_BACKUP_DRAFT_KEY),old);
 source.stock.workshops[5].iron++;const corrupt=store();corrupt.m.set(V10_DRAFT_KEY,JSON.stringify(source));assert.throws(()=>loadCampaignDraft(corrupt));assert.equal(corrupt.m.has(DRAFT_KEY),false);
});

test('laporan kas merekonstruksi transaksi aktual termasuk rekrutmen hanya ketika dibayar',async()=>{
 const {campaignCashHistory,campaignRecruitment,campaignGift}=await import('../src/campaign-state.js');
 let s=newCampaignDraft();s=campaignGift(s,'Kadiri',20000);s=campaignRecruitment(s,5);s=campaignRecruitment(s,5);s=campaignSellWorkshopStock(s,'iron',100);
 const report=campaignCashHistory(s);assert.equal(report.openingMilli,420000);assert.equal(report.closingMilli,s.diplomacy.kingdoms.Singasari.coinsMilli);
 assert.deepEqual(report.entries.map(x=>[x.incomeMilli,x.expenseMilli]),[[0,20000],[0,54000],[1800,0]]);
 assert.equal(report.entries.reduce((sum,x)=>sum+x.incomeMilli-x.expenseMilli,report.openingMilli),report.closingMilli);
 const built=campaignBuildPublic(newCampaignDraft(),5,'Benteng');assert.equal(campaignCashHistory(built).entries[0].expenseMilli,350000);
 const bad=structuredClone(s);bad.diplomacy.kingdoms.Singasari.coinsMilli++;assert.throws(()=>campaignCashHistory(bad));
});

test('simpan dan pulihkan transaksi gabungan v11 tanpa kehilangan bangunan atau stok',()=>{
 const db=store();let state=campaignSellWorkshopStock(newCampaignDraft(),'iron',100);state=campaignBuildPublic(state,5,'Benteng');saveCampaignDraft(db,state);
 const loaded=loadCampaignDraft(db);assert.deepEqual(loaded,state);assert.equal(loaded.stock.workshops[5].iron,900);assert.ok(loaded.cities.find(c=>c.id===5).profile.buildings.includes('Benteng'));
});
