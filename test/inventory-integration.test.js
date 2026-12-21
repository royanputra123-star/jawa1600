import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {newCampaignDraft,campaignDiscardInventory,campaignWorkshopPurchase,validateCampaignDraft,saveCampaignDraft,loadCampaignDraft,restoreCampaignDraft,DRAFT_KEY,BACKUP_DRAFT_KEY,V9_DRAFT_KEY,V9_BACKUP_DRAFT_KEY} from '../src/campaign-state.js';
import {INVENTORY_ITEMS,OTHER_ITEM_IMAGES,inventoryQuantity} from '../src/inventory-catalog.js';
import {GENERAL_BUILDINGS,buildingImage} from '../src/building-catalog.js';
import {CITY_PROFILES} from '../src/city-profiles.js';
const store=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),m};};
const fixture=readFileSync(new URL('./fixtures/draft-v9.json',import.meta.url),'utf8');

test('migrasi dan pemulihan v9 mempertahankan pembelian, rekrutmen, diplomasi dan sumber asli',()=>{
 const old=JSON.parse(fixture),db=store();db.m.set(V9_DRAFT_KEY,fixture);const state=loadCampaignDraft(db);
 assert.deepEqual(state,{...old,version:12,stock:{...old.stock,reservations:[],cityWarehouses:{}}});assert.ok(state.decisions.some(d=>d.type==='workshop-purchase'));assert.ok(state.decisions.some(d=>d.type==='recruitment'));
 assert.equal(db.m.get(V9_DRAFT_KEY),fixture);assert.equal(validateCampaignDraft(state),true);
 const backup=store();backup.m.set(V9_BACKUP_DRAFT_KEY,fixture);backup.m.set(DRAFT_KEY,'{');assert.deepEqual(restoreCampaignDraft(backup),state);assert.equal(backup.m.get(V9_BACKUP_DRAFT_KEY),fixture);
 const corrupt=store(),bad=structuredClone(old);bad.stock.workshops[5].iron++;corrupt.m.set(V9_DRAFT_KEY,JSON.stringify(bad));assert.throws(()=>loadCampaignDraft(corrupt));assert.equal(corrupt.m.has(DRAFT_KEY),false);
});
test('stok pengurangan sama dengan pembelian bengkel, atomik, disimpan dan tervalidasi replay',()=>{
 const initial=newCampaignDraft(),purchased=campaignWorkshopPurchase(initial,'iron',10),next=campaignDiscardInventory(purchased,'iron',12);
 assert.equal(initial.stock.workshops[5].iron,1000);assert.equal(purchased.stock.workshops[5].iron,1010);assert.equal(next.stock.workshops[5].iron,998);assert.equal(next.diplomacy.kingdoms.Singasari.coinsMilli,purchased.diplomacy.kingdoms.Singasari.coinsMilli);
 const db=store();saveCampaignDraft(db,purchased);saveCampaignDraft(db,next);assert.deepEqual(loadCampaignDraft(db),next);assert.deepEqual(JSON.parse(db.m.get(BACKUP_DRAFT_KEY)),purchased);
 const edited=structuredClone(next);edited.stock.workshops[5].iron++;assert.equal(validateCampaignDraft(edited),false);
 for(const [id,n] of [['iron',999],['coal',201],['senjata1',1],['bad',1],['iron',0],['iron',-1],['iron',1.5],['iron',Number.MAX_SAFE_INTEGER+1],['iron','1']]){
  const before=structuredClone(next);assert.throws(()=>campaignDiscardInventory(next,id,n));assert.deepEqual(next,before);
 }
 assert.equal(inventoryQuantity(next.stock.workshops[5],'senjata1'),0);assert.equal(inventoryQuantity(next.stock.workshops[5],'zirah3'),0);assert.throws(()=>inventoryQuantity(next.stock.workshops[5],'zirah4'));
});
test('gambar item dan bangunan katalog maupun profil tersedia di repo',()=>{
 for(const path of [...INVENTORY_ITEMS.map(i=>i.image),...OTHER_ITEM_IMAGES.map(f=>`../assets/items/${f}`),...GENERAL_BUILDINGS.map(b=>b.image)])assert.ok(existsSync(new URL(path,import.meta.url)),path);
 for(const p of CITY_PROFILES)for(const name of [...p.buildings,p.production,p.industry].filter(Boolean)){const path=buildingImage(name);assert.ok(path&&existsSync(new URL(path,import.meta.url)),`${p.id}: ${name}`);}
});
