// Kapasitas dan resep: PDF fisik h.136 §22.3.2, satu item per bengkel/turn.
const capacities = {
  senjata: [[60,120,200,270],[40,80,130,180],[25,50,85,120]],
  zirah: [[45,90,150,202],[30,60,97,135],[18,37,63,90]],
};
const recipes = [{iron:2,coal:0},{iron:2,coal:1},{iron:3,coal:2}];
// Informasi resep yang sama dipakai UI dan proses produksi.
export function equipmentSpec({category,itemTier,workshopTier}) {
  if (!Object.hasOwn(capacities,category) || !Number.isInteger(itemTier) || itemTier<1 || itemTier>3 || !Number.isInteger(workshopTier) || workshopTier<1 || workshopTier>4) throw new RangeError('resep bengkel tidak valid');
  return {capacity:capacities[category][itemTier-1][workshopTier-1],recipe:{...recipes[itemTier-1]}};
}
export function produceEquipment({category,itemTier,workshopTier,stock}) {
  const {capacity,recipe}=equipmentSpec({category,itemTier,workshopTier});
  if (!stock || !Number.isSafeInteger(stock.iron) || stock.iron<0 || !Number.isSafeInteger(stock.coal) || stock.coal<0) throw new RangeError('input produksi tidak valid');
  const amount=Math.min(capacity, Math.floor(stock.iron/recipe.iron), recipe.coal ? Math.floor(stock.coal/recipe.coal) : capacity);
  return {amount,stock:{...stock,iron:stock.iron-amount*recipe.iron,coal:stock.coal-amount*recipe.coal}};
}

// Fase produksi murni untuk satu bengkel. Pemanggil harus lebih dulu menentukan
// apakah bangunan beroperasi dan bagaimana biaya operasinya dibayar; fungsi ini
// tidak mengubah kas dan belum terhubung ke siklus kampanye.
export function processWorkshopProduction({turn,workshop,stock}) {
  if(!Number.isInteger(turn)||turn<1||turn>1212||!workshop||typeof workshop!=='object'||typeof workshop.active!=='boolean')throw new RangeError('turn atau bengkel tidak valid');
  const {category,itemTier,workshopTier,lastProcessedTurn}=workshop;
  equipmentSpec({category,itemTier,workshopTier});
  if(lastProcessedTurn!==null && (!Number.isInteger(lastProcessedTurn)||lastProcessedTurn<1||lastProcessedTurn>=turn))throw new RangeError('bengkel sudah diproses atau riwayat tidak valid');
  if(!stock || !Array.isArray(stock.senjata) || !Array.isArray(stock.zirah) || stock.senjata.length!==3 || stock.zirah.length!==3 || [...stock.senjata,...stock.zirah].some(n=>!Number.isSafeInteger(n)||n<0))throw new RangeError('stok perlengkapan tidak valid');
  // produceEquipment memvalidasi besi dan batu bara bahkan saat operasi mati.
  const produced=produceEquipment({category,itemTier,workshopTier,stock});
  const amount=workshop.active?produced.amount:0;
  const nextStock=structuredClone(workshop.active?produced.stock:stock);
  if(!Number.isSafeInteger(nextStock[category][itemTier-1]+amount))throw new RangeError('stok hasil terlalu besar');
  nextStock[category][itemTier-1]+=amount;
  return {workshop:{...workshop,lastProcessedTurn:turn},stock:nextStock,amount};
}
