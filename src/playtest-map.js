// Pemetaan permainan bersifat sementara, terpisah dari JSON geometri unggahan.
// Ini hanya identitas awal untuk tampilan: bukan bukti batas politik/gerakan.
import {validateMap} from './map-system.js';
import {CITIES} from './cities.js';
import {VILLAGES} from './villages.js';

export function buildPlaytestMap(map, mapping, cities=CITIES, villages=VILLAGES){
 const errors=validateMap(map);if(errors.length)throw Error(errors.join('; '));
 if(!mapping||mapping.version!==1||mapping.status!=='sementara-playtest'||!Array.isArray(mapping.mapping)||!Array.isArray(mapping.seaRoutes))throw Error('format pemetaan playtest tidak valid');
 if(!Array.isArray(cities)||!Array.isArray(villages))throw Error('data kota/desa tidak valid');
 const canonical={kota:new Map(),desa:new Map()};
 for(const [type,records] of [['kota',cities],['desa',villages]])for(const item of records){
  if(!item||!Number.isSafeInteger(item.id)||item.id<1||typeof item.name!=='string'||!item.name||canonical[type].has(item.id))throw Error('data skenario tidak valid atau duplikat');
  canonical[type].set(item.id,item);
 }
 if(mapping.mapping.length!==map.regions.length)throw Error('jumlah pemetaan tidak sesuai');
 const geometry=new Map(map.regions.map(r=>[r.id,r])),byRegion=new Map(),used=new Set();
 for(const entry of mapping.mapping){
  const geo=geometry.get(entry?.regionId),record=canonical[entry?.type]?.get(entry?.canonicalId),key=`${entry?.type}:${entry?.canonicalId}`;
  if(!geo||geo.type!==entry.type||!record||byRegion.has(entry.regionId)||used.has(key))throw Error('pemetaan wilayah tidak valid atau duplikat');
  byRegion.set(entry.regionId,{geo,record,type:entry.type});used.add(key);
 }
 if(used.size!==cities.length+villages.length)throw Error('skenario belum terpetakan seluruhnya');
 const regionByCityId=new Map([...byRegion.values()].filter(x=>x.type==='kota').map(x=>[x.record.id,x.geo.id]));
 const out=map.regions.map(geo=>{
  const mapped=byRegion.get(geo.id),item=mapped.record;
  const parent=mapped.type==='desa'?canonical.kota.get(item.parentCityId):null;
  if(mapped.type==='desa'&&!parent)throw Error('kota induk tidak ditemukan');
  const owner=parent??item;
  if(typeof owner.kingdom!=='string'||!owner.kingdom)throw Error('kerajaan kota tidak valid');
  return {id:geo.id,type:geo.type,canonicalId:item.id,name:item.name,island:geo.island,coastal:geo.coastal,center:[...geo.center],
   kingdom:owner.kingdom,capital:mapped.type==='kota'&&item.capital===true,
   parentCityId:parent?.id??null,parentCityName:parent?.name??null,parentRegionId:parent?regionByCityId.get(parent.id):null,
   status:mapped.type==='kota'?item.status:null,npd:mapped.type==='kota'?item.npd:null,
   opinion:mapped.type==='kota'?(item.opinion??null):null,tax:mapped.type==='desa'?item.baseTax:null,
   neighborsLand:[...geo.neighbors],neighborsSea:[],mappingStatus:'sementara-playtest'};
 });
 const byId=new Map(out.map(r=>[r.id,r])),routes=new Set();
 for(const route of mapping.seaRoutes){
  if(!Array.isArray(route)||route.length!==2||typeof route[0]!=='string'||typeof route[1]!=='string')throw Error('rute laut tidak valid');
  const [a,b]=route.map(id=>byId.get(id)),key=[...route].sort().join('|');
  if(!a||!b||a.id===b.id||!a.coastal||!b.coastal||routes.has(key))throw Error('rute laut tidak valid atau duplikat');
  routes.add(key);a.neighborsSea.push(b.id);b.neighborsSea.push(a.id);
 }
 return out;
}
