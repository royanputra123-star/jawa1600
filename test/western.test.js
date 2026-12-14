import test from 'node:test';
import assert from 'node:assert/strict';
import {WESTERN_POWERS,updateWesternJanuary,westernIntroCandidates,resolveWesternIntro} from '../src/western-system.js';
import {drawEvent} from '../src/event-system.js';
function state(coinsMilli=10000){return {coinsMilli,west:Object.fromEntries(WESTERN_POWERS.map(name=>[name,{active:false,influence:0,opinionToPlayer:50}])),seenEvents:[],lastWesternJanuary:null};}
test('Barat aktif Januari 1565, +1 setiap Januari sekali, tanpa penciptaan wilayah',()=>{
 const start=state();assert.deepEqual(updateWesternJanuary(start,780),start);
 const active=updateWesternJanuary(start,781);assert.ok(WESTERN_POWERS.every(n=>active.west[n].active&&active.west[n].influence===1));
 assert.equal(start.west.Inggris.active,false);assert.throws(()=>updateWesternJanuary(active,781));
 assert.deepEqual(updateWesternJanuary(active,782),active);assert.throws(()=>updateWesternJanuary(active,805));assert.throws(()=>updateWesternJanuary(active,780));
 const later=updateWesternJanuary(active,793);assert.ok(WESTERN_POWERS.every(n=>later.west[n].influence===2));
 assert.equal(Object.hasOwn(later,'regions'),false);
});
test('satu WB-01–04 melalui undian, biaya dan efek satu kali',()=>{
 const active=updateWesternJanuary(state(),781);const candidates=westernIntroCandidates(active,781);assert.equal(candidates.length,4);
 const card=drawEvent({turn:781,rngState:1,candidates});const result=resolveWesternIntro(active,card,'A');
 assert.equal(result.coinsMilli,0);assert.equal(result.west[card.target].influence,4);assert.equal(result.west[card.target].opinionToPlayer,55);
 assert.throws(()=>resolveWesternIntro(result,card,'A'));assert.equal(westernIntroCandidates(result,781).length,3);
 assert.equal(westernIntroCandidates(result,782).length,0);
 const poor=updateWesternJanuary(state(9999),781);assert.ok(westernIntroCandidates(poor,781).every(x=>x.targets[0].options.join()==='B'));
 const poorCard=drawEvent({turn:781,rngState:1,candidates:westernIntroCandidates(poor,781)});
 assert.throws(()=>resolveWesternIntro(poor,poorCard,'A'));
 const denied=resolveWesternIntro(poor,poorCard,'B');assert.equal(denied.west[poorCard.target].influence,2);assert.equal(denied.west[poorCard.target].opinionToPlayer,47);
});
