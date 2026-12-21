import test from 'node:test';
import assert from 'node:assert/strict';
import {assignMission,recallMission,processMissionPhase} from '../src/diplomatic-mission.js';
import {newCampaignDraft,campaignGift,campaignMission,saveCampaignDraft,loadCampaignDraft,PREVIOUS_DRAFT_KEY,V3_DRAFT_KEY,DRAFT_KEY} from '../src/campaign-state.js';
import {newTurnState,advancePhase} from '../src/turn-system.js';
const officer={id:1057,role:'Diplomat',age:43,alive:true,imprisoned:false};
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),m};};
// Rekonstruksi format sebelum v6; sumber fixtures lama tetap diuji.
function toPreV6(s){s.stock=null;s.military=null;delete s.taxPolicy;delete s.taxPolicySetTurn;s.points={legitimacy:null,law:null,diplomacy:null};for(const c of s.characters){delete c.alive;delete c.imprisoned;delete c.appointmentStatus;}return s;}
test('draft misi aktif, dipanggil, dikirim ulang dan bertahan save/load bersama hadiah',()=>{
 const s=newCampaignDraft();let a=campaignGift(s,'Kadiri',40000);a=campaignMission(a,'Kadiri');
 assert.equal(a.diplomacy.mission.target,'Kadiri');assert.equal(a.diplomacy.relations.Kadiri.Singasari,60);
 assert.throws(()=>campaignMission(a,'Mataram'));assert.throws(()=>campaignMission(s,'Singasari'));
 a=campaignMission(a,null);a=campaignMission(a,'Mataram');const db=storage();saveCampaignDraft(db,a);assert.deepEqual(loadCampaignDraft(db),a);
 assert.equal(s.diplomacy.mission,null);assert.equal(a.diplomacy.kingdoms.Singasari.coinsMilli,380000);
 const invalid=structuredClone(a);invalid.diplomacy.mission.target='Kadiri';assert.throws(()=>saveCampaignDraft(db,invalid));assert.deepEqual(loadCampaignDraft(db),a);
});
test('fase 8 diplomat memvalidasi prasyarat, sekali per turn, dan membatasi opinion',()=>{
 const d=newCampaignDraft().diplomacy;
 assert.throws(()=>assignMission(d,{turn:1,officer:{...officer,age:15},target:'Kadiri'}));
 assert.throws(()=>assignMission(d,{turn:1,officer:{...officer,alive:false},target:'Kadiri'}));
 assert.throws(()=>assignMission(d,{turn:1,officer:{...officer,imprisoned:true},target:'Kadiri'}));
 const first=assignMission(d,{turn:1,officer,target:'Kadiri'}),recalled=recallMission(first,{turn:1});
 const second=assignMission(recalled,{turn:1,officer,target:'Mataram'}),processed=processMissionPhase(second,{turn:1,officer});
 assert.equal(processed.state.relations.Kadiri.Singasari,58);assert.equal(processed.state.relations.Mataram.Singasari,57);
 assert.throws(()=>processMissionPhase(processed.state,{turn:1,officer}));assert.throws(()=>assignMission(d,{turn:1,officer,target:'Tidak ada'}));
 assert.throws(()=>processMissionPhase(d,{turn:2,officer}));
 const dead=processMissionPhase(processed.state,{turn:2,officer:{...officer,alive:false}});assert.equal(dead.result,'ended');assert.equal(dead.state.mission,null);
 const cap=structuredClone(d);cap.relations.Kadiri.Singasari=100;const capped=assignMission(cap,{turn:1,officer,target:'Kadiri'});assert.equal(processMissionPhase(capped,{turn:1,officer}).state.relations.Kadiri.Singasari,100);
});
test('handler fase 8 terisolasi menggunakan kerangka turn; fase lain memakai stub uji, bukan kampanye',()=>{
 let s=newTurnState({diplomacy:assignMission(newCampaignDraft().diplomacy,{turn:1,officer,target:'Kadiri'})});
 const handlers=Object.fromEntries(Array.from({length:7},(_,i)=>[i+1,()=>{}]));
 handlers[8]=(data,turn)=>{data.diplomacy=processMissionPhase(data.diplomacy,{turn,officer}).state;};
 for(let i=1;i<=8;i++)s=advancePhase(s,handlers);
 assert.equal(s.phase,9);assert.equal(s.data.diplomacy.relations.Kadiri.Singasari,59);
 assert.throws(()=>processMissionPhase(s.data.diplomacy,{turn:1,officer}));
});
test('draft v2 diverifikasi dan dimigrasi tanpa menghapus sumber',()=>{
 const db=storage(),old=campaignGift(newCampaignDraft(),'Kadiri',20000);toPreV6(old);old.version=2;delete old.workshopPlans;old.characters=old.characters.filter(c=>c.id>=1055 && c.id<=1058 || c.id>=1071);delete old.diplomacy.mission;delete old.diplomacy.lastMissionTurn;
 const raw=JSON.stringify(old);db.m.set(PREVIOUS_DRAFT_KEY,raw);const next=loadCampaignDraft(db);
 assert.equal(next.version,11);assert.equal(next.diplomacy.relations.Kadiri.Singasari,59);assert.equal(next.diplomacy.mission,null);
 assert.equal(db.m.get(PREVIOUS_DRAFT_KEY),raw);assert.ok(db.m.has(DRAFT_KEY));
});

test('draft v3 membawa keputusan misi dan hadiah ke v4 tanpa menghapus data lama',()=>{
 const db=storage();let old=campaignGift(newCampaignDraft(),'Kadiri',40000);old=campaignMission(old,'Mataram');
 toPreV6(old);old.version=3;delete old.workshopPlans;old.characters=old.characters.filter(c=>c.id>=1055&&c.id<=1058 || c.id>=1071);
 const raw=JSON.stringify(old);db.m.set(V3_DRAFT_KEY,raw);const next=loadCampaignDraft(db);
 assert.equal(next.version,11);assert.equal(next.characters.length,128);assert.equal(next.diplomacy.mission.target,'Mataram');
 assert.equal(next.diplomacy.kingdoms.Singasari.coinsMilli,380000);assert.equal(db.m.get(V3_DRAFT_KEY),raw);
});
