import test from 'node:test';
import assert from 'node:assert/strict';
import {WESTERN_POWERS,updateWesternJanuary,westernAudienceCandidates,westernIntroCandidates,resolveWesternAudience} from '../src/western-system.js';
import {drawEvent} from '../src/event-system.js';
import {saveSlot,loadSlot} from '../src/save-system.js';
const initial=()=>({coinsMilli:10000,west:Object.fromEntries(WESTERN_POWERS.map(name=>[name,{active:false,influence:0,opinionToPlayer:98}])),seenEvents:[],lastWesternJanuary:null});
const store=()=>{const map=new Map();return {getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)};};
test('WB-07 terundi satu target aktif sejak 782, bertahan save/load dan hanya diproses sekali',()=>{
 const before=initial(),active=updateWesternJanuary(before,781);assert.deepEqual(westernAudienceCandidates(active,781),[]);
 const candidates=westernAudienceCandidates(active,782);assert.equal(candidates.length,1);assert.equal(candidates[0].targets.length,4);
 const card=drawEvent({turn:782,rngState:125,candidates});const s=store(),envelope={version:1,seed:125,rngState:card.rngState,turn:782,state:{active,card}};
 const validate=x=>x?.active?.coinsMilli===10000&&x?.card?.id==='WB-07';saveSlot(s,'slot-1',envelope,validate);
 const reloaded=loadSlot(s,'slot-1',validate).state;const next=resolveWesternAudience(reloaded.active,reloaded.card,'A');
 assert.equal(next.coinsMilli,0);assert.equal(next.west[card.target].opinionToPlayer,100);assert.equal(next.west[card.target].influence,3);
 assert.deepEqual(westernAudienceCandidates(next,782),[]);assert.throws(()=>resolveWesternAudience(next,card,'A'));assert.equal(before.west[card.target].active,false);
});
test('WB-07 menolak target palsu, biaya tidak cukup, dan membatasi opini/pengaruh',()=>{
 const a=updateWesternJanuary(initial(),781),poor={...a,coinsMilli:0};const candidates=westernAudienceCandidates(poor,782);assert.ok(candidates[0].targets.every(t=>t.options.join()==='B'));
 const card=drawEvent({turn:782,rngState:12,candidates});assert.throws(()=>resolveWesternAudience(poor,card,'A'));
 const bad={...card,target:'Kediri'};assert.throws(()=>resolveWesternAudience(poor,bad,'B'));
 const target=card.target,clamped=structuredClone(poor);clamped.west[target].influence=0;clamped.west[target].opinionToPlayer=1;
 const result=resolveWesternAudience(clamped,card,'B');assert.equal(result.west[target].influence,0);assert.equal(result.west[target].opinionToPlayer,0);assert.equal(poor.west[target].opinionToPlayer,98);
});
test('WB-01–04 tidak masuk undian setelah turn 781 meskipun pemasok keliru',()=>{
 const a=updateWesternJanuary(initial(),781),intro=westernIntroCandidates(a,781);const card=drawEvent({turn:782,rngState:13,candidates:intro,fallbackTargets:[],coinsMilli:10000});assert.equal(card.id,'FALLBACK-SUPPLIES');
});

test('fase 9 menyimpan kartu WB-07 tertunda dan resume tanpa mengundi ulang',async()=>{
 const {advancePhase,resolveTurnEvent,validateTurnState}=await import('../src/turn-system.js');
 const active=updateWesternJanuary(initial(),781),turn={turn:782,phase:9,status:'active',lastCompletedTurn:781,lastEventTurn:781,pendingEvent:null,data:{western:active,rng:49}};
 const pending=advancePhase(turn,{9:(data,t)=>{const card=drawEvent({turn:t,rngState:data.rng,candidates:westernAudienceCandidates(data.western,t)});data.rng=card.rngState;return card;}});
 assert.ok(validateTurnState(pending));assert.equal(pending.pendingEvent.id,'WB-07');assert.equal(turn.pendingEvent,null);
 const db=store(),validate=(s,envelope)=>validateTurnState(s)&&envelope.turn===s.turn&&envelope.rngState===s.data.rng;
 saveSlot(db,'autosave',{version:1,seed:49,rngState:pending.data.rng,turn:pending.turn,state:pending},validate);
 const loaded=loadSlot(db,'autosave',validate).state;assert.deepEqual(loaded,pending);
 assert.throws(()=>advancePhase(loaded,{9:()=>{throw Error('tidak boleh mengundi lagi');}}));
 const result=resolveTurnEvent(loaded,'A',(data,card,choice)=>{data.western=resolveWesternAudience(data.western,card,choice);});
 assert.equal(result.phase,10);assert.equal(result.lastEventTurn,782);assert.equal(result.pendingEvent,null);assert.equal(result.data.western.coinsMilli,0);assert.equal(result.data.rng,pending.data.rng);
 assert.throws(()=>resolveTurnEvent(result,'A',()=>{}));assert.equal(loaded.pendingEvent.id,'WB-07');
});
