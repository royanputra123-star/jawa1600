// Revisi PDF halaman fisik 61: aktivasi tahunan, WB-01–04 dan WB-07.
// Ini bukan seluruh sistem ancaman, perang atau event Barat.
import {calendar, clampOpinion} from './rules.js';
export const WESTERN_POWERS=Object.freeze(['Inggris','Spanyol','Portugal','Belanda']);
export const WESTERN_INTRO=Object.freeze([
  Object.freeze({id:'WB-01',power:'Inggris',story:'Utusan Inggris membawa kabar pelayaran dan meminta audiensi di istana.'}),
  Object.freeze({id:'WB-02',power:'Spanyol',story:'Utusan Spanyol menawarkan perkenalan resmi kepada raja.'}),
  Object.freeze({id:'WB-03',power:'Portugal',story:'Awak Portugal mengirim surat tentang kesempatan dagang.'}),
  Object.freeze({id:'WB-04',power:'Belanda',story:'Surat dari Belanda menjanjikan keuntungan dari perdagangan Nusantara.'}),
]);
function checkState(state) {
  if (!state || !Number.isSafeInteger(state.coinsMilli) || state.coinsMilli<0 || !state.west || !Array.isArray(state.seenEvents) || new Set(state.seenEvents).size!==state.seenEvents.length || state.seenEvents.some(x=>typeof x!=='string'||!x)) throw new Error('state Barat tidak valid');
  for(const name of WESTERN_POWERS) {
    const w=state.west[name];
    if (!w || typeof w.active!=='boolean' || !Number.isFinite(w.influence) || w.influence<0 || w.influence>100 || !Number.isFinite(w.opinionToPlayer) || w.opinionToPlayer<0 || w.opinionToPlayer>100) throw new Error(`state ${name} tidak valid`);
  }
  if(state.lastWesternJanuary!==null && (!Number.isInteger(state.lastWesternJanuary) || state.lastWesternJanuary<781 || state.lastWesternJanuary>1212 || calendar(state.lastWesternJanuary).month!==1)) throw new Error('riwayat pembaruan Barat tidak valid');
}
// Opini dua arah dan kas Barat tidak ditetapkan di sini; pemanggil harus
// memasok nilai kanonis yang telah ditranskripsi ke dalam state sendiri.
export function updateWesternJanuary(state, turn) {
  checkState(state);const date=calendar(turn);
  if (state.lastWesternJanuary!==null && state.lastWesternJanuary>turn) throw new Error('riwayat Barat di masa depan');
  if (turn<781 || date.month!==1) return structuredClone(state);
  if (state.lastWesternJanuary!==null && state.lastWesternJanuary>=turn) throw new Error('pembaruan Januari sudah dilakukan atau di masa depan');
  if ((state.lastWesternJanuary===null && turn!==781) || (state.lastWesternJanuary!==null && turn-state.lastWesternJanuary!==12)) throw new Error('pembaruan Januari sebelumnya belum diproses');
  const next=structuredClone(state);
  for(const name of WESTERN_POWERS){next.west[name].active=true;next.west[name].influence=clampOpinion(next.west[name].influence+1);}
  next.lastWesternJanuary=turn;
  return next;
}
export function westernIntroCandidates(state,turn) {
  checkState(state);calendar(turn);
  if (turn!==781) return [];
  return WESTERN_INTRO.filter(e=>state.west[e.power].active && !state.seenEvents.includes(e.id)).map(e=>({id:e.id,chain:false,targets:[{id:e.power,options:state.coinsMilli>=10000?['A','B']:['B']}]}));
}
export function resolveWesternIntro(state,card,choice) {
  checkState(state);
  const event=WESTERN_INTRO.find(e=>e.id===card?.id);
  if(!event || card.turn!==781 || card.target!==event.power || !state.west[event.power].active || state.seenEvents.includes(event.id) || !Array.isArray(card.options) || !card.options.includes(choice) || !['A','B'].includes(choice)) throw new Error('event Barat tidak sah atau sudah diproses');
  if(choice==='A' && state.coinsMilli<10000) throw new Error('kas tidak cukup');
  const next=structuredClone(state),w=next.west[event.power];
  if(choice==='A'){next.coinsMilli-=10000;w.opinionToPlayer=clampOpinion(w.opinionToPlayer+5);w.influence=clampOpinion(w.influence+3);}
  else {w.opinionToPlayer=clampOpinion(w.opinionToPlayer-3);w.influence=clampOpinion(w.influence+1);}
  next.seenEvents.push(event.id);
  return next;
}

// WB-07 tidak membutuhkan kota/pelabuhan atau hubungan yang belum dibuktikan.
// Kandidat lain belum disuplai: jangan menyamakan ini dengan katalog yang lengkap.
export function westernAudienceCandidates(state,turn) {
  checkState(state);calendar(turn);
  if(turn<782 || state.seenEvents.includes('WB-07'))return [];
  const targets=WESTERN_POWERS.filter(name=>state.west[name].active).map(id=>({id,options:state.coinsMilli>=10000?['A','B']:['B']}));
  return targets.length?[{id:'WB-07',chain:false,targets}]:[];
}
export function resolveWesternAudience(state,card,choice) {
  checkState(state);
  if(!card || card.id!=='WB-07' || !Number.isInteger(card.turn) || card.turn<782 || card.turn>1212 || !WESTERN_POWERS.includes(card.target) || !state.west[card.target].active || state.seenEvents.includes(card.id) || !Array.isArray(card.options) || !card.options.includes(choice) || !['A','B'].includes(choice))throw Error('event audiensi Barat tidak sah atau sudah diproses');
  if(choice==='A' && state.coinsMilli<10000)throw Error('kas tidak cukup');
  const next=structuredClone(state),w=next.west[card.target];
  if(choice==='A'){next.coinsMilli-=10000;w.opinionToPlayer=clampOpinion(w.opinionToPlayer+6);w.influence=clampOpinion(w.influence+2);}
  else {w.opinionToPlayer=clampOpinion(w.opinionToPlayer-4);w.influence=clampOpinion(w.influence-1);}
  next.seenEvents.push(card.id);return next;
}
