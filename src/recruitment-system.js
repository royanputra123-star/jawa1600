// Modul antrean murni untuk fase kedatangan dan pembayaran rekrutmen.
// Belum mengaktifkan turn kampanye atau mengubah save draft v9.
// PDF revisi h.130: 1.000 orang, 4 turn, maksimal tiga batch/kota;
// kedatangan sebelum perintah T+4, biaya batch berikutnya dibayar saat mulai.
const natural=n=>Number.isSafeInteger(n)&&n>=0;
function validate(state){
 if(!state || !natural(state.coinsMilli) || !natural(state.lastArrivalTurn) || !natural(state.lastStartTurn) ||
    state.lastStartTurn>state.lastArrivalTurn || state.lastArrivalTurn-state.lastStartTurn>1 ||
    state.lastArrivalTurn>1212 || !Array.isArray(state.cities)) throw Error('state rekrutmen tidak valid');
 const ids=new Set();
 for(const city of state.cities){
  if(!city || !Number.isSafeInteger(city.id)||city.id<1||ids.has(city.id)||!natural(city.garrison)||
     !['controlled','occupied','lost'].includes(city.control)||!natural(city.currentCostMilli)||city.currentCostMilli===0||
     !Array.isArray(city.queue)||city.queue.length>3) throw Error('kota atau antrean rekrutmen tidak valid');
  ids.add(city.id);let previous=0;
  for(let i=0;i<city.queue.length;i++){
   const q=city.queue[i];
   if(!q||q.troops!==1000||!Number.isInteger(q.queuedTurn)||q.queuedTurn<1||q.queuedTurn>state.lastArrivalTurn||q.queuedTurn<previous)throw Error('batch rekrutmen tidak valid');
   previous=q.queuedTurn;
   if(q.startedTurn===null){if(q.dueTurn!==null||q.paidMilli!==0)throw Error('batch menunggu tidak valid');}
   else if(i!==0 || !Number.isInteger(q.startedTurn)||q.startedTurn<q.queuedTurn||q.startedTurn>state.lastStartTurn||
      q.dueTurn!==q.startedTurn+4||!natural(q.paidMilli)||q.paidMilli===0 || q.dueTurn<state.lastArrivalTurn ||
      (q.dueTurn===state.lastArrivalTurn && city.control==='controlled')) throw Error('batch aktif tidak valid atau jatuh tempo belum diproses');
  }
 }
}
// Validasi untuk memulihkan snapshot rekrutmen parsial yang sudah disimpan.
export function readRecruitmentState(state){validate(state);return structuredClone(state);}
// Builder terpisah tidak menebak garnisun, kepemilikan, biaya atau kas.
export function createRecruitmentState({coinsMilli,cities}){
 const s={coinsMilli,cities:structuredClone(cities),lastArrivalTurn:0,lastStartTurn:0};validate(s);return s;
}
// Fase kedatangan: hanya batch yang sudah dibayar dan jatuh tempo pada turn ini.
export function receiveRecruitment(state,turn){
 validate(state);
 if(!Number.isInteger(turn)||turn<1||turn>1212||state.lastArrivalTurn!==turn-1||state.lastStartTurn!==turn-1)throw Error('fase kedatangan di luar urutan');
 const next=structuredClone(state),completed=[];
 for(const city of next.cities){
  const batch=city.queue[0];
  if(!batch || batch.startedTurn===null || batch.dueTurn!==turn)continue;
  // Akibat pendudukan/kehilangan atas pelatihan belum ditentukan: hentikan
  // transaksi agar pemanggil menyelesaikan aturan tersebut, bukan mengarang.
  if(city.control!=='controlled')throw Error(`nasib rekrutmen kota ${city.id} belum ditetapkan`);
  if(!Number.isSafeInteger(city.garrison+batch.troops))throw Error('garnisun terlalu besar');
  city.garrison+=batch.troops;city.queue.shift();completed.push({cityId:city.id,troops:batch.troops});
 }
 next.lastArrivalTurn=turn;validate(next);
 return {state:next,completed};
}
// Antrean baru dicatat setelah kedatangan dan sebelum pembayaran. Biaya diambil
// dari currentCostMilli yang harus dihitung pemanggil pada turn tersebut.
export function queueRecruitment(state,{turn,cityId}){
 validate(state);
 if(!Number.isInteger(turn)||turn<1||turn>1212||state.lastArrivalTurn!==turn||state.lastStartTurn!==turn-1)throw Error('perintah rekrutmen di luar urutan');
 const next=structuredClone(state),city=next.cities.find(c=>c.id===cityId);
 if(!city||city.control!=='controlled'||city.queue.length>=3)throw Error('kota tidak dapat merekrut atau antrean penuh');
 city.queue.push({troops:1000,queuedTurn:turn,startedTurn:null,dueTurn:null,paidMilli:0});
 validate(next);return next;
}
// Pembayaran deterministik menurut ID kota jika kas tidak cukup untuk semua.
// Kas tidak pernah negatif dan batch yang tidak mampu dibayar tetap menunggu.
export function startRecruitment(state,turn){
 validate(state);
 if(!Number.isInteger(turn)||turn<1||turn>1212||state.lastArrivalTurn!==turn||state.lastStartTurn!==turn-1)throw Error('fase pembayaran di luar urutan');
 const next=structuredClone(state),started=[],waiting=[];
 for(const city of [...next.cities].sort((a,b)=>a.id-b.id)){
  const batch=city.queue[0];if(!batch||batch.startedTurn!==null)continue;
  if(city.control!=='controlled'||next.coinsMilli<city.currentCostMilli){waiting.push(city.id);continue;}
  next.coinsMilli-=city.currentCostMilli;batch.startedTurn=turn;batch.dueTurn=turn+4;batch.paidMilli=city.currentCostMilli;
  started.push({cityId:city.id,paidMilli:batch.paidMilli,dueTurn:batch.dueTurn});
 }
 next.lastStartTurn=turn;validate(next);return {state:next,started,waiting};
}
