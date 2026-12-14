import test from 'node:test';
import assert from 'node:assert/strict';
import {priceFromMilli,updateMarketPrice,formatMarketPrice,settleBuildingUpkeep} from '../src/economy-system.js';

test('harga bergerak 30 persen menuju target dan disimpan tepat tanpa pembulatan per turn',()=>{
 const options={base:priceFromMilli(1000),min:priceFromMilli(100),max:priceFromMilli(2000)};
 const previous=priceFromMilli(500),unchanged=structuredClone(previous);
 const first=updateMarketPrice({previous,...options,modifierBasisPoints:2000});
 assert.deepEqual(first,{numerator:'710',denominator:'1'});assert.deepEqual(previous,unchanged);
 const second=updateMarketPrice({previous:first,...options});assert.deepEqual(second,{numerator:'797',denominator:'1'});
 let small=priceFromMilli(1);const smallOpts={base:priceFromMilli(2),min:priceFromMilli(0),max:priceFromMilli(10)};
 small=updateMarketPrice({previous:small,...smallOpts});assert.deepEqual(small,{numerator:'13',denominator:'10'});
 small=updateMarketPrice({previous:JSON.parse(JSON.stringify(small)),...smallOpts});assert.deepEqual(small,{numerator:'151',denominator:'100'});
 assert.deepEqual(updateMarketPrice({previous:priceFromMilli(2),base:priceFromMilli(3),min:{numerator:'3',denominator:'2'},max:priceFromMilli(8),modifierBasisPoints:-10000}),{numerator:'3',denominator:'2'});
 assert.equal(formatMarketPrice(small),'0.002');assert.equal(formatMarketPrice({numerator:'1',denominator:'2'}),'0.001');
});
test('harga dibatasi dan masukan tidak valid ditolak',()=>{
 const base={previous:priceFromMilli(1000),base:priceFromMilli(1000),min:priceFromMilli(500),max:priceFromMilli(1200)};
 assert.deepEqual(updateMarketPrice({...base,modifierBasisPoints:20000}),priceFromMilli(1200));
 assert.deepEqual(updateMarketPrice({...base,modifierBasisPoints:-30000}),priceFromMilli(500));
 assert.throws(()=>updateMarketPrice({...base,previous:{numerator:'1',denominator:'0'}}));
 assert.throws(()=>updateMarketPrice({...base,min:priceFromMilli(1201)}));
 assert.throws(()=>updateMarketPrice({...base,modifierBasisPoints:NaN}));
});
test('operasional menghentikan bangunan prioritas rendah tanpa membuat uang atau utang',()=>{
 const input={treasuryMilli:5000,buildings:[{id:'tinggi',priority:9,costMilli:4000},{id:'rendah',priority:1,costMilli:2000},{id:'sedang',priority:5,costMilli:1000}]};
 const before=structuredClone(input);assert.deepEqual(settleBuildingUpkeep(input),{treasuryMilli:0,paidMilli:5000,buildings:[{id:'tinggi',active:true,paidMilli:4000},{id:'rendah',active:false,paidMilli:0},{id:'sedang',active:true,paidMilli:1000}]});assert.deepEqual(input,before);
 const cannot=settleBuildingUpkeep({treasuryMilli:1000,buildings:[{id:'utama',priority:2,costMilli:2000},{id:'lain',priority:1,costMilli:500}]});
 assert.equal(cannot.treasuryMilli,1000);assert.equal(cannot.paidMilli,0);assert.ok(cannot.buildings.every(b=>!b.active));
 assert.throws(()=>settleBuildingUpkeep({treasuryMilli:-1,buildings:[]}));
 assert.throws(()=>settleBuildingUpkeep({treasuryMilli:10,buildings:[{id:'x',priority:1,costMilli:1},{id:'x',priority:2,costMilli:1}]}));
});
test('biaya sama dipilih deterministik dan penjumlahan tidak overflow',()=>{
 const buildings=[{id:'b',priority:1,costMilli:5},{id:'a',priority:1,costMilli:5}];
 const result=settleBuildingUpkeep({treasuryMilli:5,buildings});assert.deepEqual(result.buildings.map(b=>[b.id,b.active]),[['b',true],['a',false]]);
 const huge=settleBuildingUpkeep({treasuryMilli:Number.MAX_SAFE_INTEGER,buildings:[{id:'a',priority:1,costMilli:Number.MAX_SAFE_INTEGER},{id:'b',priority:2,costMilli:Number.MAX_SAFE_INTEGER}]});
 assert.equal(huge.paidMilli,Number.MAX_SAFE_INTEGER);assert.equal(huge.treasuryMilli,0);
});

test('bengkel memproses stok satu kali per turn, membatasi bahan dan menyimpan hasil',async()=>{
 const {processWorkshopProduction}=await import('../src/industry-system.js');
 const stock={iron:100,coal:5,senjata:[1,2,3],zirah:[4,5,6]};
 const workshop={category:'zirah',itemTier:2,workshopTier:1,active:true,lastProcessedTurn:null};
 const input={turn:1,workshop,stock},before=structuredClone(input),result=processWorkshopProduction(input);
 assert.equal(result.amount,5);assert.deepEqual(result.stock,{iron:90,coal:0,senjata:[1,2,3],zirah:[4,10,6]});assert.deepEqual(input,before);
 assert.throws(()=>processWorkshopProduction({turn:1,workshop:result.workshop,stock:result.stock}));
 const inactive=processWorkshopProduction({turn:2,workshop:{...result.workshop,active:false},stock:result.stock});
 assert.equal(inactive.amount,0);assert.deepEqual(inactive.stock,result.stock);
 assert.throws(()=>processWorkshopProduction({turn:2,workshop:inactive.workshop,stock:inactive.stock}));
 const overflow={iron:100,coal:100,senjata:[0,Number.MAX_SAFE_INTEGER,0],zirah:[0,0,0]};
 assert.throws(()=>processWorkshopProduction({turn:1,workshop:{...workshop,category:'senjata'},stock:overflow}));
 assert.equal(overflow.iron,100);
});

test('harga rasional dapat diserialisasi selama 1.212 pembaruan murni (bukan simulasi game)',()=>{
 const options={base:priceFromMilli(2),min:priceFromMilli(0),max:priceFromMilli(10)};
 let price=priceFromMilli(1);
 for(let turn=0;turn<1212;turn++)price=JSON.parse(JSON.stringify(updateMarketPrice({previous:price,...options})));
 assert.equal(formatMarketPrice(price),'0.002');assert.ok(price.denominator.length>100);
});
