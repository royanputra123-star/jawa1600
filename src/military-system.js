// PDF fisik h.127 dan 135: modul tempur dasar; belum menyelesaikan perang/duel.
function nonNegativeInteger(n, label) {
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError(`${label} tidak valid`);
}
function equipmentBonus(units, blocks) {
  if (!Array.isArray(units) || units.length !== 3) throw new TypeError('perlengkapan harus [T1,T2,T3]');
  units.forEach((x)=>nonNegativeInteger(x,'jumlah perlengkapan'));
  const counts=units.map(x=>Math.floor(x/1000));
  // Bila blok lengkap melebihi kapasitas dan tingkatnya beragam, sumber tidak
  // menentukan prioritas. Tolak agar pemanggil memilih alokasi eksplisit.
  const activeTiers=counts.filter(x=>x>0).length;
  if (activeTiers>1 && counts.reduce((a,b)=>a+b,0)>blocks) throw new Error('alokasi tingkat perlengkapan ambigu');
  return activeTiers===1
    ? counts.reduce((sum,count,i)=>sum+Math.min(count,blocks)*(i+1),0)
    : counts.reduce((sum,count,i)=>sum+count*(i+1),0);
}
export function slotStats({troops, weapons, armour, attackBonusPercent=0, defenseBonusPercent=0}) {
  nonNegativeInteger(troops,'prajurit');
  if (troops>10000) throw new RangeError('maksimal 10.000 prajurit per slot');
  for(const x of [attackBonusPercent,defenseBonusPercent]) if(!Number.isFinite(x)||x<0) throw new RangeError('bonus tidak valid');
  const blocks=Math.floor(troops/1000);
  const baseAtk=20*blocks+equipmentBonus(weapons,blocks);
  const baseDef=15*blocks+equipmentBonus(armour,blocks);
  return {baseAtk,baseDef,atk:Math.floor(baseAtk*(100+Math.min(40,attackBonusPercent))/100),def:Math.floor(baseDef*(100+Math.min(40,defenseBonusPercent))/100)};
}
// Pengali benteng sekali pada damage masuk; tiap serangan dibulatkan ke bawah.
export function strikeDamage({troops,attackerAtk,defenderDef,fortified=false}) {
  for(const [n,label] of [[troops,'prajurit'],[attackerAtk,'ATK'],[defenderDef,'DEF']]) nonNegativeInteger(n,label);
  if(typeof fortified!=='boolean') throw new TypeError('status benteng tidak valid');
  const raw=Math.floor(Math.max(.02*troops,(attackerAtk-defenderDef)*40));
  return fortified ? Math.floor(raw*.67) : raw;
}
// Unit 0,001 koin: 0,004 koin per prajurit per turn.
export function maintenanceMilli(troops) {
  nonNegativeInteger(troops,'prajurit');
  const result=troops*4;
  if (!Number.isSafeInteger(result)) throw new RangeError('biaya terlalu besar');
  return result;
}
export function validateFormation(slots) {
  if (!Array.isArray(slots) || slots.length>5) return false;
  const generals=new Set();
  for(const s of slots) {
    if (!s || !Number.isSafeInteger(s.troops) || s.troops<1 || s.troops>10000 || typeof s.generalId!=='string' || !s.generalId || generals.has(s.generalId)) return false;
    generals.add(s.generalId);
  }
  return true;
}
