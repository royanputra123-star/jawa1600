import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {validateMap,landAdjacency,moveOneStep} from '../src/map-system.js';
import {saveSlot,loadSlot} from '../src/save-system.js';
const map = JSON.parse(readFileSync(new URL('../assets/map/wilayah_47.json',import.meta.url)));

test('47 wilayah baru, ID SVG, tetangga simetris, dan pulau terpisah',()=>{
 assert.deepEqual(validateMap(map), []);
 assert.equal(map.regions.length,47);
 assert.equal(map.regions.filter(r=>r.type==='kota').length,25);
 assert.equal(map.regions.filter(r=>r.type==='desa').length,22);
 const svg=readFileSync(new URL('../assets/map/peta_47_wilayah.svg',import.meta.url),'utf8');
 const ids=[...svg.matchAll(/\bid="(region-\d+)"/g)].map(x=>x[1]);
 assert.equal(ids.length,47); assert.deepEqual(new Set(ids),new Set(map.regions.map(x=>x.id)));
 assert.equal(map.regions.filter(r=>r.capital).length,1); // ini bukan pemetaan tujuh ibu kota kanonis
 const broken=structuredClone(map); broken.regions[0].neighbors.push('region-47');
 assert.ok(validateMap(broken).some(x=>x.includes('edge')));
});
test('satu edge per turn dan satu barisan per kerajaan; izin diperiksa ulang',()=>{
 const adjacency=landAdjacency(map);
 const army={kingdomId:'kerajaan',location:'region-01',route:['region-02','region-03']};
 const first=moveOneStep({army,turn:1,adjacency,canEnter:()=>true,kingdomLastMovedTurn:null});
 assert.equal(first.moved,true); assert.equal(first.army.location,'region-02'); assert.deepEqual(first.army.route,['region-03']);
 assert.equal(army.location,'region-01');
 assert.equal(moveOneStep({army:first.army,turn:1,adjacency,canEnter:()=>true,kingdomLastMovedTurn:1}).moved,false);
 const denied=moveOneStep({army:first.army,turn:2,adjacency,canEnter:()=>false,kingdomLastMovedTurn:1});
 assert.equal(denied.moved,false); assert.deepEqual(denied.army.route,['region-03']);
 assert.equal(moveOneStep({army:{...army,route:['region-03']},turn:1,adjacency,canEnter:()=>true,kingdomLastMovedTurn:null}).moved,false);
 assert.equal(moveOneStep({army:{...army,route:['region-42']},turn:1,adjacency,canEnter:()=>true,kingdomLastMovedTurn:null}).moved,false);
 assert.throws(()=>moveOneStep({army,turn:1,adjacency,canEnter:()=>true}));
});
test('slot save, autosave, isolasi, validasi dan versi rusak',()=>{
 const store=new Map();const storage={getItem:k=>store.get(k)??null,setItem:(k,v)=>store.set(k,v)};
 const valid=s=>Number.isInteger(s.coins) && s.coins>=0;
 const save={version:1,turn:1,seed:123,rngState:321,state:{coins:50}};
 saveSlot(storage,'slot-1',save,valid); save.state.coins=60;
 saveSlot(storage,'autosave',save,valid);
 assert.equal(loadSlot(storage,'slot-1',valid).state.coins,50);
 assert.equal(loadSlot(storage,'autosave',valid).state.coins,60);
 assert.equal(loadSlot(storage,'slot-2',valid),null);
 assert.throws(()=>saveSlot(storage,'slot-1',{...save,state:{coins:-1}},valid));
 assert.equal(loadSlot(storage,'slot-1',valid).state.coins,50);
 assert.throws(()=>saveSlot(storage,'slot-1',{...save,version:2},valid));
 assert.throws(()=>saveSlot(storage,'../slot-1',save,valid));
 store.set('jawa1600.save.slot-1','{'); assert.throws(()=>loadSlot(storage,'slot-1',valid));
});
