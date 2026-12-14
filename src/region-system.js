// Kontrak pemetaan: ID geometri tidak disamakan dengan ID kanonis kota/desa.
import { validateMap } from './map-system.js';
import { CITIES } from './cities.js';
import { VILLAGES } from './villages.js';

export function createUnmappedRegions(map) {
  const errors = validateMap(map);
  if (errors.length) throw new Error(errors.join('; '));
  return map.regions.map(r => ({
    id: r.id, polygonId: r.id, type: r.type, name: null, canonicalId: null,
    kingdomId: null, legalOwnerId: null, controllerId: null, parentCityId: null,
    neighborsLand: [...r.neighbors], neighborsSea: [], opinion: null,
    economy: null, military: null, occupation: null, verified: false,
  }));
}

// Partial=true mengizinkan data belum diisi, namun referensi yang sudah diisi
// tetap wajib valid. Hanya verified yang boleh dipakai operasi wilayah.
export function validateRegions(regions, kingdomIds, {partial = true} = {}) {
  const errors = [];
  if (!Array.isArray(regions) || !Array.isArray(kingdomIds)) return ['regions dan kingdomIds harus array'];
  const ids = new Map(), canonical = new Set(), polygons = new Set(), kingdoms = new Set(kingdomIds);
  if (kingdoms.size !== kingdomIds.length || kingdomIds.some(x => typeof x !== 'string' || !x)) errors.push('ID kerajaan tidak valid atau duplikat');
  for (const r of regions) {
    if (!r || typeof r.id !== 'string' || !r.id) { errors.push('ID wilayah tidak valid'); continue; }
    if (ids.has(r.id)) errors.push(`wilayah duplikat: ${r.id}`); else ids.set(r.id,r);
    if (typeof r.polygonId !== 'string' || !r.polygonId || polygons.has(r.polygonId)) errors.push(`poligon tidak valid atau duplikat: ${r.id}`); else polygons.add(r.polygonId);
    if (!['kota','desa'].includes(r.type)) errors.push(`jenis tidak valid: ${r.id}`);
    if (typeof r.verified !== 'boolean') errors.push(`status verifikasi tidak valid: ${r.id}`);
    if (r.canonicalId !== null) {
      if (!Number.isSafeInteger(r.canonicalId) || r.canonicalId < 1) errors.push(`ID kanonis tidak valid: ${r.id}`);
      const canonicalRecord = (r.type === 'kota' ? CITIES : VILLAGES).find(item => item.id === r.canonicalId);
      if (!canonicalRecord || (r.name !== null && r.name !== canonicalRecord.name)) errors.push(`identitas kanonis tidak cocok: ${r.id}`);
      const k = `${r.type}:${r.canonicalId}`;
      if (canonical.has(k)) errors.push(`ID kanonis duplikat: ${k}`); canonical.add(k);
    }
    for (const prop of ['kingdomId','legalOwnerId','controllerId']) if (r[prop] !== null && !kingdoms.has(r[prop])) errors.push(`${prop} tidak terdaftar: ${r.id}`);
    if (r.type === 'kota' && r.parentCityId !== null) errors.push(`kota memiliki induk: ${r.id}`);
    if (r.opinion !== null && (!Number.isFinite(r.opinion) || r.opinion < 0 || r.opinion > 100)) errors.push(`opinion tidak valid: ${r.id}`);
    for (const prop of ['neighborsLand','neighborsSea']) if (!Array.isArray(r[prop])) errors.push(`${prop} tidak valid: ${r.id}`);
    if ((!partial || r.verified) && (!r.name || !Number.isSafeInteger(r.canonicalId) || !kingdoms.has(r.kingdomId) || !kingdoms.has(r.legalOwnerId) || !kingdoms.has(r.controllerId) || (r.type === 'desa' && !r.parentCityId))) errors.push(`data terverifikasi belum lengkap: ${r.id}`);
  }
  for (const r of regions) {
    if (!r || !ids.has(r.id)) continue;
    if (r.parentCityId !== null) {
      const parent=ids.get(r.parentCityId);
      if (!parent || parent.type !== 'kota') errors.push(`kota induk tidak ditemukan: ${r.id}`);
      else if (r.verified) {
        const village=VILLAGES.find(v=>v.id===r.canonicalId);
        if (!parent.verified || !village || parent.canonicalId !== village.parentCityId) errors.push(`kota induk kanonis tidak cocok: ${r.id}`);
      }
    }
    for (const prop of ['neighborsLand','neighborsSea']) {
      if (!Array.isArray(r[prop])) continue;
      if (new Set(r[prop]).size !== r[prop].length) errors.push(`jalur duplikat: ${r.id}`);
      for (const neighbor of r[prop]) {
        const other=ids.get(neighbor);
        if (!other || neighbor === r.id) errors.push(`jalur tidak valid: ${r.id} -> ${neighbor}`);
        else if (!Array.isArray(other[prop]) || !other[prop].includes(r.id)) errors.push(`jalur tidak simetris: ${r.id} -> ${neighbor}`);
      }
    }
  }
  return errors;
}

export function canOperateRegion(regions, regionId, kingdomIds = []) {
  if (validateRegions(regions, kingdomIds).length) return false;
  const region=regions.find(r=>r.id===regionId);
  return !!region && region.verified === true;
}
