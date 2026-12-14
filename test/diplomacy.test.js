import test from 'node:test';
import assert from 'node:assert/strict';
import {giveMoney,proposeAlliance} from '../src/diplomacy-system.js';
const state=()=>({kingdoms:{A:{coinsMilli:100000,diplomacy:10},B:{coinsMilli:500,diplomacy:10}},relations:{A:{B:42},B:{A:85}},wars:[],alliances:[],lastGiftBonus:{},lastAllianceRejection:{}});
test('hadiah diplomatik atomik dan relasi terarah',()=>{
 const old=state();const first=giveMoney(old,{sender:'A',target:'B',amountMilli:40000,turn:1});
 assert.equal(first.state.kingdoms.A.coinsMilli,60000);assert.equal(first.state.kingdoms.B.coinsMilli,40500);
 assert.equal(first.state.relations.B.A,87);assert.equal(first.state.relations.A.B,42);assert.equal(old.kingdoms.A.coinsMilli,100000);
 const again=giveMoney(first.state,{sender:'A',target:'B',amountMilli:20000,turn:2});assert.equal(again.bonus,0);
 assert.throws(()=>giveMoney(old,{sender:'A',target:'B',amountMilli:100001,turn:1}));assert.equal(old.kingdoms.A.coinsMilli,100000);
});
test('aliansi memeriksa perang, biaya, opini, penolakan dan masa tunggu',()=>{
 const old=state();const accepted=proposeAlliance(old,{sender:'A',target:'B',turn:1,roll:0});
 assert.equal(accepted.accepted,true);assert.equal(accepted.state.kingdoms.A.diplomacy,5);assert.equal(accepted.state.relations.B.A,95);assert.equal(old.alliances.length,0);
 assert.throws(()=>proposeAlliance(accepted.state,{sender:'A',target:'B',turn:2,roll:0}));
 const rejected=proposeAlliance(old,{sender:'A',target:'B',turn:1,roll:.999});assert.equal(rejected.accepted,false);assert.equal(rejected.state.relations.B.A,83);
 assert.throws(()=>proposeAlliance(rejected.state,{sender:'A',target:'B',turn:6,roll:0}));
 assert.equal(proposeAlliance(rejected.state,{sender:'A',target:'B',turn:7,roll:0}).accepted,true);
 assert.throws(()=>proposeAlliance({...old,wars:[['A','B']]},{sender:'A',target:'B',turn:1,roll:0}));
 assert.throws(()=>proposeAlliance({...old,kingdoms:{...old.kingdoms,A:{coinsMilli:0,diplomacy:4}}},{sender:'A',target:'B',turn:1,roll:0}));
});
