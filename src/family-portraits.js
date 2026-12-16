// Jenis kelamin sesuai uraian keluarga PDF h.115–119. Ini metadata tampilan,
// bukan bagian save v9: jangan mengubah objek FAMILY_ROSTER yang direplay.
import {FAMILY_ROSTER} from './family-roster.js';
const femaleIds = new Set([
 1072,1075,1077,1080,1082,1084,1086,1088,1091,1093,1096,1098,
 1100,1102,1104,1106,1108,1110,1112,1114,1117,1119,1121,1123,1126,1128,
]);
const knownIds = new Set(FAMILY_ROSTER.map(person => person.id));

/** Gambar representatif, bukan identifikasi tokoh historis. ID tak dikenal tidak ditebak. */
export function familyPortrait(id, age) {
 if (!knownIds.has(id) || !Number.isFinite(age) || age < 0) return null;
 const gender = femaleIds.has(id) ? 'perempuan' : 'laki-laki';
 // Batas 18 hanya untuk memilih gaya ilustrasi, bukan aturan dewasa/kelayakan jabatan.
 const child = age < 18;
 const folder = child ? 'karakter anak2' : 'karakter dewasa';
 const prefix = gender === 'perempuan' ? 'wanita' : 'pria';
 const group = child ? 'anak' : 'dewasa';
 return {gender, path:`../assets/karakter/${folder}/${prefix} ${group} 1.png`};
}
