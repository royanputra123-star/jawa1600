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
export function advancePhase(state, handlers) {
  check(state);
  if (state.status!=='active') throw new Error('kampanye sudah berakhir');
  if (state.pendingEvent!==null) throw new Error('event menunggu keputusan');
  if (!handlers || typeof handlers[state.phase]!=='function') throw new Error(`handler fase ${state.phase} belum tersedia`);
  const next=structuredClone(state);
  // Handler hanya menerima data salinan dan turn. Bila gagal, state asli tidak berubah.
  const result=handlers[state.phase](next.data, state.turn);
  if (state.phase===9) {
    next.pendingEvent=result;
  } else if (state.phase===10) {
    if (!['active','won','lost'].includes(result) || (result==='won' && state.turn!==1212) || (result==='active' && state.turn===1212)) throw new Error('hasil akhir turn tidak valid');
    next.lastCompletedTurn=state.turn;
    if (result==='active') { next.turn++; next.phase=1; }
    else next.status=result;
  } else next.phase++;
  check(next);
  return next;
}
export function resolveTurnEvent(state, choice, resolve) {
  check(state);
  if (state.phase!==9 || !state.pendingEvent || !state.pendingEvent.options.includes(choice) || typeof resolve!=='function') throw new Error('pilihan event tidak sah atau sudah diselesaikan');
  const next=structuredClone(state);
  resolve(next.data, next.pendingEvent, choice);
  next.pendingEvent=null; next.lastEventTurn=next.turn; next.phase=10;
  check(next);
  return next;
}
