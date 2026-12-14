import test from 'node:test';
import assert from 'node:assert/strict';
import {drawEvent,resolveFallback} from '../src/event-system.js';
const candidates=[
 {id:'D-1',chain:false,targets:[{id:'city-1',options:['A','B']}]},
 {id:'D-2',chain:true,targets:[{id:'city-1',options:['A']},{id:'city-2',options:['B']}]},
 {id:'WB-01',chain:false,targets:[{id:'west-1',options:['A','B']}]},
 {id:'WB-02',chain:false,targets:[]},
];
test('undian deterministik, pembatasan Barat dan satu kartu',()=>{
 const opts={turn:1,rngState:21,candidates};
 assert.deepEqual(drawEvent(opts),drawEvent(opts));
 assert.notEqual(drawEvent(opts).id,'WB-01');
 assert.equal(drawEvent({...opts,turn:781}).id,'WB-01');
 assert.throws(()=>drawEvent({...opts,alreadyDrawnTurn:1}));
 assert.throws(()=>drawEvent({...opts,candidates:[candidates[0],candidates[0]]}));
});
test('simulasi 1.212 undian primitif reproducible dan masing-masing satu kartu',()=>{
 function simulate(){let rngState=1; const seen=new Set(); for(let turn=1;turn<=1212;turn++){const card=drawEvent({turn,rngState,candidates});rngState=card.rngState; assert.equal(card.turn,turn);seen.add(card.id);if(turn===781) assert.equal(card.id,'WB-01');}return {rngState,seen:[...seen].sort()};}
 assert.deepEqual(simulate(),simulate()); assert.ok(simulate().seen.includes('D-2'));
});
test('fallback: biaya, target, idempotensi, kas kurang dan tanpa kota',()=>{
 const card=drawEvent({turn:1,rngState:7,candidates:[],fallbackTargets:['city'],coinsMilli:1000});
 const state={coinsMilli:1000,legitimacy:5,cityOpinion:{city:60},pendingEvent:card};
 const after=resolveFallback(state,'A');assert.equal(after.coinsMilli,0);assert.equal(after.cityOpinion.city,61);assert.equal(state.coinsMilli,1000);
 assert.throws(()=>resolveFallback(after,'A'));
 assert.throws(()=>resolveFallback({...state,coinsMilli:999},'A'));
 assert.equal(resolveFallback(state,'B').cityOpinion.city,59);
 const noCity=drawEvent({turn:2,rngState:7,candidates:[],coinsMilli:1000});
 assert.deepEqual(noCity.options,['B']);
 assert.equal(resolveFallback({...state,pendingEvent:noCity},'B').legitimacy,4);
 const poor=drawEvent({turn:2,rngState:7,candidates:[],fallbackTargets:['city'],coinsMilli:999});
 assert.deepEqual(poor.options,['B']);
});
