import test from 'node:test';
import assert from 'node:assert/strict';
import {newCampaignDraft,campaignGift,campaignMission,campaignWorkshopPlan,saveCampaignDraft,loadCampaignDraft,restoreCampaignDraft,DRAFT_KEY,BACKUP_DRAFT_KEY,V4_DRAFT_KEY} from '../src/campaign-state.js';
import {equipmentSpec} from '../src/industry-system.js';
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),m};};
// Rekonstruksi format sebelum v6; sumber fixtures lama tetap diuji.
function toPreV6(s){s.stock=null;s.military=null;delete s.taxPolicy;delete s.taxPolicySetTurn;s.points={legitimacy:null,law:null,diplomacy:null};for(const c of s.characters){delete c.alive;delete c.imprisoned;delete c.appointmentStatus;}return s;}
test('pilihan bengkel Malang bersama keputusan diplomasi bertahan saat save/load dan memakai resep yang ditampilkan',()=>{
 const base=newCampaignDraft();let state=campaignGift(base,'Kadiri',20000);state=campaignMission(state,'Mataram');state=campaignWorkshopPlan(state,5,'zirah',2);
 assert.equal(base.workshopPlans[5],undefined);assert.deepEqual(state.workshopPlans[5],{category:'zirah',itemTier:2});
 assert.deepEqual(equipmentSpec({...state.workshopPlans[5],workshopTier:1}),{capacity:30,recipe:{iron:2,coal:1}});
 assert.deepEqual(state.stock.workshops[5],{iron:1000,coal:200,senjata:[0,0,0],zirah:[0,0,0]});assert.equal(state.diplomacy.kingdoms.Singasari.coinsMilli,400000);
 assert.throws(()=>campaignWorkshopPlan(state,11,'senjata',1));assert.throws(()=>campaignWorkshopPlan(state,5,'meriam',1));assert.throws(()=>campaignWorkshopPlan(state,5,'senjata',4));
 const db=storage();saveCampaignDraft(db,state);assert.deepEqual(loadCampaignDraft(db),state);
 const bad=structuredClone(state);bad.workshopPlans[5].itemTier=3;assert.throws(()=>saveCampaignDraft(db,bad));assert.deepEqual(loadCampaignDraft(db),state);
});
test('migrasi v4 mempertahankan hadiah dan misi tanpa menghapus save lama',()=>{
 let old=campaignMission(campaignGift(newCampaignDraft(),'Kadiri',20000),'Mataram');toPreV6(old);old.version=4;delete old.workshopPlans;
 const db=storage(),raw=JSON.stringify(old);db.m.set(V4_DRAFT_KEY,raw);const result=loadCampaignDraft(db);
 assert.equal(result.version,12);assert.deepEqual(result.workshopPlans,{});assert.equal(result.diplomacy.mission.target,'Mataram');
 assert.equal(result.diplomacy.kingdoms.Singasari.coinsMilli,400000);assert.equal(db.m.get(V4_DRAFT_KEY),raw);assert.ok(db.m.has(DRAFT_KEY));
});

test('cadangan valid dapat dipulihkan setelah draft utama rusak tanpa mengganti cadangan dengan data rusak',()=>{
 const db=storage(),first=campaignGift(newCampaignDraft(),'Kadiri',20000),second=campaignWorkshopPlan(first,5,'senjata',1);
 saveCampaignDraft(db,first);saveCampaignDraft(db,second);const backup=db.m.get(BACKUP_DRAFT_KEY);
 db.m.set(DRAFT_KEY,'{');assert.throws(()=>loadCampaignDraft(db));assert.deepEqual(restoreCampaignDraft(db),first);
 assert.equal(db.m.get(BACKUP_DRAFT_KEY),backup);assert.deepEqual(loadCampaignDraft(db),first);
 db.m.set(BACKUP_DRAFT_KEY,'{"version":999}');const primary=db.m.get(DRAFT_KEY);assert.throws(()=>restoreCampaignDraft(db));assert.equal(db.m.get(DRAFT_KEY),primary);
});
test('gagal menulis cadangan tidak menimpa state utama',()=>{
 const db=storage(),first=newCampaignDraft(),second=campaignGift(first,'Kadiri',1000);saveCampaignDraft(db,first);const raw=db.m.get(DRAFT_KEY);
 const fail={getItem:db.getItem,setItem:(key,value)=>{if(key===BACKUP_DRAFT_KEY)throw Error('quota');db.setItem(key,value);}};
 assert.throws(()=>saveCampaignDraft(fail,second));assert.equal(db.m.get(DRAFT_KEY),raw);assert.deepEqual(loadCampaignDraft(db),first);
});

test('migrasi v5 riil mempertahankan seluruh keputusan dan menambah nilai awal desain',async()=>{
 const {readFileSync}=await import('node:fs');
 const {V5_DRAFT_KEY}=await import('../src/campaign-state.js');
 const raw=readFileSync(new URL('./fixtures/draft-v5.json',import.meta.url),'utf8'),db=storage();
 db.m.set(V5_DRAFT_KEY,raw);const next=loadCampaignDraft(db);
 assert.equal(next.version,12);assert.deepEqual(next.points,{legitimacy:25,law:25,diplomacy:25});
 assert.deepEqual(next.decisions,JSON.parse(raw).decisions);
 assert.deepEqual(next.workshopPlans[5],{category:'zirah',itemTier:2});
 assert.equal(next.diplomacy.mission.target,'Mataram');assert.equal(next.diplomacy.kingdoms.Singasari.coinsMilli,400000);
 assert.equal(db.m.get(V5_DRAFT_KEY),raw);assert.deepEqual(loadCampaignDraft(db),next);
 for(const c of next.characters.filter(c=>c.id>=1055&&c.id<=1058))assert.ok(c.alive && !c.imprisoned && c.age>=16);
 assert.equal(next.characters.filter(c=>c.appointmentStatus==='free-candidate').length,7);
 const corrupt=storage(),bad=JSON.parse(raw);bad.workshopPlans[5].itemTier=3;corrupt.m.set(V5_DRAFT_KEY,JSON.stringify(bad));
 assert.throws(()=>loadCampaignDraft(corrupt));assert.equal(corrupt.m.has(DRAFT_KEY),false);
});

test('cadangan v5 dapat dipulihkan setelah migrasi tanpa mengubah sumber',async()=>{
 const {readFileSync}=await import('node:fs');
 const {V5_BACKUP_DRAFT_KEY}=await import('../src/campaign-state.js');
 const raw=readFileSync(new URL('./fixtures/draft-v5.json',import.meta.url),'utf8'),db=storage();
 db.m.set(V5_BACKUP_DRAFT_KEY,raw);const restored=restoreCampaignDraft(db);
 assert.equal(restored.version,12);assert.deepEqual(restored.workshopPlans[5],{category:'zirah',itemTier:2});
 assert.equal(db.m.get(V5_BACKUP_DRAFT_KEY),raw);assert.deepEqual(loadCampaignDraft(db),restored);
 const previous=db.m.get(DRAFT_KEY);db.m.set(V5_BACKUP_DRAFT_KEY,'{');assert.throws(()=>restoreCampaignDraft(db));assert.equal(db.m.get(DRAFT_KEY),previous);
});
