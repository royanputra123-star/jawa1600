// Daftar umum dari PDF h.10, 17–18, 33–34. Durasi belum ditetapkan;
// katalog ini hanya tampilan, bukan mekanisme konstruksi atau produksi.
export const GENERAL_BUILDINGS=Object.freeze([
 {name:'Pasar',costMilli:250000,upkeepMilli:500,image:'pasar.png',effect:'Pajak +5%; biaya transaksi 5%; Opinion Rakyat +5 sekali saat selesai.'},
 {name:'Benteng',costMilli:350000,upkeepMilli:100,image:'benteng.png',effect:'Kerusakan masuk ×0,67; Opinion Rakyat +2 sekali saat selesai.'},
 {name:'Arena',costMilli:400000,upkeepMilli:400,image:'arena.png',effect:'Penerimaan non-pajak +1 koin/turn saat aktif; Opinion Rakyat +5 sekali saat selesai.'},
 {name:'Kastil',costMilli:450000,upkeepMilli:300,image:'kastil.png',effect:'Opinion Aristokrat keluarga pemilik +4 sesuai kepemilikan sah.'},
 {name:'Perpustakaan/Akademia',costMilli:600000,upkeepMilli:1000,image:'akademia.png',effect:'Buku/tenaga ahli setiap 15 turn, jenderal setiap 20 turn saat beroperasi.'},
].map(x=>Object.freeze({...x,image:`../assets/bangunan/bangunan umum/${x.image}`})));
export function buildingImage(name){
 const common=GENERAL_BUILDINGS.find(item=>item.name===name);if(common)return common.image;
 if(typeof name!=='string')return null;
 let asset=null;
 if(name.startsWith('Sawah')||name.startsWith('Kebun'))asset='sawah.png';
 else if(name.startsWith('Tambang'))asset='pertambangan.png';
 else if(name.startsWith('Hutan'))asset='camp penebangan.png';
 else if(name.startsWith('Peternakan'))asset='peternakan.png';
 else if(name.startsWith('Bengkel'))asset='bengkel atau workshop.png';
 else if(name.startsWith('Pabrik')||name.startsWith('Rumah'))asset='rumah produksi atau pabrik.png';
 return asset?`../assets/bangunan/bangunan pengolahan khusus & lanjutan/${asset}`:null;
}
