import test from 'node:test';
import assert from 'node:assert/strict';
import {EVENT_CATALOG} from '../src/event-catalog.js';

test('katalog referensi mencakup 62 domestik/ekonomi, 50 aristokrat, 35 Barat dan 8 harga',()=>{
 assert.equal(EVENT_CATALOG.length,155);assert.equal(new Set(EVENT_CATALOG.map(x=>x.id)).size,155);
 for(const [prefix,total,width] of [['DOM-',62,2],['AR-',50,3],['WB-',35,2],['HARGA-',8,2]])for(let i=1;i<=total;i++)assert.ok(EVENT_CATALOG.some(e=>e.id===prefix+String(i).padStart(width,'0')));
 assert.deepEqual(Object.fromEntries(['domestik','ekonomi','aristokrat','barat','harga'].map(c=>[c,EVENT_CATALOG.filter(e=>e.category===c).length])),{domestik:50,ekonomi:12,aristokrat:50,barat:35,harga:8});
 for(const entry of EVENT_CATALOG){assert.ok(entry.sourceText && entry.title);assert.ok(entry.pages.every(n=>Number.isInteger(n)&&n>=1&&n<=141));assert.ok(Object.isFrozen(entry));}
 assert.match(EVENT_CATALOG.find(x=>x.id==='DOM-01').sourceText,/Opsi A.*tabib/s);
 assert.match(EVENT_CATALOG.find(x=>x.id==='DOM-57').sourceText,/utang/i);
 assert.match(EVENT_CATALOG.find(x=>x.id==='AR-050').sourceText,/Dewan|dewan/);
 assert.match(EVENT_CATALOG.find(x=>x.id==='WB-35').sourceText,/ultimatum/);
 assert.match(EVENT_CATALOG.find(x=>x.id==='HARGA-01').sourceText,/belum|masih perlu/i);
});
