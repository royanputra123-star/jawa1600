#!/usr/bin/env python3
"""Audit geometri peta 47 wilayah. Tidak menetapkan nama/pemilik atau jalur laut."""
import json
import xml.etree.ElementTree as ET
from pathlib import Path
from shapely.geometry import Point, Polygon
from shapely.ops import unary_union
from svgpathtools import Line, parse_path

ROOT = Path(__file__).resolve().parent.parent
svg = ROOT / 'assets/map/peta_47_wilayah.svg'
data = json.loads((ROOT / 'assets/map/wilayah_47.json').read_text(encoding='utf8'))
regions = {r['id']: r for r in data['regions']}
assert len(regions) == len(data['regions']) == 47, 'ID JSON duplikat atau jumlah berubah'
root = ET.parse(svg).getroot()
ns = {'s': 'http://www.w3.org/2000/svg'}
paths = root.find('s:g[@id="regions"]', ns)
assert paths is not None and len(paths) == 47, 'layer wilayah tidak lengkap'
geometry = {}
for el in paths:
    identifier = el.get('id')
    assert identifier in regions and identifier not in geometry, f'ID SVG tidak cocok: {identifier}'
    path = parse_path(el.get('d'))
    # Data saat ini terdiri dari satu lintasan tertutup yang hanya memiliki segmen garis.
    # Tolak alih-alih mengaproksimasi jika format berubah.
    assert path and path.isclosed() and all(isinstance(s, Line) for s in path), f'geometri tidak didukung: {identifier}'
    shape = Polygon([(segment.start.real, segment.start.imag) for segment in path])
    assert shape.is_valid and not shape.is_empty and shape.area > 0, f'poligon tidak valid: {identifier}'
    assert shape.covers(Point(regions[identifier]['center'])), f'titik pusat di luar: {identifier}'
    geometry[identifier] = shape
assert set(geometry) == set(regions), 'ID SVG dan JSON tidak cocok'
ids = sorted(geometry)
links = 0
for index, first in enumerate(ids):
    for second in ids[index + 1:]:
        a, b = geometry[first], geometry[second]
        assert a.intersection(b).area < 0.01, f'poligon bertumpuk: {first}, {second}'
        shared = a.boundary.intersection(b.boundary).length
        listed = second in regions[first]['neighbors']
        assert listed == (first in regions[second]['neighbors']), f'graf asimetris: {first}, {second}'
        assert listed == (shared > 0.01), f'edge tidak sesuai batas: {first}, {second}, {shared}'
        if listed:
            assert regions[first]['island'] == regions[second]['island'], f'edge darat lintas laut: {first}, {second}'
            links += 1
union = unary_union(list(geometry.values()))
print(f'OK: {len(geometry)} poligon valid, {links} edge darat, pusat di dalam, tanpa tumpang tindih >0,01 unit².')
print(f'Luas union: {union.area:.2f} unit². Tidak membuktikan identitas, batas politik, laut, atau cakupan kontur penuh.')
