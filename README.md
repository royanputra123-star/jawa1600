# Jawa 1600

Proyek game simulasi kerajaan Jawa untuk Android. **Status: belum menjadi game yang dapat dimainkan, belum ada APK atau GitHub Release.** Repository saat ini berisi aset resmi, PDF konsep, audit awal dan modul aturan parsial yang diuji secara terpisah. Jangan menganggap hasil unit test sebagai bukti bahwa kampanye atau APK berfungsi.

## Pengujian lokal

Prasyarat: Node.js 20 atau lebih baru. Tidak memerlukan instalasi paket tambahan.

```sh
npm test
```

Workflow GitHub Actions `Uji aturan parsial` menjalankan test tersebut dan audit geometri (dengan dependensi Python dalam `tools/requirements-audit.txt`); workflow build Android belum tersedia. Tidak ada instruksi instalasi APK karena belum ada APK yang dibangun.

## Dokumen

- [PDF sumber dan revisi](docs/konsep-kerajaan-jawa.pdf)
- [Audit aset, hambatan peta, status, dan rencana](docs/AUDIT.md)
- [Inventaris aset dengan dimensi, transparansi, dan hash](docs/inventaris-aset.csv)
- [Keputusan dan kontradiksi sementara](DECISIONS.md)

## Cakupan kode saat ini

Data dasar 25 kota dan 22 desa; fungsi murni kalender, Opinion, peluang/cooldown pemberontakan, rumus pajak contoh, transfer standar dan peluang diplomasi; validator peta dan satu langkah gerak; wadah save terversi; serta primitif undian event dan kartu cadangan. Ini belum dihubungkan ke game loop atau antarmuka. Banyak fitur, aturan, data, dan seluruh pengujian integrasi masih diperlukan; lihat audit.
