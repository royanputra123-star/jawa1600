// Revisi PDF h.13: evaluasi setelah fase 10; pemanggil wajib lebih dulu
// menghitung kota legal dan memeriksa suksesi. Tidak mengisi hasil yang belum diketahui.
export function campaignOutcome({turn,phase10Complete,noLegalCityTurns,successionResult}) {
 if(!Number.isInteger(turn)||turn<1||turn>1212||typeof phase10Complete!=='boolean'||!Number.isSafeInteger(noLegalCityTurns)||noLegalCityTurns<0||noLegalCityTurns>turn||!['not-due','valid','failed','unresolved'].includes(successionResult))throw Error('data akhir kampanye tidak valid');
 if(!phase10Complete)throw Error('seluruh fase turn harus selesai');
 if(successionResult==='unresolved')throw Error('pemeriksaan suksesi belum selesai');
 if(noLegalCityTurns>=5 || successionResult==='failed')return 'lost';
 return turn===1212?'won':'active';
}
