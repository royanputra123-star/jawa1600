import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {buildPlaytestMap} from '../src/playtest-map.js';
import {CITIES} from '../src/cities.js';
import {VILLAGES} from '../src/villages.js';
import {newCampaignDraft,campaignRoyalConversion,validateCampaignDraft} from '../src/campaign-state.js';
const json=path=>JSON.parse(readFileSync(new URL(path,import.meta.url),'utf8'));
const map=json('../assets/map/wilayah_47.json'),mapping=json('../assets/map/pemetaan-playtest.json');

test('47 identitas playtest dan rute laut berasal dari sumber terpisah, tidak mengubah geometri',()=>{
 const original=structuredClone(map),regions=buildPlaytestMap(map,mapping);
 assert.deepEqual(map,original);assert.equal(regions.length,47);
 assert.equal(regions.filter(r=>r.type==='kota').length,25);assert.equal(regions.filter(r=>r.type==='desa').length,22);
 assert.equal(new Set(regions.map(r=>r.name)).size,47);
 assert.equal(regions.filter(r=>r.capital).length,7);
 for(const r of regions){
  assert.equal(r.mappingStatus,'sementara-playtest');
  if(r.type==='desa'){
   const village=VILLAGES.find(v=>v.id===r.canonicalId),parent=regions.find(c=>c.id===r.parentRegionId);
   assert.equal(parent.canonicalId,village.parentCityId);assert.equal(r.kingdom,parent.kingdom);
  }else assert.equal(r.kingdom,CITIES.find(c=>c.id===r.canonicalId).kingdom);
 }
 assert.equal(regions.filter(r=>r.type==='desa'&&!r.neighborsLand.includes(r.parentRegionId)).length,7);
 for(const [name,island] of [['Bangkalan','madura'],['Denpasar','bali'],['Mengwi','bali']])assert.equal(regions.find(r=>r.name===name).island,island);
 for(const [a,b] of [['Surabaya','Bangkalan'],['Banyuwangi','Denpasar']]){
  const first=regions.find(r=>r.name===a),second=regions.find(r=>r.name===b);
  assert.ok(first.neighborsSea.includes(second.id));assert.ok(second.neighborsSea.includes(first.id));
  assert.ok(!first.neighborsLand.includes(second.id));
 }
});

test('draft valid memberi status dan opinion kota aktual tanpa mengubah data simpanan',()=>{
 const state=campaignRoyalConversion(newCampaignDraft(),6),before=structuredClone(state);
 const regions=buildPlaytestMap(map,mapping,state.cities,state.villages);
 const batu=regions.find(r=>r.name==='Batu');assert.equal(batu.status,'kerajaan');assert.equal(batu.opinion,24);
 assert.deepEqual(state,before);assert.ok(validateCampaignDraft(state));
});

test('pemetaan yang hilang, duplikat, salah tipe atau rute invalid ditolak',()=>{
 for(const edit of [
  d=>d.mapping.pop(),
  d=>d.mapping[1].canonicalId=d.mapping[2].canonicalId,
  d=>d.mapping[0].type='desa',
  d=>d.mapping[0].regionId='region-99',
  d=>d.seaRoutes.push(['region-42','region-41']),
  d=>d.seaRoutes.push(['region-27','region-42']),
  d=>d.seaRoutes.push(['region-41','region-99']),
 ]){const bad=structuredClone(mapping);edit(bad);assert.throws(()=>buildPlaytestMap(map,bad));}
});


test('rute laut pesisir dapat menghubungkan kota di pulau yang sama',()=>{
 const changed=structuredClone(mapping);changed.seaRoutes.push(['region-01','region-12']);
 const regions=buildPlaytestMap(map,changed),tegal=regions.find(r=>r.id==='region-01');
 assert.equal(tegal.name,'Tegal');assert.ok(tegal.neighborsSea.includes('region-12'));
});
