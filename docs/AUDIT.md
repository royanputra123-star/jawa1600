# Audit awal dan pekerjaan tersisa

> Arsip audit sebelumnya. Untuk status terbaru, termasuk APK pengembangan dan modul yang telah ditambahkan, lihat [STATUS-PENGEMBANGAN.md](STATUS-PENGEMBANGAN.md). Beberapa pernyataan status di bawah bersifat historis.

## Sumber

PDF kiriman terdiri atas 141 halaman fisik, termasuk 125 halaman naskah lama dan revisi tersisip. Seluruh halaman berhasil diekstrak sebagai teks; ini **bukan** berarti seluruh tabel/aturan sudah selesai ditranskripsi atau diverifikasi. Dokumen asli disimpan sebagai `konsep-kerajaan-jawa.pdf`, SHA-256 `465acdcd0f1397e3253435976410a6990427f394f69db370c80bc0b4ad47c84b`.

## Aset

Inventaris seluruh 137 file di `assets/`, beserta path, ukuran, hash, format, dimensi, mode dan rentang alpha, tersedia di [`inventaris-aset.csv`](inventaris-aset.csv). Pemeriksaan dilakukan pada file sebenarnya, bukan nama saja:

- 113 PNG dan 11 JPEG lolos pemeriksaan struktur gambar Pillow; 2 SVG yang sekarang ada lolos parsing XML. Ini bukan uji pemuatan di Android atau penilaian artistik menyeluruh. Sebanyak 62 PNG memiliki alpha bervariasi, 50 punya kanal alpha tetapi seluruh piksel opak, satu PNG RGB tanpa kanal alpha. JPEG opak.
- Ada 7 MP3 dan 1 MP4; file ada tetapi decoding/playback dan lisensinya belum diverifikasi. `assets/bangunan/bangunan umum/anj` dan `assets/military/a` masing-masing hanya 1 byte, bukan aset media.
- `assets/main game view/`: dua latar JPEG 2688×1512, objek/variasi PNG 2048×2048 dengan alpha, SVG layout 2576×1449 dengan lima grup interaktif. Data gambar tertanam di SVG berhasil didekode sebagai gambar. Keadaan visual, ukuran sentuh dan integrasi aplikasi belum diuji.
- Peta terbaru adalah `assets/map/peta_47_wilayah.svg` dan `assets/map/wilayah_47.json`. Keduanya memiliki 47 ID geometri, 25 kota, 22 desa dan 90 edge darat simetris. Audit geometri lokal menemukan setiap poligon valid, titik pusat di dalamnya, tidak ada tumpang tindih pasangan di atas 0,01 unit², dan semua 90 edge yang terdaftar cocok dengan segmen batas; audit belum membuktikan seluruh kontur daratan tertutup secara sempurna. Berkas hanya menandai satu ibu kota, bukan tujuh yang tercantum dalam revisi. **Tidak ada nama atau ID kanonis kota/desa, pemilik, induk desa maupun edge laut**. Penanda pesisir berasal dari aturan panjang pantai aset, bukan validasi pelabuhan sah. `assets/map/map.svg` lama tidak lagi tersedia.
- Ada gambar bangunan, ikon status, komoditas, karakter, peralatan militer dan suara dengan peruntukan menurut folder/nama. Kecocokan setiap aset dengan entitas spesifik dalam roster/aturan belum diverifikasi. `infrastruktur.png` disimpan sebagai aset asli, tetapi bangunan Infrastruktur dilarang oleh revisi.
- Tidak ditemukan berkas font di repository. Tidak ada font resmi untuk dipakai; penggunaan font bawaan perangkat nantinya harus ditandai sebagai sementara.

## Penghambat peta — masukan yang dibutuhkan

Mohon sediakan tabel yang menghubungkan `region-01`…`region-47` ke 25 ID kota dan 22 ID desa kanonis, pemilik awal tiap wilayah, tujuh ibu kota, pelabuhan sah, dan edge laut yang sah. Hubungan 22 desa dengan kota induk sudah tersedia di data kanonis, tetapi belum dapat dikaitkan dengan poligon. Revisi h. 109 secara eksplisit meminta koordinat/konfirmasi jika identitas tidak dapat ditentukan. Jangan menyimpulkan nama, pemilik atau jalur laut dari urutan ID/posisi. Sampai tersedia, perang dan navigasi geografis lengkap tidak dapat divalidasi.

## Status implementasi

Ada modul data dan fungsi murni parsial (`src/`), bukan permainan. `test/rules.test.js` berisi unit test untuk fungsi yang sudah dibuat. Data kota/desa hanya kolom yang ditranskripsi; jangan pakai sebagai skenario lengkap.

**Belum ada** game loop, eksekusi fase, integrasi save/load ke state game, katalog event lengkap, produksi, roster keluarga, pemerintahan, UI, Android project, build APK, emulator test atau GitHub Release. Wadah save terversi, satu langkah gerak, undian event dan kartu cadangan baru ada sebagai modul parsial terisolasi, belum menjadi fitur game. Fungsi parsial tidak membuktikan integrasi antarsistem atau keseimbangan kampanye.

## Rencana lanjutan

1. Selesaikan audit rinci 141 halaman; transkripsi dan validasi roster, bangunan, item, rumus, semua event, prasyarat, chain, fase dan keputusan yang tersisa.
2. Hubungkan ID geometri dengan ID wilayah kanonis, validasi kepemilikan dan edge laut; uji juga cakupan kontur lengkap. Pemeriksaan geometri darat yang ada dapat diulang dengan `python -m pip install -r tools/requirements-audit.txt` lalu `python tools/audit-map.py`.
3. Bangun model state tunggal terversi, RNG dengan seed, mekanisme fase atomik, event tertahan untuk input, save multi-slot dan pemulihan; integrasikan seluruh sistem dan uji transaksi serta seluruh efek.
4. Integrasikan layout resmi dan lima objek, peta, HUD dan panel; uji aksesibilitas/sentuh, layar portrait/landscape dan penggunaan memori.
5. Siapkan proyek Android offline dan workflow build debug/release bertanda tangan secara aman; jalankan build sesungguhnya dan uji APK pada emulator/perangkat. Workflow yang ada saat ini **hanya menjalankan unit test JavaScript**, tidak membuat APK.
6. Lakukan test unit/integrasi dan simulasi multi-seed sampai 1.212 turn; catat hasil dan isu, lalu terbitkan release GitHub hanya setelah APK benar-benar tersedia dan teruji.
