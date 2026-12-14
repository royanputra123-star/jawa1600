import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {newCampaignDraft,campaignGift,campaignMission,campaignWorkshopPlan,campaignTaxPolicy,validateCampaignDraft,saveCampaignDraft,loadCampaignDraft,restoreCampaignDraft,DRAFT_KEY,BACKUP_DRAFT_KEY,V6_DRAFT_KEY,V6_BACKUP_DRAFT_KEY} from '../src/campaign-state.js';
import {taxPolicyRule} from '../src/rules.js';
import {calculateLimitedEconomyMonth} from '../src/monthly-economy.js';
const store=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),m};};
test('kebijakan dipilih sekali dalam draft yang sama, membayar legitimasi dan bertahan save/load',()=>{
 let before=campaignWorkshopPlan(campaignMission(campaignGift(newCampaignDraft(),'Kadiri',20000),'Mataram'),5,'zirah',2);
 const snapshot=structuredClone(before),after=campaignTaxPolicy(before,'tinggi');
 assert.deepEqual(before,snapshot);assert.equal(after.points.legitimacy,23);assert.equal(after.taxPolicy,'tinggi');assert.equal(after.taxPolicySetTurn,1);
 assert.deepEqual(after.cities.map(c=>c.opinion),before.cities.map(c=>c.opinion));assert.deepEqual(after.diplomacy,before.diplomacy);
 assert.equal(after.workshopPlans[5].itemTier,2);assert.equal(validateCampaignDraft(after),true);
 for(const policy of ['tinggi','normal','rendah'])assert.throws(()=>campaignTaxPolicy(after,policy));
 assert.throws(()=>campaignTaxPolicy(before,'kekacauan'));const db=store();saveCampaignDraft(db,after);
 const loaded=loadCampaignDraft(db);assert.deepEqual(loaded,after);assert.throws(()=>campaignTaxPolicy(loaded,'rendah'));
 for(const change of [x=>x.points.legitimacy++,x=>x.taxPolicy='rendah',x=>x.taxPolicySetTurn=0,x=>x.decisions.at(-1).policy='normal']){
  const bad=structuredClone(after);change(bad);assert.equal(validateCampaignDraft(bad),false);assert.throws(()=>saveCampaignDraft(db,bad));assert.deepEqual(loadCampaignDraft(db),after);
 }
});
test('v6 dan cadangannya dimigrasikan tanpa kehilangan keputusan atau menghapus sumber',()=>{
 const raw=readFileSync(new URL('./fixtures/draft-v6.json',import.meta.url),'utf8'),db=store();db.m.set(V6_DRAFT_KEY,raw);
 const migrated=loadCampaignDraft(db);assert.equal(migrated.version,7);assert.equal(migrated.taxPolicy,null);assert.equal(migrated.taxPolicySetTurn,null);
 assert.deepEqual(migrated.decisions,JSON.parse(raw).decisions);assert.equal(migrated.diplomacy.mission.target,'Mataram');assert.deepEqual(migrated.workshopPlans[5],{category:'zirah',itemTier:2});assert.equal(db.m.get(V6_DRAFT_KEY),raw);
 const b=store();b.m.set(V6_BACKUP_DRAFT_KEY,raw);b.m.set(DRAFT_KEY,'{');const recovered=restoreCampaignDraft(b);
 assert.deepEqual(recovered,migrated);assert.equal(b.m.get(V6_BACKUP_DRAFT_KEY),raw);assert.deepEqual(loadCampaignDraft(b),migrated);
 const invalid=store();const damaged=JSON.parse(raw);damaged.taxPolicy='tinggi';invalid.m.set(V6_DRAFT_KEY,JSON.stringify(damaged));assert.throws(()=>loadCampaignDraft(invalid));assert.equal(invalid.m.has(DRAFT_KEY),false);
 invalid.m.set(BACKUP_DRAFT_KEY,'{');invalid.m.set(V6_BACKUP_DRAFT_KEY,raw);assert.throws(()=>restoreCampaignDraft(invalid));assert.equal(invalid.m.has(DRAFT_KEY),false);
});
test('sumber kebijakan sama digunakan perhitungan ekonomi terbatas, bukan turn kampanye',()=>{
 assert.deepEqual(taxPolicyRule('tinggi'),{taxModifierBp:1500,opinionPerTurn:-3,unrestChanceBp:500});
 assert.deepEqual(taxPolicyRule('rendah'),{taxModifierBp:-1000,opinionPerTurn:2,unrestChanceBp:0});
 const draft=campaignTaxPolicy(newCampaignDraft(),'tinggi');
 const input={turn:1,lastProcessedTurn:null,treasury:{numerator:'0',denominator:'1'},taxPolicy:draft.taxPolicy,cities:[{id:6,npdMilli:11000,sharePercent:35,localOpinion:54,modifiersBp:[800],activeModifiers:[{buildingId:'pasar',modifierBp:500}]}],buildings:[{id:'pasar',enabled:true,priority:2,costMilli:500}],workshops:[]};
 assert.deepEqual(calculateLimitedEconomyMonth(input).report.cityTax,{numerator:'4928',denominator:'1'});
 assert.deepEqual(calculateLimitedEconomyMonth({...input,taxPolicy:'rendah'}).report.cityTax,{numerator:'7931',denominator:'2'});
 assert.throws(()=>calculateLimitedEconomyMonth({...input,taxPolicy:'palsu'}));
 assert.equal(draft.turn,1);assert.equal(draft.cities.find(c=>c.id===6).opinion,54);
});

test('konversi Kadipaten mengubah status, bagian dan Opinion sekali, serta tersimpan bersama keputusan lain',async()=>{
 const {campaignRoyalConversion}=await import('../src/campaign-state.js');
 const before=campaignTaxPolicy(campaignWorkshopPlan(newCampaignDraft(),5,'senjata',1),'tinggi');
 const snapshot=structuredClone(before),after=campaignRoyalConversion(before,6),city=after.cities.find(c=>c.id===6);
 assert.deepEqual(before,snapshot);assert.equal(after.points.legitimacy,13);assert.equal(city.status,'kerajaan');assert.equal(city.sharePercent,100);assert.equal(city.opinion,24);
 assert.deepEqual(city.royalConversion,{turn:1,recoveryBlockedTurns:8});assert.equal(city.capital,false);assert.equal(city.npd,11);
 assert.deepEqual(after.cities.find(c=>c.id===5),before.cities.find(c=>c.id===5));assert.equal(validateCampaignDraft(after),true);
 for(const id of [6,2,5,999,-1])assert.throws(()=>campaignRoyalConversion(after,id));
 const db=store();saveCampaignDraft(db,after);assert.deepEqual(loadCampaignDraft(db),after);
 const bad=structuredClone(after);bad.cities.find(c=>c.id===6).royalConversion.recoveryBlockedTurns=0;
 assert.equal(validateCampaignDraft(bad),false);assert.throws(()=>saveCampaignDraft(db,bad));assert.deepEqual(loadCampaignDraft(db),after);
});
