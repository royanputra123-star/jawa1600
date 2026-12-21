# Jawa 1600

Proyek game simulasi kerajaan Jawa untuk Android. **Status: belum menjadi game yang dapat dimainkan dan belum ada GitHub Release final.** Android saat ini hanya pembaca data pengembangan, bukan kampanye. Repository saat ini berisi aset resmi, PDF konsep, audit awal dan modul aturan parsial yang diuji secara terpisah. Jangan menganggap hasil unit test sebagai bukti bahwa kampanye atau APK berfungsi.

## Pengujian lokal

Prasyarat: Node.js 20 atau lebih baru. Tidak memerlukan instalasi paket tambahan.

```sh
npm test
```

Workflow GitHub Actions `Uji aturan parsial` menjalankan test tersebut dan audit geometri (dengan dependensi Python dalam `tools/requirements-audit.txt`); workflow Android terpisah mencoba membuat APK pengembangan debug dan release bertanda tangan uji. Status dan unduhan harus diperiksa di hasil Actions; jangan menganggap build berhasil sebelum benar-benar selesai.

## Dokumen

- [Status dan audit lanjutan](docs/STATUS-PENGEMBANGAN.md)
- [Template pemetaan wilayah](region-mapping-template.csv)
- [PDF sumber dan revisi](docs/konsep-kerajaan-jawa.pdf)
- [Audit aset, hambatan peta, status, dan rencana](docs/AUDIT.md)
- [Inventaris aset dengan dimensi, transparansi, dan hash](docs/inventaris-aset.csv)
- [Keputusan dan kontradiksi sementara](DECISIONS.md)

## Cakupan kode saat ini

Data dasar 25 kota dan 22 desa; fungsi murni kalender, Opinion, peluang/cooldown pemberontakan, rumus pajak contoh, transfer standar dan peluang diplomasi; validator peta dan satu langkah gerak; wadah save terversi; serta primitif undian event dan kartu cadangan. Ditambah kerangka fase, rumus militer dan bengkel, dan validator pemetaan. Modul-modul tersebut belum terhubung menjadi kampanye lengkap; antarmuka pengembangan hanya membaca data. Banyak fitur, aturan, data, dan pengujian integrasi sistem lengkap masih diperlukan; lihat audit.

## Android pengembangan

Workflow `Android development APK (bukan rilis game)` membangun dan memverifikasi tanda tangan APK debug dan release-uji sebagai artefak Actions bila sukses. APK release-uji memakai kunci sementara berbeda setiap build: tidak cocok untuk produksi atau upgrade berkelanjutan. Tampilan hanya pembaca data/peta; tidak ada Save Game atau kampanye. Emulator/perangkat belum diuji: runner uji tidak menyediakan KVM; lihat status pengembangan.

### Peta playtest

Peta memakai `assets/map/wilayah_47.json` yang diunggah dan SVG yang cocok. Nama dan warna wilayah berasal dari pemetaan sementara yang bisa diedit di `assets/map/pemetaan-playtest.json`, **bukan** peta atau batas kanonis. Pilih wilayah dengan sentuhan atau daftar, tampilkan nama, geser, cubit atau gunakan tombol zoom. Dua garis laut hanya kandidat visual; beberapa desa tidak berbatasan langsung dengan kota induknya. Gerak, perdagangan, pembangunan dan turn belum aktif; baca `DECISIONS.md` untuk asumsi dan keterbatasan.
