// Metadata tampilan terpisah dari save v9 agar replay dan migrasi tetap sah.
import {FAMILY_ROSTER} from './family-roster.js';
import {OFFICE_ROSTER} from './office-roster.js';

// Jenis kelamin wangsa dari keterangan kepala, pasangan, putra/putri PDF.
const familyFemaleIds = new Set([
 1072,1075,1077,1080,1082,1084,1086,1088,1091,1093,1096,1098,
 1100,1102,1104,1106,1108,1110,1112,1114,1117,1119,1121,1123,1126,1128,
]);
const familyIds = new Set(FAMILY_ROSTER.map(person => person.id));
const officeIds = new Set(OFFICE_ROSTER.map(person => person.id));
// Pejabat non-wangsa: asumsi visual berdasarkan gelar/nama sumber, bukan
// perubahan identitas karakter. Nama ambigu dianggap laki-laki sementara.
const officeFemaleIds = new Set([1036,1040,1044,1047,1052,1054,1058,1066]);
const officialIds = new Set([1055,1056,1057,1058]);
const root='../assets/karakter/';
const numbered=(folder, prefix, extensions)=>Object.freeze(extensions.map((ext,i)=>`${root}${folder}/${prefix} ${i+1}.${ext}`));
const childMale=numbered('karakter anak2','pria anak',['png','png','png']);
const childFemale=numbered('karakter anak2','wanita anak',['png','png','png']);
const adultMale=numbered('karakter dewasa','pria dewasa',['png','png','png','png','png','png','png','png','jpg','jpg','png']);
const adultFemale=numbered('karakter dewasa','wanita dewasa',['png','jpg','jpg','jpg','jpg','jpg','jpg','jpg','png','png','png']);
const kings=numbered('karakter raja','karakter raja',['png','png','png','png','png','png']);
export const PORTRAIT_POOLS=Object.freeze({
 'laki-laki':Object.freeze({anak:childMale,dewasa:Object.freeze([...adultMale,...kings])}),
 'perempuan':Object.freeze({anak:childFemale,dewasa:adultFemale}),
});

// Hash visual deterministik: pilihan menyerupai acak per ID dan tahap usia,
// tetap sama setelah buka panel/muat save, tanpa mengonsumsi RNG gameplay.
function indexFor(id, stage, length){
 let h=2166136261;
 for(const c of `${id}:${stage}:jawa1600-portrait-v1`){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}
 h^=h>>>16;h=Math.imul(h,0x7feb352d);h^=h>>>15;h=Math.imul(h,0x846ca68b);h^=h>>>16;
 return (h>>>0)%length;
}

/** Pilih potret stabil untuk karakter baru yang memiliki ID, usia, dan gender eksplisit. */
export function characterPortrait(person){
 if(!person || !Number.isSafeInteger(person.id) || person.id<1 || !Number.isFinite(person.age) || person.age<0) return null;
 let gender=person.gender;
 let genderSource='data karakter';
 if(familyIds.has(person.id)){gender=familyFemaleIds.has(person.id)?'perempuan':'laki-laki';genderSource='sumber wangsa';}
 else if(officeIds.has(person.id)||officialIds.has(person.id)){
  gender=officeFemaleIds.has(person.id)?'perempuan':'laki-laki';genderSource='asumsi nama/gelar';
 }
 if(!Object.hasOwn(PORTRAIT_POOLS,gender))return null;
 const stage=person.age<19?'anak':'dewasa';
 const pool=PORTRAIT_POOLS[gender][stage];
 return {gender,genderSource,stage,path:pool[indexFor(person.id,stage,pool.length)]};
}
// API lama dipertahankan untuk konsumen direktori wangsa.
export function familyPortrait(id, age){
 return familyIds.has(id)?characterPortrait({id,age}):null;
}
