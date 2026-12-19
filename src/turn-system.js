// Kerangka fase transaksional; semua handler harus diberikan oleh sistem game.
// Tidak mengisi sistem yang belum diimplementasikan dengan efek palsu.
export const PHASES = Object.freeze([
  'perintah', 'diplomasi', 'rencana-gerak', 'gerak-kontak-tempur',
  'produksi-kebutuhan-perdagangan', 'pendapatan-pajak', 'biaya-pemeliharaan',
  'opinion-diplomat-ancaman-pemberontakan', 'event', 'durasi-suksesi-laporan-akhir',
]);
export function newTurnState(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new TypeError('data game tidak valid');
  return {turn:1,phase:1,status:'active',lastCompletedTurn:0,lastEventTurn:0,pendingEvent:null,data:structuredClone(data)};
}
export function validateTurnState(s) {
  if (!s || typeof s !== 'object' || !Number.isInteger(s.turn) || s.turn<1 || s.turn>1212 || !Number.isInteger(s.phase) || s.phase<1 || s.phase>10 || !['active','won','lost'].includes(s.status) || !s.data || typeof s.data!=='object' || Array.isArray(s.data)) return false;
  if (!Number.isInteger(s.lastCompletedTurn) || !Number.isInteger(s.lastEventTurn) || s.lastCompletedTurn<0 || s.lastCompletedTurn>s.turn || s.lastEventTurn<0 || s.lastEventTurn>s.turn) return false;
  if (s.status==='active' && s.lastCompletedTurn!==s.turn-1) return false;
  if (s.status!=='active' && (s.phase!==10 || s.lastCompletedTurn!==s.turn || s.lastEventTurn!==s.turn)) return false;
  if (s.status==='won' && s.turn!==1212) return false;
  if (s.pendingEvent!==null && (s.phase!==9 || s.status!=='active' || !s.pendingEvent || s.pendingEvent.turn!==s.turn || typeof s.pendingEvent.id!=='string' || !s.pendingEvent.id || !Array.isArray(s.pendingEvent.options) || !s.pendingEvent.options.length || s.pendingEvent.options.some(o=>typeof o!=='string'||!o) || new Set(s.pendingEvent.options).size!==s.pendingEvent.options.length)) return false;
  if (s.phase<9 && s.lastEventTurn!==s.turn-1) return false;
  if (s.phase===9 && s.lastEventTurn!==s.turn-1) return false;
  if (s.phase===10 && s.lastEventTurn!==s.turn) return false;
  return true;
}
function check(s) { if (!validateTurnState(s)) throw new Error('state turn tidak valid'); }
function invokeSynchronous(handler,...args) {
  // Async functions would otherwise be invoked before we can reject them.
  if (handler.constructor?.name==='AsyncFunction') throw new Error('handler asinkron tidak didukung');
  const result=handler(...args);
  if (result !== null && (typeof result === 'object' || typeof result === 'function') && typeof result.then === 'function') {
    // A plain function can return a rejected promise; observe it before failing.
    Promise.resolve(result).catch(()=>{});
    throw new Error('handler asinkron tidak didukung');
  }
  return result;
}
export function advancePhase(state, handlers) {
  check(state);
  if (state.status!=='active') throw new Error('kampanye sudah berakhir');
  if (state.pendingEvent!==null) throw new Error('event menunggu keputusan');
  if (!handlers || typeof handlers[state.phase]!=='function') throw new Error(`handler fase ${state.phase} belum tersedia`);
  const next=structuredClone(state);
  // Handler hanya menerima data salinan dan turn. Bila gagal, state asli tidak berubah.
  const result=invokeSynchronous(handlers[state.phase],next.data,state.turn);
  if (state.phase===9) {
    // Null/undefined would leave phase 9 apparently undrawn and permit replay.
    if (!result || typeof result!=='object' || Array.isArray(result)) throw new Error('fase event harus menghasilkan satu kartu');
    next.pendingEvent=structuredClone(result);
  } else if (state.phase===10) {
    if (!['active','won','lost'].includes(result) || (result==='won' && state.turn!==1212) || (result==='active' && state.turn===1212)) throw new Error('hasil akhir turn tidak valid');
    next.lastCompletedTurn=state.turn;
    if (result==='active') { next.turn++; next.phase=1; }
    else next.status=result;
  } else next.phase++;
  check(next);
  // Do not expose references captured by handler closures.
  return structuredClone(next);
}
export function resolveTurnEvent(state, choice, resolve) {
  check(state);
  if (state.phase!==9 || !state.pendingEvent || !state.pendingEvent.options.includes(choice) || typeof resolve!=='function') throw new Error('pilihan event tidak sah atau sudah diselesaikan');
  const next=structuredClone(state);
  invokeSynchronous(resolve,next.data,next.pendingEvent,choice);
  next.pendingEvent=null; next.lastEventTurn=next.turn; next.phase=10;
  check(next);
  // Do not expose references captured by handler closures.
  return structuredClone(next);
}

// Transactional orchestration. These functions do not create missing rules:
// the integration must supply *all* ten handlers before a month can begin.
// Callers persist the returned pending event before presenting choices. If a
// phase throws, no partial state is returned or applied to the original input.
function requireHandlers(handlers) {
  if (!handlers || PHASES.some((_,i)=>typeof handlers[i+1]!=='function')) throw new Error('seluruh sepuluh handler fase harus tersedia');
}
export function runTurnToEvent(state,handlers) {
  check(state);requireHandlers(handlers);
  if(state.status!=='active' || state.pendingEvent!==null || state.phase>9) throw new Error('turn tidak siap menuju event');
  let next=state;
  while(next.pendingEvent===null) next=advancePhase(next,handlers);
  return next;
}
export function finishTurnAfterEvent(state,choice,resolve,handlers) {
  check(state);requireHandlers(handlers);
  if(state.status!=='active'||state.phase!==9||state.pendingEvent===null) throw new Error('tidak ada event menunggu');
  const resolved=resolveTurnEvent(state,choice,resolve);
  return advancePhase(resolved,handlers);
}
