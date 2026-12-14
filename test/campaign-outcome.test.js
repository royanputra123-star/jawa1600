import test from 'node:test';
import assert from 'node:assert/strict';
import {campaignOutcome} from '../src/campaign-outcome.js';
test('akhir kampanye: hanya setelah fase 10, kondisi kalah mengalahkan kemenangan',()=>{
 const input={turn:1212,phase10Complete:true,noLegalCityTurns:0,successionResult:'not-due'};
 assert.equal(campaignOutcome(input),'won');
 assert.equal(campaignOutcome({...input,turn:1211}),'active');
 assert.equal(campaignOutcome({...input,noLegalCityTurns:5}),'lost');
 assert.equal(campaignOutcome({...input,successionResult:'failed'}),'lost');
 assert.throws(()=>campaignOutcome({...input,phase10Complete:false}));
 assert.throws(()=>campaignOutcome({...input,successionResult:'unresolved'}));
 assert.throws(()=>campaignOutcome({...input,turn:4,noLegalCityTurns:5}));
});
