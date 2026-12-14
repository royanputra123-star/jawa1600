// Revisi PDF h.121: satu diplomat, misi dapat diganti sebelum fase 8.
// Pemanggil menyediakan status pejabat/keberadaan kerajaan dari state aktual.
import {clampOpinion} from './rules.js';
function validTurn(turn){return Number.isInteger(turn)&&turn>=1&&turn<=1212;}
function eligible(officer){return officer && Number.isSafeInteger(officer.id) && officer.id>0 && Number.isInteger(officer.age) && officer.age>=16 && officer.alive===true && officer.imprisoned===false && officer.role==='Diplomat';}
function validate(state,turn){
 if(!state||!validTurn(turn)||!state.kingdoms||!state.relations||!Number.isInteger(state.lastMissionTurn)||state.lastMissionTurn<0||state.lastMissionTurn>turn)throw Error('state misi tidak valid');
 if(state.mission!==null){const m=state.mission;if(!m||!Number.isSafeInteger(m.officerId)||m.officerId<1||typeof m.target!=='string'||!m.target||m.target==='Singasari'||!validTurn(m.startedTurn)||m.startedTurn>turn)throw Error('misi tidak valid');}
}
function targetValid(state,target){return typeof target==='string' && target!=='Singasari' && Object.hasOwn(state.kingdoms,target) && state.kingdoms[target] && Object.hasOwn(state.relations,target) && state.relations[target] && Number.isFinite(state.relations[target].Singasari) && state.relations[target].Singasari>=0 && state.relations[target].Singasari<=100;}
export function assignMission(state,{turn,officer,target}){
 validate(state,turn);if(state.lastMissionTurn===turn)throw Error('fase misi turn ini sudah diproses');
 if(!eligible(officer)||!targetValid(state,target))throw Error('pejabat atau tujuan misi tidak memenuhi syarat');
 if(state.mission)throw Error('panggil diplomat pulang sebelum misi baru');
 const next=structuredClone(state);next.mission={officerId:officer.id,target,startedTurn:turn};return next;
}
export function recallMission(state,{turn}){
 validate(state,turn);if(state.lastMissionTurn===turn)throw Error('fase misi turn ini sudah diproses');
 if(!state.mission)throw Error('tidak ada misi aktif');const next=structuredClone(state);next.mission=null;return next;
}
// Satu kali per turn; pemanggil hanya boleh memakai fungsi ini di fase 8.
// Jika pejabat/tujuan tidak lagi sah, misi berakhir tanpa bonus.
export function processMissionPhase(state,{turn,officer}){
 validate(state,turn);if(state.lastMissionTurn>=turn)throw Error('fase misi turn ini sudah diproses');if(state.lastMissionTurn!==turn-1)throw Error('fase misi sebelumnya belum diproses');
 const next=structuredClone(state),m=next.mission;next.lastMissionTurn=turn;
 if(!m)return {state:next,result:'no-mission'};
 if(!eligible(officer)||officer.id!==m.officerId||!targetValid(next,m.target)){next.mission=null;return {state:next,result:'ended'};}
 next.relations[m.target].Singasari=clampOpinion(next.relations[m.target].Singasari+1);
 return {state:next,result:'applied'};
}
