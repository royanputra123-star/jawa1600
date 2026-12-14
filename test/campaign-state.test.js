import test from 'node:test';
import assert from 'node:assert/strict';
import {newCampaignDraft,campaignGift,validateCampaignDraft,saveCampaignDraft,loadCampaignDraft,campaignDraftFromLedger,DRAFT_KEY} from '../src/campaign-state.js';
import {initialLedger,recordGift,readLedger} from '../src/diplomatic-ledger.js';
const store=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),m};};
test('state parsial terpadu berisi kota, desa, opinion individual, pejabat dan data yang belum diketahui',()=>{
 const s=newCampaignDraft();assert.equal(validateCampaignDraft(s),true);assert.equal(s.turn,1);assert.deepEqual(s.date,{year:1500,month:1});
 assert.equal(s.cities.length,25);assert.equal(s.villages.length,22);assert.equal(s.families.length,13);assert.equal(s.characters.length,4);
 assert.equal(s.cities.find(c=>c.name==='Malang').opinion,62);assert.equal(s.cities.find(c=>c.name==='Batu').opinion,54);
 assert.deepEqual(s.cities.find(c=>c.id===5).profile.buildings,['Kastil','Pasar']);assert.equal(s.cities.find(c=>c.id===5).profile.production,'Tambang Besi T3');
 assert.ok(s.cities.every(c=>c.profile.buildings.length<=3 && c.profile.buildings.every(b=>b!=='Infrastruktur')));
 assert.equal(s.cities.find(c=>c.id===1).profile.buildings.includes('Perpustakaan/Akademia'),true);
 assert.equal(s.families.find(f=>f.name==='Brawijaya').opinion,39);assert.equal(s.points.legitimacy,null);assert.equal(s.geography,null);
});
test('keputusan, simpan, tutup, muat: kas dan opinion sama dan atomic jika tak mampu',()=>{
 const first=newCampaignDraft(),s1=campaignGift(first,'Kadiri',40000),s2=campaignGift(s1,'Mataram',20000),db=store();
 assert.equal(first.diplomacy.kingdoms.Singasari.coinsMilli,420000);
 assert.equal(s2.diplomacy.kingdoms.Singasari.coinsMilli,360000);assert.equal(s2.diplomacy.relations.Kadiri.Singasari,60);
 assert.throws(()=>campaignGift(s2,'Kadiri',400000));assert.equal(s2.decisions.length,2);
 saveCampaignDraft(db,s2);const loaded=loadCampaignDraft(db);assert.deepEqual(loaded,s2);
 assert.equal(loaded.diplomacy.relations.Mataram.Singasari,57);
});
test('versi, tanggal, saldo, opinion, riwayat dan state tidak dikenal ditolak tanpa menimpa save',()=>{
 const db=store(),s=campaignGift(newCampaignDraft(),'Kadiri',1000);saveCampaignDraft(db,s);const raw=db.m.get(DRAFT_KEY);
 for(const change of [x=>x.version++,x=>x.turn++,x=>x.date.month++,x=>x.diplomacy.kingdoms.Singasari.coinsMilli++,x=>x.cities[0].opinion++,x=>x.decisions[0].amountMilli=-1,x=>x.extra=true]){
 const bad=structuredClone(s);change(bad);assert.equal(validateCampaignDraft(bad),false);assert.throws(()=>saveCampaignDraft(db,bad));assert.equal(db.m.get(DRAFT_KEY),raw);
 db.m.set(DRAFT_KEY,JSON.stringify(bad));assert.throws(()=>loadCampaignDraft(db));db.m.set(DRAFT_KEY,raw);
 }
 db.m.set(DRAFT_KEY,'{');assert.throws(()=>loadCampaignDraft(db));
});
test('catatan diplomasi lama bermigrasi tanpa mengubah konsekuensi atau data aslinya',()=>{
 const old=recordGift(recordGift(initialLedger(),'Kadiri',40000),'Mataram',20000),draft=campaignDraftFromLedger(old);
 assert.deepEqual(draft.diplomacy,readLedger(old));assert.equal(draft.decisions.length,2);assert.equal(old.gifts.length,2);
});
