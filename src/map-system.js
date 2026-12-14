// Peta pengguna memiliki ID geometri saja. ID kota/desa kanonis dan pemilik
// tidak boleh disimpulkan dari urutan, posisi, ikon, atau nama ID geometri.
export function validateMap(map) {
  const errors = [];
  if (!map || !Array.isArray(map.regions)) return ['regions harus berupa array'];
  if (!Array.isArray(map.viewBox) || map.viewBox.length !== 2 || map.viewBox.some(x => !Number.isFinite(x) || x <= 0)) errors.push('viewBox tidak valid');
  const byId = new Map();
  for (const region of map.regions) {
    if (!region || typeof region.id !== 'string' || !region.id) { errors.push('ID wilayah tidak valid'); continue; }
    if (byId.has(region.id)) errors.push(`ID duplikat: ${region.id}`);
    byId.set(region.id, region);
    if (!['kota','desa'].includes(region.type)) errors.push(`tipe tidak valid: ${region.id}`);
    if (typeof region.island !== 'string' || !region.island) errors.push(`pulau tidak valid: ${region.id}`);
    if (typeof region.coastal !== 'boolean' || typeof region.capital !== 'boolean') errors.push(`penanda tidak valid: ${region.id}`);
    if (!Array.isArray(region.center) || region.center.length !== 2 || region.center.some(x => !Number.isFinite(x))) errors.push(`pusat tidak valid: ${region.id}`);
    if (!Array.isArray(region.neighbors)) errors.push(`tetangga tidak valid: ${region.id}`);
  }
  for (const region of map.regions) {
    if (!region || !Array.isArray(region.neighbors)) continue;
    if (new Set(region.neighbors).size !== region.neighbors.length) errors.push(`tetangga duplikat: ${region.id}`);
    for (const neighborId of region.neighbors) {
      const neighbor = byId.get(neighborId);
      if (!neighbor || neighborId === region.id) errors.push(`edge tidak valid: ${region.id} -> ${neighborId}`);
      else {
        if (!Array.isArray(neighbor.neighbors) || !neighbor.neighbors.includes(region.id)) errors.push(`edge tidak simetris: ${region.id} -> ${neighborId}`);
        if (neighbor.island !== region.island) errors.push(`edge darat lintas laut: ${region.id} -> ${neighborId}`);
      }
    }
  }
  if (map.summary) {
    for (const [field, actual] of [['regions', map.regions.length], ['kota', map.regions.filter(x=>x?.type === 'kota').length], ['desa', map.regions.filter(x=>x?.type === 'desa').length]]) {
      if (map.summary[field] !== actual) errors.push(`summary ${field} tidak sesuai`);
    }
  }
  return errors;
}

// Graph darat saja; rute laut harus diberikan sebagai data terpisah yang sah.
export function landAdjacency(map) {
  const errors = validateMap(map);
  if (errors.length) throw new Error(errors.join('; '));
  return Object.fromEntries(map.regions.map(r => [r.id, [...r.neighbors]]));
}

// Komit maksimal satu langkah per barisan DAN satu barisan per kerajaan per turn.
// Perizinan dan keberadaan perang diperiksa ulang melalui fungsi pemanggil.
// Ini tidak menjalankan pertempuran, pengepungan, atau aturan mundur.
export function moveOneStep({army, turn, adjacency, canEnter, kingdomLastMovedTurn}) {
  if (!army || typeof army.kingdomId !== 'string' || !army.kingdomId || typeof army.location !== 'string' || !Array.isArray(army.route) || !Number.isInteger(turn) || turn < 1 || turn > 1212 || !adjacency || typeof canEnter !== 'function') throw new TypeError('perintah gerak tidak valid');
  if (kingdomLastMovedTurn !== null && (!Number.isInteger(kingdomLastMovedTurn) || kingdomLastMovedTurn < 1)) throw new TypeError('riwayat kerajaan tidak valid');
  if (army.lastMovedTurn !== undefined && army.lastMovedTurn !== null && (!Number.isInteger(army.lastMovedTurn) || army.lastMovedTurn < 1)) throw new TypeError('riwayat barisan tidak valid');
  if (!army.route.length) return {moved:false, reason:'rute kosong', army, kingdomLastMovedTurn};
  if (kingdomLastMovedTurn === turn || army.lastMovedTurn === turn) return {moved:false, reason:'batas gerakan turn ini', army, kingdomLastMovedTurn};
  if (kingdomLastMovedTurn > turn || army.lastMovedTurn > turn) throw new RangeError('riwayat gerak di masa depan');
  const next = army.route[0];
  if (typeof next !== 'string' || next === army.location || !Array.isArray(adjacency[army.location]) || !adjacency[army.location].includes(next)) return {moved:false, reason:'bukan tetangga', army, kingdomLastMovedTurn};
  if (canEnter(next, army, turn) !== true) return {moved:false, reason:'akses ditolak', army, kingdomLastMovedTurn};
  return {moved:true, army:{...army, location:next, route:army.route.slice(1), lastMovedTurn:turn}, kingdomLastMovedTurn:turn};
}
