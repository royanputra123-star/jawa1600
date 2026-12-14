// Fungsi murni yang dapat diverifikasi terpisah; ini belum merupakan game engine lengkap.
// Acuan PDF revisi halaman fisik 13, 25–26, 121, 126 dan 141.
export const LAST_TURN = 1212;
export const WESTERN_START_TURN = 781;
const finite = (x, name) => {
  if (!Number.isFinite(x)) throw new TypeError(`${name} harus bilangan hingga`);
  return x;
};
const turnValue = turn => {
  if (!Number.isInteger(turn) || turn < 1 || turn > LAST_TURN) throw new RangeError('turn di luar kampanye');
  return turn;
};
export function calendar(turn) {
  turnValue(turn);
  return {year: 1500 + Math.floor((turn - 1) / 12), month: (turn - 1) % 12 + 1};
}
export function turnFor(year, month) {
  if (!Number.isInteger(year) || !Number.isInteger(month) || month < 1 || month > 12) throw new RangeError('tanggal tidak valid');
  return turnValue((year - 1500) * 12 + month);
}
export function clampOpinion(value) { return Math.max(0, Math.min(100, finite(value, 'opinion'))); }
function opinion(value) {
  finite(value, 'opinion');
  if (value < 0 || value > 100) throw new RangeError('opinion di luar 0–100');
  return value;
}
// PDF h.135 §22.2.5: modifier aditif dan perubahan Opinion per turn.
const TAX_POLICIES=Object.freeze({
 rendah:Object.freeze({taxModifierBp:-1000,opinionPerTurn:2,unrestChanceBp:0}),
 normal:Object.freeze({taxModifierBp:0,opinionPerTurn:0,unrestChanceBp:0}),
 tinggi:Object.freeze({taxModifierBp:1500,opinionPerTurn:-3,unrestChanceBp:500}),
});
export function taxPolicyRule(policy){
 if(typeof policy!=='string'||!Object.hasOwn(TAX_POLICIES,policy))throw new RangeError('kebijakan pajak tidak valid');
 return TAX_POLICIES[policy];
}
export function averageOpinion(values) {
  if (!Array.isArray(values)) throw new TypeError('values harus array');
  return values.length ? values.reduce((sum, x) => sum + opinion(x), 0) / values.length : null;
}
export function taxOpinionModifier(x) {
  opinion(x);
  if (x >= 70) return 0.10;
  if (x >= 50) return 0;
  if (x >= 40) return -0.05;
  if (x >= 25) return -0.10;
  if (x >= 10) return -0.25;
  return -0.40;
}
export function rebellionProbability(x) {
  opinion(x);
  if (x < 35) return 1;
  if (x < 40) return .5;
  if (x < 45) return .3;
  if (x < 50) return .2;
  if (x < 55) return .1;
  if (x <= 60) return .05;
  return .01;
}
export function canRollRebellion(turn, lastStartedTurn, active) {
  turnValue(turn);
  if (typeof active !== 'boolean') throw new TypeError('active harus boolean');
  if (lastStartedTurn !== null) {
    turnValue(lastStartedTurn);
    if (lastStartedTurn > turn) throw new RangeError('turn pemberontakan berada di masa depan');
  }
  return !active && (lastStartedTurn === null || turn - lastStartedTurn >= 19);
}
export function cityRebelTroops(x) {
  opinion(x);
  return Math.max(1000, Math.min(5000, 1000 + 1000 * Math.floor((100 - x) / 25)));
}
// Unit uang integer 0,001 koin untuk mencegah saldo negatif akibat pembulatan.
export function transferMoney({sender, receiver, amount, targetOpinion, turn, lastBonusTurn = null}) {
  for (const [key, value] of Object.entries({sender,receiver,amount})) {
    if (!Number.isSafeInteger(value) || value < 0) throw new RangeError(`${key} harus integer non-negatif dalam 0,001 koin`);
  }
  turnValue(turn); opinion(targetOpinion);
  if (lastBonusTurn !== null) {
    turnValue(lastBonusTurn);
    if (lastBonusTurn > turn) throw new RangeError('bonus berada di masa depan');
  }
  if (amount === 0 || amount > sender || !Number.isSafeInteger(receiver + amount)) throw new RangeError('transfer tidak valid atau tidak mampu');
  const eligible = lastBonusTurn === null || turn - lastBonusTurn >= 5;
  const bonus = eligible ? Math.min(6, Math.floor(amount / 20000)) : 0;
  return {sender: sender - amount, receiver: receiver + amount,
    targetOpinion: clampOpinion(targetOpinion + bonus), bonus,
    lastBonusTurn: eligible && bonus > 0 ? turn : lastBonusTurn};
}
export function allianceProbability(targetOpinion) {
  opinion(targetOpinion);
  if (targetOpinion < 80) throw new RangeError('opinion belum memenuhi syarat aliansi');
  return Math.max(20, Math.min(95, 50 + (targetOpinion - 80) * 2)) / 100;
}
export function militaryAccessProbability(targetOpinion) {
  opinion(targetOpinion);
  return Math.max(5, Math.min(95, targetOpinion - 10)) / 100;
}
// Peta wajib diberikan oleh sumber yang tervalidasi; daftar kosong menolak semua gerakan.
export function canMoveOneEdge({from, to, adjacency, hasAccess, atWar}) {
  if (typeof from !== 'string' || typeof to !== 'string' || !adjacency || typeof adjacency !== 'object' || typeof hasAccess !== 'boolean' || typeof atWar !== 'boolean') throw new TypeError('data gerakan tidak valid');
  return from !== to && Array.isArray(adjacency[from]) && adjacency[from].includes(to) && (hasAccess || atWar);
}

// Bab 22.2.2 + revisi h.10: total modifier aditif, Bagian Raja sekali.
// Panggil hanya dengan modifier yang telah divalidasi oleh sistem sumber masing-masing.
export function cityTax({npd, sharePercent, localOpinion, modifiers = [], sanjayaYogyakarta = false}) {
  finite(npd, 'npd'); finite(sharePercent, 'sharePercent');
  if (npd < 0 || sharePercent < 0 || sharePercent > 100 || !Array.isArray(modifiers) || typeof sanjayaYogyakarta !== 'boolean') throw new RangeError('data pajak kota tidak valid');
  const extra = modifiers.reduce((sum, m) => sum + finite(m, 'modifier'), 0);
  const total = 1 + extra + taxOpinionModifier(localOpinion);
  return (npd + (sanjayaYogyakarta ? 2 : 0)) * Math.max(0, total) * sharePercent / 100;
}
// Bab 22.2.4: modifier kepala dan Opinion desa berlaku berurutan; kosong berarti tanpa kepala.
export function villageTax({baseTax, headIntelligence, localOpinion, occupied, recoveringFromLoot}) {
  finite(baseTax, 'baseTax');
  if (baseTax < 0 || typeof occupied !== 'boolean' || typeof recoveringFromLoot !== 'boolean') throw new RangeError('data pajak desa tidak valid');
  let headModifier = 0;
  if (headIntelligence !== null) {
    finite(headIntelligence, 'K kepala');
    if (headIntelligence < 0 || headIntelligence > 100) throw new RangeError('K di luar 0–100');
    headModifier = Math.max(-.1, Math.min(.1, (headIntelligence - 50) * .005));
  }
  const opinionModifier = taxOpinionModifier(localOpinion);
  if (occupied || recoveringFromLoot) return 0;
  return baseTax * (1 + headModifier) * (1 + opinionModifier);
}
