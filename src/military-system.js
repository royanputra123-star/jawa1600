// PDF fisik h.127 dan 135: modul tempur dasar; belum menyelesaikan perang/duel.
function nonNegativeInteger(n, label) {
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError(`${label} tidak valid`);
}
// Keputusan desain: alokasikan blok lengkap T3, lalu T2, lalu T1.
// units adalah jumlah barang masing-masing tingkat, bukan jumlah blok.
export function allocateEquipmentBlocks(units, troopBlocks) {
  if (!Array.isArray(units) || units.length !== 3) throw new TypeError('perlengkapan harus [T1,T2,T3]');
  units.forEach(x=>nonNegativeInteger(x,'jumlah perlengkapan'));
  nonNegativeInteger(troopBlocks,'blok prajurit');
  if (troopBlocks>10) throw new RangeError('maksimal 10 blok per slot');
  let remaining=troopBlocks;
  const active=[0,0,0];
  for (let i=2;i>=0;i--) {
    active[i]=Math.min(remaining,Math.floor(units[i]/1000));
    remaining-=active[i];
  }
  return {active,unarmedBlocks:remaining,bonus:active.reduce((sum,n,i)=>sum+n*(i+1),0)};
}
// Rincian untuk UI/caller; tidak mengubah stok maupun mengalokasikan barang permanen.
export function slotEquipmentDetails({troops,weapons,armour}) {
  nonNegativeInteger(troops,'prajurit');
  if (troops>10000) throw new RangeError('maksimal 10.000 prajurit per slot');
  const blocks=Math.floor(troops/1000);
  return {blocks,weapons:allocateEquipmentBlocks(weapons,blocks),armour:allocateEquipmentBlocks(armour,blocks)};
}
export function slotStats({troops, weapons, armour, attackBonusPercent=0, defenseBonusPercent=0}) {
  for(const x of [attackBonusPercent,defenseBonusPercent]) if(!Number.isFinite(x)||x<0) throw new RangeError('bonus tidak valid');
  const {blocks,weapons:weaponAllocation,armour:armourAllocation}=slotEquipmentDetails({troops,weapons,armour});
  const baseAtk=20*blocks+weaponAllocation.bonus;
  const baseDef=15*blocks+armourAllocation.bonus;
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
