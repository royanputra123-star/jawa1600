// Penyimpanan wadah state. Pemanggil wajib memasok validator skenario lengkap;
// format ini tidak mengklaim bahwa skenario/game engine sudah tersedia.
export const SAVE_VERSION = 1;
const prefix = 'jawa1600.save.';
function key(slot) {
  if (typeof slot !== 'string' || !/^(autosave|slot-[1-9][0-9]{0,2})$/.test(slot)) throw new RangeError('slot tidak valid');
  return prefix + slot;
}
function validateEnvelope(envelope, validateState) {
  if (!envelope || typeof envelope !== 'object' || Array.isArray(envelope) || envelope.version !== SAVE_VERSION || !Number.isSafeInteger(envelope.seed) || envelope.seed < 0 || envelope.seed > 0xffffffff || !Number.isSafeInteger(envelope.rngState) || envelope.rngState < 1 || envelope.rngState > 0xffffffff || !Number.isInteger(envelope.turn) || envelope.turn < 1 || envelope.turn > 1212 || !envelope.state || typeof envelope.state !== 'object' || Array.isArray(envelope.state)) throw new Error('format save tidak valid atau versi tidak didukung');
  if (typeof validateState !== 'function' || validateState(envelope.state, envelope) !== true) throw new Error('validasi state gagal');
}
export function saveSlot(storage, slot, envelope, validateState) {
  const storageKey = key(slot);
  // Validasi setelah serialisasi juga, agar data NaN, undefined, dan objek khusus
  // tidak diam-diam menghasilkan dokumen yang berbeda dan tidak valid.
  validateEnvelope(envelope, validateState);
  let json;
  try { json = JSON.stringify(envelope); } catch { throw new Error('save tidak dapat diserialisasi'); }
  const copy = JSON.parse(json);
  validateEnvelope(copy, validateState);
  storage.setItem(storageKey, json);
}
export function loadSlot(storage, slot, validateState) {
  const raw = storage.getItem(key(slot));
  if (raw === null) return null;
  let envelope;
  try { envelope = JSON.parse(raw); } catch { throw new Error('save rusak: JSON tidak valid'); }
  validateEnvelope(envelope, validateState);
  return envelope;
}
