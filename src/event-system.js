// Primitif undian: kandidat harus sudah difilter oleh sistem aturan/event lengkap.
// Tidak ada katalog fiktif. Sumber revisi PDF h. 37: bobot 1 atau 5 dan satu kartu/turn.
function randomBelow(state, limit) {
  if (!Number.isInteger(state) || state <= 0 || state > 0xffffffff || !Number.isInteger(limit) || limit <= 0 || limit > 0xffffffff) throw new RangeError('RNG tidak valid');
  // xorshift32: algoritme teknis deterministik, bukan angka keseimbangan game.
  // Penolakan mencegah bias modulo. State disimpan di save oleh pemanggil.
  const range = 0xffffffff;
  const ceiling = Math.floor(range / limit) * limit;
  let value;
  do {
    state ^= state << 13; state ^= state >>> 17; state ^= state << 5; state >>>= 0;
    value = state - 1;
  } while (value >= ceiling);
  return {value:value % limit, state};
}
export function drawEvent({turn, rngState, candidates, alreadyDrawnTurn = null, fallbackTargets = [], coinsMilli}) {
  if (!Number.isInteger(turn) || turn < 1 || turn > 1212 || !Array.isArray(candidates) || !Array.isArray(fallbackTargets)) throw new TypeError('data undian tidak valid');
  if (!Number.isInteger(rngState) || rngState <= 0 || rngState > 0xffffffff) throw new RangeError('RNG tidak valid');
  if (alreadyDrawnTurn === turn) throw new Error('kartu turn ini sudah diundi');
  if (alreadyDrawnTurn !== null && (!Number.isInteger(alreadyDrawnTurn) || alreadyDrawnTurn < 1 || alreadyDrawnTurn > turn)) throw new RangeError('riwayat undian tidak valid');
  if (new Set(fallbackTargets).size !== fallbackTargets.length || fallbackTargets.some(x=>typeof x !== 'string' || !x)) throw new TypeError('target cadangan tidak valid');
  const ids = new Set();
  const pool=[];
  for (const event of candidates) {
    if (!event || typeof event.id !== 'string' || !event.id || ids.has(event.id) || typeof event.chain !== 'boolean' || !Array.isArray(event.targets)) throw new TypeError('kandidat event tidak valid atau ID duplikat');
    ids.add(event.id);
    if (turn < 781 && event.id.startsWith('WB-')) continue;
    if (turn === 781 && !['WB-01','WB-02','WB-03','WB-04'].includes(event.id)) continue;
    if (turn > 781 && ['WB-01','WB-02','WB-03','WB-04'].includes(event.id)) continue;
    const targets=event.targets.filter(t=>t && typeof t.id==='string' && t.id && Array.isArray(t.options) && t.options.length > 0 && t.options.every(o=>typeof o==='string' && o));
    if (new Set(targets.map(t=>t.id)).size !== targets.length) throw new TypeError('target event duplikat');
    if (targets.length) pool.push({...event,targets,weight:event.chain?5:1});
  }
  if (!pool.length) {
    if (!Number.isSafeInteger(coinsMilli) || coinsMilli < 0) throw new RangeError('kas cadangan tidak valid');
    // Targets harus disediakan sesuai prioritas: kota legal; jika kosong, kota
    // terakhir yang masih dikendalikan de facto. Tanpa target gunakan legitimasi.
    let target=null;
    if (fallbackTargets.length) { const roll=randomBelow(rngState,fallbackTargets.length); rngState=roll.state; target=fallbackTargets[roll.value]; }
    return {turn,id:'FALLBACK-SUPPLIES',target,options:target !== null && coinsMilli >= 1000 ? ['A','B'] : ['B'],rngState, fallback:true};
  }
  const total=pool.reduce((s,e)=>s+e.weight,0);
  const roll=randomBelow(rngState,total); rngState=roll.state;
  let index=roll.value, selected;
  for (const event of pool) { if (index < event.weight) {selected=event;break;} index-=event.weight; }
  const targetRoll=randomBelow(rngState,selected.targets.length); rngState=targetRoll.state;
  const target=selected.targets[targetRoll.value];
  return {turn,id:selected.id,target:target.id,options:[...target.options],rngState,fallback:false};
}

// Opsi fallback disesuaikan dengan kas pada saat pilihan dikonfirmasi.
// State minimal: coinsMilli, legitimacy, cityOpinion{id: value}, pendingEvent.
export function resolveFallback(state, choice) {
  const card=state?.pendingEvent;
  if (!card || card.id !== 'FALLBACK-SUPPLIES' || !card.fallback || !['A','B'].includes(choice) || !Array.isArray(card.options) || !card.options.includes(choice) || !Number.isSafeInteger(state.coinsMilli) || state.coinsMilli < 0 || !Number.isFinite(state.legitimacy) || state.legitimacy < 0 || !state.cityOpinion || typeof state.cityOpinion !== 'object') throw new Error('event cadangan tidak valid atau sudah diselesaikan');
  if (card.target !== null && (!Object.hasOwn(state.cityOpinion, card.target) || !Number.isFinite(state.cityOpinion[card.target]) || state.cityOpinion[card.target] < 0 || state.cityOpinion[card.target] > 100)) throw new Error('target event tidak valid');
  if (choice === 'A' && state.coinsMilli < 1000) throw new Error('kas tidak cukup');
  // Tanpa kota, hanya opsi B yang berdampak pada legitimasi; A perlu kota target.
  if (choice === 'A' && card.target === null) throw new Error('tidak ada kota target');
  const next={...state,cityOpinion:{...state.cityOpinion},pendingEvent:null,lastResolvedEvent:{turn:card.turn,id:card.id,choice,target:card.target}};
  if (choice === 'A') { next.coinsMilli -= 1000; next.cityOpinion[card.target]=Math.min(100,next.cityOpinion[card.target]+1); }
  else if (card.target !== null) next.cityOpinion[card.target]=Math.max(0,next.cityOpinion[card.target]-1);
  else next.legitimacy=Math.max(0,next.legitimacy-1);
  return next;
}
