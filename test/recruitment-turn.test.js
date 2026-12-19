import test from 'node:test';
import assert from 'node:assert/strict';
import {createRecruitmentState,receiveRecruitment,queueRecruitment,startRecruitment} from '../src/recruitment-system.js';
const city=(id,cost=60000)=>({id,control:'controlled',currentCostMilli:cost,garrison:0,queue:[]});
function nextTurn(s,t){return startRecruitment(receiveRecruitment(s,t).state,t).state;}

test('rekrutmen dibayar saat mulai, selesai T+4 lalu batch berikutnya mulai',()=>{
 let s=createRecruitmentState({coinsMilli:120000,cities:[city(5)]});
 s=receiveRecruitment(s,1).state;
 for(let i=0;i<3;i++)s=queueRecruitment(s,{turn:1,cityId:5});
 assert.throws(()=>queueRecruitment(s,{turn:1,cityId:5}));
 const first=startRecruitment(s,1);s=first.state;
 assert.equal(s.coinsMilli,60000);assert.deepEqual(first.started,[{cityId:5,paidMilli:60000,dueTurn:5}]);
 for(let t=2;t<=4;t++){s=nextTurn(s,t);assert.equal(s.cities[0].garrison,0);}
 const arrival=receiveRecruitment(s,5);s=arrival.state;
 assert.deepEqual(arrival.completed,[{cityId:5,troops:1000}]);assert.equal(s.cities[0].garrison,1000);
 const second=startRecruitment(s,5);s=second.state;
 assert.equal(s.coinsMilli,0);assert.equal(s.cities[0].queue[0].dueTurn,9);assert.equal(s.cities[0].queue[1].startedTurn,null);
 for(let t=6;t<=8;t++)s=nextTurn(s,t);
 s=receiveRecruitment(s,9).state;assert.equal(s.cities[0].garrison,2000);
 const poor=startRecruitment(s,9);assert.deepEqual(poor.waiting,[5]);assert.equal(poor.state.cities[0].queue[0].paidMilli,0);
 assert.equal(poor.state.coinsMilli,0);
});

test('uang kurang, prioritas ID kota, biaya saat mulai dan larangan memproses ganda',()=>{
 let s=createRecruitmentState({coinsMilli:54000,cities:[city(9),city(5,54000)]});
 assert.throws(()=>receiveRecruitment(s,2));s=receiveRecruitment(s,1).state;
 s=queueRecruitment(s,{turn:1,cityId:9});s=queueRecruitment(s,{turn:1,cityId:5});
 const before=structuredClone(s),result=startRecruitment(s,1);
 assert.deepEqual(s,before);assert.deepEqual(result.waiting,[9]);assert.equal(result.state.coinsMilli,0);
 assert.equal(result.state.cities.find(c=>c.id===5).queue[0].startedTurn,1);
 assert.throws(()=>startRecruitment(result.state,1));assert.throws(()=>receiveRecruitment(result.state,1));
 let r=receiveRecruitment(result.state,2).state;
 r.coinsMilli=62000;r.cities.find(c=>c.id===9).currentCostMilli=62000;
 r=startRecruitment(r,2).state;
 assert.equal(r.coinsMilli,0);assert.equal(r.cities.find(c=>c.id===9).queue[0].paidMilli,62000);
});

test('kota diduduki menunggu; kedatangan saat kendali hilang berhenti tanpa perubahan',()=>{
 let s=createRecruitmentState({coinsMilli:60000,cities:[city(5)]});s=receiveRecruitment(s,1).state;
 s=queueRecruitment(s,{turn:1,cityId:5});s=startRecruitment(s,1).state;
 for(let t=2;t<=4;t++)s=nextTurn(s,t);
 s.cities[0].control='occupied';const before=structuredClone(s);
 assert.throws(()=>receiveRecruitment(s,5),/nasib rekrutmen/);assert.deepEqual(s,before);
 const s2=createRecruitmentState({coinsMilli:60000,cities:[{...city(5),control:'occupied'}]});
 const arrived=receiveRecruitment(s2,1).state;
 assert.throws(()=>queueRecruitment(arrived,{turn:1,cityId:5}));
});

test('state rusak atau biaya tidak sah ditolak sebelum mengubah data',()=>{
 assert.throws(()=>createRecruitmentState({coinsMilli:-1,cities:[]}));
 assert.throws(()=>createRecruitmentState({coinsMilli:0,cities:[city(5),city(5)]}));
 let s=createRecruitmentState({coinsMilli:60000,cities:[city(5)]});s=receiveRecruitment(s,1).state;s=queueRecruitment(s,{turn:1,cityId:5});s=startRecruitment(s,1).state;
 for(const edit of [s=>s.cities[0].queue[0].dueTurn=4,s=>s.cities[0].queue[0].paidMilli=0,s=>s.cities[0].garrison=-1,s=>s.lastStartTurn=0]){
  const bad=structuredClone(s);edit(bad);assert.throws(()=>receiveRecruitment(bad,2));
 }
});

test('snapshot antrean dari draft v9 valid tidak mengubah draft dan tidak mengarang garnisun',async()=>{
 const {newCampaignDraft,campaignRecruitment,validateCampaignDraft}=await import('../src/campaign-state.js');
 const {snapshotRecruitmentDraft}=await import('../src/recruitment-draft-adapter.js');
 let draft=campaignRecruitment(campaignRecruitment(newCampaignDraft(),5),5),before=structuredClone(draft);
 const conditions=draft.cities.filter(c=>c.kingdom==='Singasari').map(c=>({id:c.id,control:'controlled',garrison:c.id===5?123:0}));
 assert.throws(()=>snapshotRecruitmentDraft(draft,conditions.slice(1)),/seluruh kota/);
 let s=snapshotRecruitmentDraft(draft,conditions);
 assert.equal(s.coinsMilli,366000);assert.equal(s.cities.find(c=>c.id===5).queue.length,2);
 for(let turn=2;turn<=4;turn++)s=nextTurn(s,turn);
 s=receiveRecruitment(s,5).state;
 assert.equal(s.cities.find(c=>c.id===5).garrison,1123);assert.equal(s.cities.find(c=>c.id===5).queue[0].startedTurn,null);
 s=startRecruitment(s,5).state;assert.equal(s.coinsMilli,312000);
 assert.deepEqual(draft,before);assert.ok(validateCampaignDraft(draft));
 const corrupt=structuredClone(draft);corrupt.military.recruitment[5][0].dueTurn=3;
 assert.throws(()=>snapshotRecruitmentDraft(corrupt,conditions));
});
