// Aksi diplomasi parsial, PDF revisi h.121. Angka kas dalam 0,001 koin.
import {allianceProbability, clampOpinion, transferMoney} from './rules.js';
function checkParties(state, sender, target, turn) {
  if (!state || typeof sender!=='string' || typeof target!=='string' || !sender || !target || sender===target || !Number.isInteger(turn) || turn<1 || turn>1212 || !state.kingdoms || !Object.hasOwn(state.kingdoms,sender) || !Object.hasOwn(state.kingdoms,target) || !state.relations || !Object.hasOwn(state.relations,target) || !Object.hasOwn(state.relations[target],sender)) throw new Error('kerajaan atau hubungan tidak valid');
  for(const id of [sender,target]){
    const k=state.kingdoms[id];
    if (!k || !Number.isSafeInteger(k.coinsMilli) || k.coinsMilli<0) throw new Error('kas tidak valid');
  }
  const rel=state.relations[target][sender];
  if (!Number.isFinite(rel) || rel<0 || rel>100) throw new Error('opinion hubungan tidak valid');
}
function pairExists(list,a,b) {
  if (!Array.isArray(list) || list.some(p=>!Array.isArray(p)||p.length!==2||p.some(x=>typeof x!=='string'||!x)||p[0]===p[1])) throw new Error('daftar hubungan bilateral tidak valid');
  return list.some(([x,y])=>(x===a&&y===b)||(x===b&&y===a));
}
export function giveMoney(state,{sender,target,amountMilli,turn}) {
  checkParties(state,sender,target,turn);
  if (!state.lastGiftBonus || typeof state.lastGiftBonus!=='object') throw new Error('riwayat hadiah tidak valid');
  const last=state.lastGiftBonus[target]?.[sender]??null;
  const result=transferMoney({sender:state.kingdoms[sender].coinsMilli,receiver:state.kingdoms[target].coinsMilli,amount:amountMilli,targetOpinion:state.relations[target][sender],turn,lastBonusTurn:last});
  const next=structuredClone(state);
  next.kingdoms[sender].coinsMilli=result.sender;next.kingdoms[target].coinsMilli=result.receiver;
  next.relations[target][sender]=result.targetOpinion;
  next.lastGiftBonus[target]??={};next.lastGiftBonus[target][sender]=result.lastBonusTurn;
  return {state:next,bonus:result.bonus};
}
// roll adalah nilai acak tersimpan dari mesin RNG, bukan undian kedua tersembunyi.
export function proposeAlliance(state,{sender,target,turn,roll}) {
  checkParties(state,sender,target,turn);
  if (!Number.isFinite(roll) || roll<0 || roll>=1 || !state.lastAllianceRejection || typeof state.lastAllianceRejection!=='object') throw new Error('undian atau riwayat aliansi tidak valid');
  const war=pairExists(state.wars,sender,target), alliance=pairExists(state.alliances,sender,target);
  const opinion=state.relations[target][sender];
  if (!Number.isFinite(state.kingdoms[sender].diplomacy) || state.kingdoms[sender].diplomacy<0 || state.kingdoms[sender].diplomacy>100 || war || alliance || opinion<80 || state.kingdoms[sender].diplomacy<5) throw new Error('prasyarat aliansi tidak terpenuhi');
  const last=state.lastAllianceRejection[target]?.[sender]??null;
  if (last!==null && (!Number.isInteger(last) || last<1 || last>turn)) throw new Error('riwayat penolakan tidak valid');
  if (last!==null && turn-last<=5) throw new Error('masa tunggu usulan belum selesai');
  const accepted=roll<allianceProbability(opinion),next=structuredClone(state);
  next.kingdoms[sender].diplomacy-=5;
  if (accepted) {
    next.alliances.push([sender,target]);
    next.relations[target][sender]=clampOpinion(opinion+10);
  } else {
    next.lastAllianceRejection[target]??={};next.lastAllianceRejection[target][sender]=turn;
    next.relations[target][sender]=clampOpinion(opinion-2);
  }
  return {state:next,accepted};
}
