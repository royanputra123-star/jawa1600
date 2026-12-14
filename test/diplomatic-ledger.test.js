import test from 'node:test';
import assert from 'node:assert/strict';
import {initialLedger,readLedger,recordGift,saveLedger,loadLedger,LEDGER_KEY} from '../src/diplomatic-ledger.js';
const memory=()=>{const m=new Map();return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),m};};
test('catatan parsial memakai kas dan opinion profil; hadiah atomik dan cooldown',()=>{
 const start=initialLedger();let l=recordGift(start,'Kadiri',40000),s=readLedger(l);
 assert.equal(s.kingdoms.Singasari.coinsMilli,380000);assert.equal(s.kingdoms.Kadiri.coinsMilli,380000);assert.equal(s.relations.Kadiri.Singasari,60);
 l=recordGift(l,'Kadiri',40000);assert.equal(readLedger(l).relations.Kadiri.Singasari,60);
 assert.throws(()=>recordGift(l,'Mataram',999999));assert.equal(readLedger(l).kingdoms.Singasari.coinsMilli,340000);
 assert.throws(()=>recordGift(start,'rekaan',1));assert.equal(start.gifts.length,0);
});
test('catatan menyimpan tanggal dan transaksi, menolak kerusakan tanpa mengubah data',()=>{
 const db=memory(),l=recordGift(initialLedger(),'Jenggala',1000);saveLedger(db,l);assert.deepEqual(loadLedger(db),l);
 const raw=db.m.get(LEDGER_KEY);assert.throws(()=>saveLedger(db,{...l,date:{year:1500,month:2}}));assert.equal(db.m.get(LEDGER_KEY),raw);
 for(const invalid of [{...l,turn:2},{...l,date:{year:1600,month:1}},{...l,gifts:[{target:'Kadiri',amountMilli:999999}]},{...l,coins:100},{...l,gifts:[{target:'Kadiri',amountMilli:-1}]}]){
 db.m.set(LEDGER_KEY,JSON.stringify(invalid));assert.throws(()=>loadLedger(db));
 }
 db.m.set(LEDGER_KEY,'{');assert.throws(()=>loadLedger(db));
});
