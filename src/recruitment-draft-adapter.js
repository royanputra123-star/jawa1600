// Adapter snapshot untuk menguji pemrosesan antrean draft Januari v9.
// Ini BUKAN migrasi save kampanye, dan tidak menyimpan/menimpa draft.
import {validateCampaignDraft,recruitmentCostMilli} from './campaign-state.js';
import {readRecruitmentState} from './recruitment-system.js';

// Pengguna integrasi wajib memasok garnisun dan kendali yang diketahui untuk
// semua kota pemain. Jangan mengarang lokasi 8.000 prajurit awal.
export function snapshotRecruitmentDraft(draft,conditions){
 if(!validateCampaignDraft(draft)||draft.turn!==1||!Array.isArray(conditions))throw Error('draft atau kondisi tidak valid');
 const playerCities=draft.cities.filter(c=>c.kingdom==='Singasari');
 const byId=new Map();
 for(const c of conditions){if(!c||!Number.isSafeInteger(c.id)||byId.has(c.id)||!Number.isSafeInteger(c.garrison)||c.garrison<0||!['controlled','occupied','lost'].includes(c.control))throw Error('kondisi kota tidak valid');byId.set(c.id,c);}
 if(byId.size!==playerCities.length || playerCities.some(c=>!byId.has(c.id)))throw Error('kondisi seluruh kota pemain diperlukan');
 const cities=playerCities.map(city=>({id:city.id,control:byId.get(city.id).control,garrison:byId.get(city.id).garrison,currentCostMilli:recruitmentCostMilli(city),queue:structuredClone(draft.military.recruitment[city.id]??[])}));
 return readRecruitmentState({coinsMilli:draft.diplomacy.kingdoms.Singasari.coinsMilli,cities,lastArrivalTurn:1,lastStartTurn:1});
}
