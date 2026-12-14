// Operasi ekonomi murni, belum terhubung ke turn kampanye.
// Harga: sumber h.21 §9.6. Uang dinyatakan dalam 0,001 koin;
// pecahan unit tersebut tetap rasional agar tidak membulatkan tiap turn.
function natural(value,label) {
 if (!Number.isSafeInteger(value)||value<0) throw new RangeError(`${label} tidak valid`);
}
function gcd(a,b){while(b!==0n){const t=a%b;a=b;b=t;}return a<0n?-a:a;}
function rational(n,d){
 if(d<=0n)throw new RangeError('penyebut tidak valid');
 const g=gcd(n,d);return {numerator:String(n/g),denominator:String(d/g)};
}
function parsePrice(value){
 if(!value || typeof value!=='object' || Array.isArray(value) || Object.keys(value).length!==2 ||
    typeof value.numerator!=='string' || !/^(0|[1-9][0-9]{0,4095})$/.test(value.numerator) ||
    typeof value.denominator!=='string' || !/^[1-9][0-9]{0,4095}$/.test(value.denominator))throw new RangeError('harga tidak valid');
 return [BigInt(value.numerator),BigInt(value.denominator)];
}
export function priceFromMilli(milli){natural(milli,'harga');return rational(BigInt(milli),1n);}
// modifierBasisPoints adalah jumlah modifier event/kelangkaan/permintaan,
// 100 = 1%. Semua harga rasional dalam satuan 0,001 koin: batas Tebu
// 0,0015 koin misalnya adalah {numerator:'3',denominator:'2'}.
export function updateMarketPrice({previous,base,min,max,modifierBasisPoints=0}){
 const [n,d]=parsePrice(previous),[bn,bd]=parsePrice(base),[loN,loD]=parsePrice(min),[hiN,hiD]=parsePrice(max);
 if(loN*hiD>hiN*loD || bn*loD<loN*bd || bn*hiD>hiN*bd || !Number.isSafeInteger(modifierBasisPoints))throw new RangeError('batas harga atau modifier tidak valid');
 const target=bn*(10000n+BigInt(modifierBasisPoints));
 // 0,7 * previous + 0,3 * target / (baseDenominator * 10000).
 const newN=7n*n*bd*10000n+3n*target*d, newD=10n*d*bd*10000n;
 if(newN*loD<loN*newD)return rational(loN,loD);
 if(newN*hiD>hiN*newD)return rational(hiN,hiD);
 return rational(newN,newD);
}
// Hanya tampilan dibulatkan half-up ke tiga desimal koin.
export function formatMarketPrice(price){
 const [n,d]=parsePrice(price),rounded=(2n*n+d)/(2n*d);
 return `${rounded/1000n}.${String(rounded%1000n).padStart(3,'0')}`;
}
// h.34 §13.7: hentikan bangunan berprioritas terendah sampai tagihan
// bangunan aktif sesuai kas. Tidak membentuk pinjaman/tunggakan fiktif.
// Angka priority lebih besar = lebih penting; seri diurutkan menurut ID.
export function settleBuildingUpkeep({treasuryMilli,buildings}){
 natural(treasuryMilli,'kas');
 if(!Array.isArray(buildings))throw new TypeError('bangunan tidak valid');
 const seen=new Set();let total=0n;
 const items=buildings.map(b=>{
  if(!b || typeof b.id!=='string' || !b.id || seen.has(b.id) || !Number.isSafeInteger(b.priority))throw new RangeError('id/prioritas bangunan tidak valid');
  seen.add(b.id);natural(b.costMilli,'biaya');total+=BigInt(b.costMilli);
  return {id:b.id,priority:b.priority,costMilli:b.costMilli};
 });
 const stopped=new Set();
 const ordered=[...items].sort((a,b)=>a.priority-b.priority || (a.id<b.id?-1:a.id>b.id?1:0));
 for(const item of ordered){if(total<=BigInt(treasuryMilli))break;stopped.add(item.id);total-=BigInt(item.costMilli);}
 const paid=Number(total);
 return {treasuryMilli:treasuryMilli-paid,paidMilli:paid,buildings:items.map(b=>({id:b.id,active:!stopped.has(b.id),paidMilli:stopped.has(b.id)?0:b.costMilli}))};
}
