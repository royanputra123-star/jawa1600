# Audit awal dan pekerjaan tersisa

## Sumber

PDF kiriman terdiri atas 141 halaman fisik, termasuk 125 halaman naskah lama dan revisi tersisip. Seluruh halaman berhasil diekstrak sebagai teks; ini **bukan** berarti seluruh tabel/aturan sudah selesai ditranskripsi atau diverifikasi. Dokumen asli disimpan sebagai `konsep-kerajaan-jawa.pdf`, SHA-256 `465acdcd0f1397e3253435976410a6990427f394f69db370c80bc0b4ad47c84b`.

## Aset

Inventaris seluruh 136 file di `assets/`, beserta path, ukuran, hash, format, dimensi, mode dan rentang alpha, tersedia di [`inventaris-aset.csv`](inventaris-aset.csv). Pemeriksaan dilakukan pada file sebenarnya, bukan nama saja:

- 113 PNG dan 11 JPEG lolos pemeriksaan struktur gambar Pillow; 2 SVG lolos parsing XML. Ini bukan uji pemuatan di Android atau penilaian artistik menyeluruh. Sebanyak 62 PNG memiliki alpha bervariasi, 50 punya kanal alpha tetapi seluruh piksel opak, satu PNG RGB tanpa kanal alpha. JPEG opak.
- Ada 7 MP3 dan 1 MP4; file ada tetapi decoding/playback dan lisensinya belum diverifikasi. `assets/bangunan/bangunan umum/anj` dan `assets/military/a` masing-masing hanya 1 byte, bukan aset media.
- `assets/main game view/`: dua latar JPEG 2688×1512, objek/variasi PNG 2048×2048 dengan alpha, SVG layout 2576×1449 dengan lima grup interaktif. Data gambar tertanam di SVG berhasil didekode sebagai gambar. Keadaan visual, ukuran sentuh dan integrasi aplikasi belum diuji.
- `assets/map/map.svg` viewBox 1920×1080 berisi tiga path pulau dan enam ellipse pulau; ID hanya pulau. Tidak ada batas administrasi, penanda kota/desa, posisi pelabuhan, edge, atau data kepemilikan. Ikon kota/desa tersedia secara terpisah, tetapi tidak memberi koordinat atau jalur.
- Ada gambar bangunan, ikon status, komoditas, karakter, peralatan militer dan suara dengan peruntukan menurut folder/nama. Kecocokan setiap aset dengan entitas spesifik dalam roster/aturan belum diverifikasi. `infrastruktur.png` disimpan sebagai aset asli, tetapi bangunan Infrastruktur dilarang oleh revisi.
- Tidak ditemukan berkas font di repository. Tidak ada font resmi untuk dipakai; penggunaan font bawaan perangkat nantinya harus ditandai sebagai sementara.

## Penghambat peta — masukan yang dibutuhkan

Mohon sediakan SVG administratif atau tabel tepercaya yang mencakup: batas wilayah dan kerajaan, koordinat 25 kota dan 22 desa, pemilik awal dan kota induk, penanda pesisir/pelabuhan, tetangga darat dan jalur laut sah. Alternatif: berikan koordinat/penanda serta persetujuan eksplisit atas batas tambahan yang akan digambar. Revisi h. 109 secara eksplisit meminta koordinat/konfirmasi jika penanda tidak ada dan persetujuan sebelum menambah batas yang tidak dapat disimpulkan. Sampai tersedia, tidak aman mengimplementasikan perang dan navigasi geografis lengkap.

## Status implementasi

Ada modul data dan fungsi murni parsial (`src/`), bukan permainan. `test/rules.test.js` berisi unit test untuk fungsi yang sudah dibuat. Data kota/desa hanya kolom yang ditranskripsi; jangan pakai sebagai skenario lengkap.

**Belum ada** game loop, eksekusi fase, sistem save/load, event, produksi, roster keluarga, pemerintahan, UI, Android project, build APK, emulator test atau GitHub Release. Fungsi parsial tidak membuktikan integrasi antarsistem atau keseimbangan kampanye.

## Rencana lanjutan

1. Selesaikan audit rinci 141 halaman; transkripsi dan validasi roster, bangunan, item, rumus, semua event, prasyarat, chain, fase dan keputusan yang tersisa.
2. Dapatkan geometri/rute tervalidasi; petakan ID tanpa mengubah desain dan uji cakupan, keterhubungan, kepemilikan serta simetri edge.
3. Bangun model state tunggal terversi, RNG dengan seed, mekanisme fase atomik, event tertahan untuk input, save multi-slot dan pemulihan; integrasikan seluruh sistem dan uji transaksi serta seluruh efek.
4. Integrasikan layout resmi dan lima objek, peta, HUD dan panel; uji aksesibilitas/sentuh, layar portrait/landscape dan penggunaan memori.
5. Siapkan proyek Android offline dan workflow build debug/release bertanda tangan secara aman; jalankan build sesungguhnya dan uji APK pada emulator/perangkat. Workflow yang ada saat ini **hanya menjalankan unit test JavaScript**, tidak membuat APK.
6. Lakukan test unit/integrasi dan simulasi multi-seed sampai 1.212 turn; catat hasil dan isu, lalu terbitkan release GitHub hanya setelah APK benar-benar tersedia dan teruji.
