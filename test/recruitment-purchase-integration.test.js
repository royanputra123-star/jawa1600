import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newCampaignDraft,campaignGift,campaignRoyalConversion,campaignWorkshopPurchase,campaignRecruitment,workshopInputQuote,recruitmentCostMilli,validateCampaignDraft,saveCampaignDraft,loadCampaignDraft,restoreCampaignDraft,DRAFT_KEY,V8_DRAFT_KEY,V8_BACKUP_DRAFT_KEY} from '../src/campaign-state.js';
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),m};};

test('pembelian bahan dan rekrutmen menggunakan kas yang sama dan bertahan save/load',()=>{
 const original=newCampaignDraft();let state=campaignWorkshopPurchase(original,'iron',100);
 assert.equal(original.diplomacy.kingdoms.Singasari.coinsMilli,420000);
 assert.equal(state.stock.workshops[5].iron,1100);assert.equal(state.diplomacy.kingdoms.Singasari.coinsMilli,418000);
 state=campaignWorkshopPurchase(state,'coal',25);assert.equal(state.stock.workshops[5].coal,225);assert.equal(state.diplomacy.kingdoms.Singasari.coinsMilli,417700);
 state=campaignRecruitment(state,5);assert.equal(state.diplomacy.kingdoms.Singasari.coinsMilli,363700);
 assert.deepEqual(state.military.recruitment[5],[{troops:1000,queuedTurn:1,startedTurn:1,dueTurn:5,paidMilli:54000}]);
 state=campaignRecruitment(campaignRecruitment(state,5),5);assert.equal(state.diplomacy.kingdoms.Singasari.coinsMilli,363700);assert.equal(state.military.recruitment[5][1].startedTurn,null);
 assert.throws(()=>campaignRecruitment(state,5));assert.throws(()=>campaignRecruitment(state,10));
 assert.equal(state.military.initialTroops,8000);assert.equal(state.military.initialLocation,null);
 const db=storage();saveCampaignDraft(db,state);assert.deepEqual(loadCampaignDraft(db),state);
 for(const edit of [s=>s.military.recruitment[5][0].paidMilli=0,s=>s.military.recruitment[5][0].dueTurn=4,s=>s.stock.workshops[5].iron++,s=>s.diplomacy.kingdoms.Singasari.coinsMilli++]){
  const bad=structuredClone(state);edit(bad);assert.equal(validateCampaignDraft(bad),false);assert.throws(()=>saveCampaignDraft(db,bad));assert.deepEqual(loadCampaignDraft(db),state);
 }
});

test('pengeluaran diskresioner tidak membuat kas negatif; batch tetap menunggu dana',()=>{
 let s=campaignGift(newCampaignDraft(),'Kadiri',420000);const before=structuredClone(s);
 assert.throws(()=>campaignWorkshopPurchase(s,'iron',1));assert.deepEqual(s,before);
 s=campaignRecruitment(s,5);assert.equal(s.diplomacy.kingdoms.Singasari.coinsMilli,0);assert.equal(s.military.recruitment[5][0].startedTurn,null);assert.equal(s.military.recruitment[5][0].paidMilli,0);
 for(const [material,quantity] of [['iron',0],['coal',-1],['emas',1],['coal',1.5],['iron',Number.MAX_SAFE_INTEGER]])assert.throws(()=>workshopInputQuote(material,quantity));
 const converted=campaignRoyalConversion(newCampaignDraft(),6);assert.equal(recruitmentCostMilli(converted.cities.find(c=>c.id===6)),59400);
 assert.equal(recruitmentCostMilli(converted.cities.find(c=>c.id===7)),60000);
});

test('v8 dan cadangannya dimigrasi utuh tanpa menghapus sumber',()=>{
 const raw=readFileSync(new URL('./fixtures/draft-v8.json',import.meta.url),'utf8'),old=JSON.parse(raw),db=storage();db.m.set(V8_DRAFT_KEY,raw);
 const migrated=loadCampaignDraft(db);assert.equal(migrated.version,12);assert.deepEqual(migrated.decisions,old.decisions);assert.deepEqual(migrated.stock,{...old.stock,reservations:[],cityWarehouses:{}});assert.deepEqual(migrated.diplomacy,old.diplomacy);
 assert.equal(migrated.points.legitimacy,13);assert.equal(migrated.cities.find(c=>c.id===6).opinion,24);assert.equal(db.m.get(V8_DRAFT_KEY),raw);
 const b=storage();b.m.set(V8_BACKUP_DRAFT_KEY,raw);b.m.set(DRAFT_KEY,'{');assert.deepEqual(restoreCampaignDraft(b),migrated);assert.equal(b.m.get(V8_BACKUP_DRAFT_KEY),raw);
 const invalid=storage(),bad=JSON.parse(raw);bad.stock.workshops[5].iron++;invalid.m.set(V8_DRAFT_KEY,JSON.stringify(bad));assert.throws(()=>loadCampaignDraft(invalid));assert.equal(invalid.m.has(DRAFT_KEY),false);
});
