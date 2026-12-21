// Katalog tampilan aset; hanya sebagian barang punya stok pada draft saat ini.
// ID material/tingkat yang tersimpan harus tetap sesuai stock.workshops[5].
export const INVENTORY_ITEMS=Object.freeze([
 ['iron','Besi','besi batangan.png'],['coal','Batu bara','batu bara.png'],
 ['senjata1','Senjata T1','senjata T1.png'],['senjata2','Senjata T2','senjata T2.png'],['senjata3','Senjata T3','Senjata T3.png'],
 ['zirah1','Zirah T1','Zirah T1.png'],['zirah2','Zirah T2','Zirah T2.png'],['zirah3','Zirah T3','Zirah T3.png'],
].map(([id,name,image])=>Object.freeze({id,name,image:`../assets/items/${image}`})));
// Tidak membuat stok nol palsu: daftar lain hanya pratinjau aset yang tersedia.
export const OTHER_ITEM_IMAGES=Object.freeze([
 'Kapal dagang T1.png','Kapal dagang T2.png','Kapal dagang T3.png','alkohol.png','batu.png','beras.png','bijih besi.png','bijih emas.png','buku.png','daging.png','domba.png','dupa.png','emas batangan.png','gula.png','jagung.png','kain sutera.png','kayu gaharu.png','kayu.png','kertas.png','meriam.png','obat herbal.png','padi.png','peluru meriam.png','perhiasan.png','sapi.png','serat selota.png','tanaman herbal.png','tebu.png','tuak.png','ulat sutera.png','woll.png',
]);
export function inventoryQuantity(stock,id){
 if(!stock || !INVENTORY_ITEMS.some(item=>item.id===id))throw Error('barang tidak dikenal');
 if(id==='iron'||id==='coal')return stock[id];
 const m=/^(senjata|zirah)([1-3])$/.exec(id);return stock[m[1]][Number(m[2])-1];
}
