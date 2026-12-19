import test from 'node:test';
import assert from 'node:assert/strict';
import {newTurnState,advancePhase,resolveTurnEvent,runTurnToEvent,finishTurnAfterEvent} from '../src/turn-system.js';
import {drawEvent,resolveFallback} from '../src/event-system.js';
import {createRecruitmentState,receiveRecruitment,queueRecruitment,startRecruitment} from '../src/recruitment-system.js';
import {saveSlot,loadSlot} from '../src/save-system.js';
import {validateTurnState} from '../src/turn-system.js';

function handlers(){
 const h=Object.fromEntries(Array.from({length:8},(_,i)=>[i+1,()=>{}]));
 h[1]=(d,t)=>{d.recruitment=receiveRecruitment(d.recruitment,t).state;d.recruitment=startRecruitment(d.recruitment,t).state;};
 h[9]=(d,t)=>{const card=drawEvent({turn:t,rngState:d.rng,candidates:[],fallbackTargets:['city'],coinsMilli:d.recruitment.coinsMilli});d.rng=card.rngState;return card;};
 h[10]=(d,t)=>t===1212?'won':'active';return h;
}
function resolve(d,card,choice){
 const result=resolveFallback({coinsMilli:d.recruitment.coinsMilli,legitimacy:d.legitimacy,cityOpinion:d.cityOpinion,pendingEvent:card},choice);
 d.recruitment.coinsMilli=result.coinsMilli;d.cityOpinion=result.cityOpinion;d.legitimacy=result.legitimacy;
}

test('event kosong dan handler async ditolak tanpa menjalankan efek pada state asal',()=>{
 let s=newTurnState({x:0});
 assert.throws(()=>advancePhase(s,{1:async d=>{d.x++}}),/asinkron/);assert.equal(s.data.x,0);
 assert.throws(()=>advancePhase(s,{1:()=>Promise.reject(Error('gagal'))}),/asinkron/);
 let leaked;const safe=advancePhase(s,{1:d=>{leaked=d;d.x=5;}});leaked.x=99;assert.equal(safe.data.x,5);
 for(let i=1;i<=8;i++)s=advancePhase(s,{[i]:()=>{}});
 const original=structuredClone(s);
 for(const value of [null,undefined,0,[]])assert.throws(()=>advancePhase(s,{9:d=>{d.x++;return value;}}));
 assert.deepEqual(s,original);
 const card={turn:1,id:'card',options:['A']};const waiting=advancePhase(s,{9:()=>card});
 card.options.push('B');assert.deepEqual(waiting.pendingEvent.options,['A']);
 assert.throws(()=>resolveTurnEvent(waiting,'A',async d=>{d.x++;}),/asinkron/);
 assert.equal(waiting.data.x,0);assert.equal(waiting.phase,9);
});

test('orkestrator butuh seluruh fase dan transaksi berhenti ketika event menunggu',()=>{
 const city={id:5,control:'controlled',currentCostMilli:60000,garrison:0,queue:[]};
 const initial=newTurnState({recruitment:createRecruitmentState({coinsMilli:121000,cities:[city]}),rng:23,legitimacy:10,cityOpinion:{city:60}});
 const h=handlers();let incomplete={...h};delete incomplete[7];
 assert.throws(()=>runTurnToEvent(initial,incomplete),/sepuluh/);assert.equal(initial.phase,1);
 h[1]=(d,t)=>{d.recruitment=receiveRecruitment(d.recruitment,t).state;d.recruitment=queueRecruitment(d.recruitment,{turn:t,cityId:5});d.recruitment=startRecruitment(d.recruitment,t).state;};
 const waiting=runTurnToEvent(initial,h);assert.equal(waiting.phase,9);assert.equal(waiting.data.recruitment.coinsMilli,61000);assert.equal(waiting.pendingEvent.turn,1);
 assert.equal(initial.data.recruitment.coinsMilli,121000);
 const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};
 saveSlot(storage,'slot-1',{version:1,turn:1,seed:23,rngState:waiting.data.rng,state:waiting},validateTurnState);
 const loaded=loadSlot(storage,'slot-1',validateTurnState).state;
 assert.deepEqual(loaded,waiting);assert.throws(()=>runTurnToEvent(loaded,h));
 assert.throws(()=>finishTurnAfterEvent(loaded,'X',resolve,h));
 const failed={...h,10:()=>{throw Error('suksesi belum selesai');}};
 assert.throws(()=>finishTurnAfterEvent(loaded,'A',resolve,failed));assert.equal(loaded.data.recruitment.coinsMilli,61000);
 const done=finishTurnAfterEvent(loaded,'A',resolve,h);
 assert.equal(done.data.recruitment.coinsMilli,60000);assert.equal(done.data.cityOpinion.city,61);assert.equal(done.turn,2);
 assert.throws(()=>finishTurnAfterEvent(done,'A',resolve,h));
});

test('1.212 turn harness parsial: antrean nyata dan satu event, fase lain tetap stub uji',()=>{
 const city={id:5,control:'controlled',currentCostMilli:60000,garrison:0,queue:[]};
 let s=newTurnState({recruitment:createRecruitmentState({coinsMilli:120000,cities:[city]}),rng:7,legitimacy:10,cityOpinion:{city:60}});
 const h=handlers();h[1]=(d,t)=>{
  d.recruitment=receiveRecruitment(d.recruitment,t).state;
  if(t===1)for(let i=0;i<2;i++)d.recruitment=queueRecruitment(d.recruitment,{turn:t,cityId:5});
  d.recruitment=startRecruitment(d.recruitment,t).state;
 };
 for(let t=1;t<=1212;t++){
  assert.equal(s.turn,t);s=runTurnToEvent(s,h);
  assert.equal(s.pendingEvent.turn,t);assert.equal(s.lastEventTurn,t-1);
  if(t===5)assert.equal(s.data.recruitment.cities[0].garrison,1000);
  if(t===9)assert.equal(s.data.recruitment.cities[0].garrison,2000);
  s=finishTurnAfterEvent(s,'B',resolve,h);
 }
 assert.equal(s.turn,1212);assert.equal(s.status,'won');
 assert.equal(s.lastCompletedTurn,1212);assert.equal(s.lastEventTurn,1212);
 assert.equal(s.data.recruitment.cities[0].garrison,2000);assert.equal(s.data.recruitment.coinsMilli,0);
});
