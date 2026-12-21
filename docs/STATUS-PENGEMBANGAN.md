# Audit dan status pengembangan

## Audit lanjutan

Branch `arena/aefe77c0-jawa1600` berakhir pada commit `6b50abac`; pekerjaan itu sudah digabung ke basis sesi ini (`66b29f6`). Aset peta dan 14 test lama dipertahankan. Semua modul lama masih primitif mandiri, bukan kampanye yang terhubung; workflow lama menguji modul dan geometri, bukan APK.

Pemeriksaan sumber pemetaan mencakup seluruh file terlacak, JSON dan layer/metadata SVG, kode, inventaris, dokumen dan teks semua 141 halaman PDF. Tidak ditemukan hubungan ID `region-01`–`region-47` dengan nama/ID wilayah kanonis. JSON berisi ID, jenis, pulau, titik pusat, pantai, satu penanda ibu kota dan tetangga; bukan nama, pemilik atau jalur laut. Tabel kota/desa PDF menyediakan nama, kepemilikan awal kota dan induk desa, tetapi tidak menghubungkannya ke ID poligon. Karena itu kedekatan/urutan tidak dipakai untuk mengarang hubungan.

[`region-mapping-template.csv`](../region-mapping-template.csv) adalah tabel audit 47 ID. Kolom jenis mengikuti label aset, bukan bukti identitas kanonis; kolom nama, ID kanonis, kerajaan, pemilik, induk, ibu kota dan pelabuhan kosong. Diperlukan pemetaan ID kota/desa kanonis ke tiap poligon, wilayah mana dari tujuh ibu kota, dan konfirmasi pasangan wilayah pesisir yang diizinkan sebagai jalur laut. Data kerajaan/pemilik awal dan induk desa dapat diambil dari tabel kanonis setelah ID diketahui; perlu keputusan bila dimaksudkan berbeda dari tabel sumber. Sumber lama §20.2.2 (halaman fisik 110) juga mencantumkan empat kandidat rute laut antarkota: Surabaya–Tuban, Surabaya–Bangkalan, Denpasar–Banyuwangi, Semarang–Tegal. Kandidat tersebut belum menjadi edge peta: identitas poligon dan status pesisir/pelabuhan harus lolos revisi h.109 terlebih dahulu.

## Selesai dan diuji pada tingkat modul

- Validasi peta dan geometri; 47 poligon dan 90 edge darat sesuai audit sebelumnya.
- Kalender, data dasar 25 kota dan 22 desa, fungsi murni pajak, opinion, risiko pemberontakan, transfer dan probabilitas diplomasi.
- Wadah penyimpanan terversi, undian deterministik, satu langkah pergerakan; kini juga kerangka sepuluh fase dengan penghentian event, validasi wilayah sebagian, rumus perlengkapan dan bengkel, aktivasi tahunan Barat dan WB-01–04 secara parsial, serta hadiah dan usulan aliansi dengan validasi prasyarat dan relasi terarah.
- Unit dan integration test terbatas termasuk event cadangan + save di tengah turn; loop 1.212 turn menggunakan handler/data uji, **bukan simulasi kampanye nyata**.

## Fondasi, bukan fitur game lengkap

- Kerangka turn memerlukan handler nyata seluruh fase; kemenangan pada test ditentukan handler uji, bukan suksesi/perang sebenarnya.
- Validasi wilayah mengunci operasi pada data belum diverifikasi; tidak ada pemetaan kanonis atau jalur laut.
- Produksi bengkel dan perhitungan ATK/DEF/damage belum terhubung ke inventaris, ekonomi, tentara, enam fase perang atau antarmuka.
- UI Android dalam pengembangan hanya pembaca data dan peta; lima panel menunjukkan status jujur. Belum ada game loop, HUD permainan, save/load kampanye atau keputusan yang dapat dimainkan. Aset ruang kerja SVG asli digunakan tanpa penggantian.

## Belum dibuat

Skenario dan state lengkap; sebagian besar sistem ekonomi/pemerintahan, karakter/suksesi/aristokrat, diplomasi, perang, sebagian besar katalog event, sebagian besar ancaman Barat, integrasi peta, save kampanye, kontrol pemain, balancing, pengujian emulator dan release final. Workflow Android menghasilkan build *development* jika berhasil; artefaknya tidak menunjukkan bahwa game telah selesai.

## Kekurangan/risiko

- Daftar event dan karakter belum ditranskripsi lengkap, sehingga simulasi sebenarnya tidak dapat dimulai dengan aman.
- Geometry audit memeriksa overlap dan segmen bersama, bukan membuktikan cakupan kontur sempurna.
- Perhitungan perlengkapan menolak alokasi tier campuran yang melebihi kapasitas blok; sumber tidak menjelaskan prioritas pengalokasian otomatis.
- Kunci release di workflow sementara/khusus pengujian, dibuat ulang setiap build; APK tidak dapat digunakan sebagai release produksi atau dijamin bisa memperbarui versi sebelumnya.
- Android belum diuji di emulator/perangkat; pengujian build/artefak tidak menggantikan uji pemasangan, sentuhan, penyimpanan, atau offline.

## Hasil build pengembangan

- GitHub Actions run `49206249979` berhasil membangun debug dan release-uji, memeriksa file aset di APK dan memverifikasi tanda tangannya. Kedua APK adalah pembaca data parsial, **bukan game lengkap**. Artefak Actions memiliki masa simpan terbatas.
- Browser Chromium pada run `49206550208` lulus pemeriksaan lima grup SVG/tombol, pemilihan wilayah dan zoom pada viewport portrait dan landscape. Ini bukan pengujian layar Android.
- Percobaan emulator pada run `49206526303` berhenti pada pemeriksaan virtualisasi sebelum emulator atau APK dijalankan karena KVM tidak tersedia. APK belum diuji pada perangkat/emulator. Workflow sekarang melaporkan emulator dilewati apabila KVM tidak tersedia.

- Build kode hingga commit `926eca1`: [run 49206859023](https://github.com/royanputra123-star/jawa1600/actions/runs/49206859023) berhasil membuat dan memverifikasi kedua APK pengembangan. Artefak `jawa1600-development-apks` dapat diunduh dari halaman run selama belum kedaluwarsa. Pada run itu emulator dilewati karena KVM tidak tersedia.

## Irisan UI diplomasi parsial (belum kampanye)

Panel Merpati dapat memulai atau memuat catatan diplomasi terpisah untuk Januari 1500, mengirim hadiah dari kas Singasari ke enam kerajaan, dan menyimpan otomatis setelah validasi. Panel kantong dan HUD mencerminkan saldo catatan; gambar kantong berubah pada 25 koin. Ini **bukan save game**: tanggal tetap, tidak ada turn, event, surat, ekonomi, perang atau kemenangan/kekalahan. Nilai awal hanya dari profil tujuh kerajaan di PDF; validasi memutar ulang transaksi dan menolak tanggal atau data rusak. Tidak ada migrasi otomatis ke save kampanye yang belum ada. Peta dan kepemilikan operasional tetap terkunci.

## State terpadu parsial berikutnya

`src/campaign-state.js` menyatukan draft data kota/desa, profil awal bangunan/produksi kota, Opinion kota/keluarga, empat pejabat dan diplomasi di satu objek, dibaca oleh Buku, Palu, Kantong, Merpati dan HUD. Keputusan hadiah mengubah objek tersebut; save draft terversi memvalidasi keadaan dengan memutar ulang keputusan. Catatan lama dapat diimpor tanpa dihapus. Isi selain yang terdaftar belum lengkap dan ditandai null. Format draft ini belum mendukung turn, event, aturan baru, save kampanye sebenarnya atau state yang berubah di luar hadiah.

`src/campaign-outcome.js` hanya evaluator aturan akhir, belum terintegrasi turn karena pemeriksaan suksesi/kepemilikan dan fase lain belum tersedia. Tidak ada tombol akhir bulan atau klaim bahwa kampanye telah tersedia.

Draft v2 menambahkan 58 anggota wangsa dari roster sumber (total 62 karakter termasuk empat pejabat) dan pratinjau jumlah/bonus hadiah sebelum konfirmasi. Draft v1 divalidasi dan dimigrasikan tanpa menghapus data lama; tindakan, pergantian bulan dan suksesi selain yang telah disebut tetap belum tersedia.

Draft v3 menghubungkan penugasan/pemanggilan diplomat di Merpati dengan objek state dan save; status juga terlihat di Buku. Efek +1 pada fase 8 dan pencegahan pemrosesan ganda diuji pada skenario terisolasi dengan fase lain berupa stub. **Efek itu belum terjadi dalam aplikasi** karena pergantian turn belum diaktifkan; status hidup/bebas awal merupakan asumsi dijelaskan di `DECISIONS.md`.

Draft v4 menambahkan 66 profil karakter sumber (32 pemimpin kota, 22 kepala desa, 12 jenderal) ke 62 yang sudah ada; total 128 ID unik. Tujuh referensi kota yang dihapus hanya metadata historis, bukan wilayah aktif. Pengangkatan, kelayakan wangsa, status hidup/penjara dan penempatan pasukan belum terhubung. Migrasi draft v3 mempertahankan keputusan misi dan hadiah.

## Draft v6: keputusan nilai awal (belum kampanye)

Keputusan pengguna menetapkan tiga poin awal Singasari masing-masing 25, empat pejabat awal hidup dan bebas, serta tujuh mantan pemimpin kota yang dihapus menjadi kandidat bebas. Nilai/status ini tersimpan pada draft, tampil di HUD/Buku/Palu, dan draft v1–v5 divalidasi serta dimigrasikan dengan replay; cadangan v5 dapat dipulihkan tanpa menghapus aslinya. Aksi poin, pengangkatan, suksesi, stok, dan turn belum tersedia. Berbagai keputusan baru lain dicatat di `DECISIONS.md` dan **belum** berarti mekanismenya sudah aktif.

## Perhitungan parsial perlengkapan dan ekonomi

Kalkulasi slot kini memakai prioritas perlengkapan T3 → T2 → T1, termasuk rincian blok aktif. Fungsi murni baru menghitung harga bertahap secara rasional tanpa membulatkan tiap turn, menghentikan operasi bangunan berprioritas rendah saat kas tidak cukup, dan memproduksi bengkel sekali per turn dari stok masukan. Perincian perlengkapan kini tersedia sebagai pratinjau di panel Peta, berdasarkan angka yang dimasukkan pengguna; bukan pasukan atau stok kampanye dan tidak disimpan. Perhitungan ekonomi terbatas menggabungkan pajak kota, penghentian bangunan dan produksi bengkel pada state masukan uji dengan uang rasional dan pencegahan proses ganda. Ia belum terhubung ke state kampanye atau UI dan belum menghitung pajak desa, produksi lain, kebutuhan, pasar, perdagangan, kewajiban lain atau utang. Data stok awal, skema dan penyimpanan kampanye penuh, seluruh ekonomi, dan sepuluh fase masih belum selesai. Tombol akhir bulan belum diaktifkan.

## Draft v7: penetapan kebijakan pajak

Panel Palu dapat menetapkan kebijakan Tinggi, Normal atau Rendah satu kali pada Januari 1500 dengan biaya 2 Legitimasi yang tercermin dalam HUD. Keputusan, kas, hadiah, misi dan pilihan bengkel tersimpan melalui replay v7; draft dan cadangan v6 tetap dapat dimigrasikan tanpa menghapus sumber. Efek pajak dan Opinion per turn belum aktif, dan konflik efek Opinion awal dicatat di `DECISIONS.md`. Fungsi ekonomi terbatas menerima kebijakan untuk tes tetapi belum terhubung ke turn kampanye; skema kampanye penuh dan Akhiri Bulan masih belum tersedia.

Panel Buku juga dapat mengonversi Kadipaten Singasari yang sah menjadi Kota Kerajaan: biaya dan perubahan status/Opinion disimpan dalam draft, dengan flag pemulihan. Flag durasi/cooldown dan dampak penerimaan bulanan belum diproses; fitur ini bukan bukti bahwa turn telah tersedia.

## Fondasi tambahan turn dan rekrutmen (parsial)

Kerangka turn menolak kartu event kosong dan handler asinkron, serta menyediakan orkestrasi yang mewajibkan sepuluh handler dan memungkinkan save saat event menunggu. Modul rekrutmen terpisah menghitung pembayaran, penantian dan kedatangan T+4 secara transaksional; snapshot dapat dibentuk dari draft v9 tanpa mengubahnya, dengan garnisun dan kendali disediakan eksplisit. Test mencakup simpan/muat event, kegagalan fase akhir dan loop 1.212 turn dengan rekrutmen/event tetapi fase lain adalah stub uji. **Ini belum merupakan turn yang bisa dimainkan**: handler kampanye lengkap, ekonomi, perdagangan, perang, katalog event, suksesi, migrasi save, serta penentuan status rekrutmen di kota yang kehilangan kendali masih belum terintegrasi. Tombol Akhiri Bulan tetap dinonaktifkan.

## Peta playtest dari unggahan

JSON yang diunggah identik dengan peta yang sudah digunakan; geometri dan file aslinya tidak diubah. Pemetaan sementara terpisah `assets/map/pemetaan-playtest.json` menghubungkan 47 poligon ke skenario, dengan warna kerajaan awal, nama yang dapat ditampilkan, pilihan wilayah di peta/daftar, dan dua kandidat jalur laut visual. Nama dan penempatan bukan klaim peta historis. Tujuh desa tidak berbatasan langsung dengan kota induknya pada pemetaan ini; detail desa menampilkan peringatan tersebut. Daftar dan peta menampilkan data draft bila tersedia tanpa mengubah save. Zoom, pinch dan pan tetap tersedia; latar laut diperbaiki saat diperbesar. Rute hanya visual, dan perdagangan, pembangunan, perang, okupasi dinamis, serta turn belum terintegrasi.

## Draft v10: inventori bengkel dan katalog bangunan (parsial)

Kotak harta menampilkan stok bengkel Malang dengan gambar barang dan memungkinkan pengurangan stok dengan konfirmasi. Stok ini sama dengan yang digunakan untuk pembelian bahan dan rencana bengkel, bukan inventori kerajaan lengkap; gambar barang lain hanyalah katalog tanpa stok. Replay v10 memvalidasi pengurangan dan mempertahankan pembelian/rekrutmen ketika draft atau cadangan v9 dimigrasi tanpa menghapus sumber. Pada pilihan kota peta tersedia gambar profil bangunan awal dan pratinjau harga bangunan umum; tombol pembangunan dinonaktifkan. Aset gambar juga disertakan dalam konfigurasi APK.

**Belum selesai:** membangun, inventori seluruh barang, produksi per turn, perdagangan dengan mitra dan diplomasi lengkap. Turn tetap dikunci karena sepuluh fase wajib, termasuk event, belum terhubung ke kampanye; gambar/pratinjau bukan klaim operasi berjalan. Pemetaan kota tetap sementara untuk playtest.

## Draft v11: konstruksi dan penjualan terbatas

Pemain dapat membangun Pasar, Benteng atau Arena pada kota Singasari dengan slot tersedia, membayar kas dan Legitimasi, dan menerima bonus Opinion sekali; penyelesaian seketika merupakan asumsi playtest yang dicatat di `DECISIONS.md`. Stok bebas besi dan batu bara di Malang dapat dijual sebesar 90% harga dasar. Kedua tindakan disimpan dan divalidasi melalui replay; migrasi draft/cadangan v10 mempertahankan keputusan lama. Riwayat kas draft direkonstruksi dari transaksi aktual, termasuk biaya rekrutmen yang benar-benar dibayar; ini bukan laporan keuangan bulanan. Bangunan baru belum beroperasi secara bulanan.

Ini bukan penyelesaian kampanye: produksi/inventori menyeluruh, pajak dan biaya turn, perdagangan antarkerajaan dan kapal, diplomasi, perang, pemberontakan, katalog event, generasi/suksesi, dan turn terpusat masih belum selesai. Tombol akhir bulan tetap terkunci. Jangan menganggap tes modul atau tindakan draft sebagai simulasi kampanye panjang.

## Pengembangan produksi kota (belum turn kampanye)

Mesin produksi berbasis konfigurasi kini menangani T1–T3, stok per kota, pekerja terbatas, konsumsi bahan sebelum hasil, kas non-negatif, bangunan rusak/nonaktif, resep senjata/zirah, dan laporan produksi. Ia dapat dipakai bersama kalkulator ekonomi terbatas dengan kas yang sama, tetapi **belum terhubung ke draft/save/turn pemain**. Pekerja, biaya, beberapa bahan dan resep meriam/amunisi adalah asumsi playtest yang dijelaskan di `DECISIONS.md`.

Uji subsistem 1, 12, 100, 781 dan 1.212 bulan memeriksa produksi, kas dan serialisasi, bukan simulasi kampanye lengkap. Diplomasi, perdagangan antarkerajaan, AI, perang, pemberontakan, event, usia dan suksesi belum berjalan sebagai kampanye, sehingga tombol turn tetap dikunci. Belum ada APK baru yang dibangun atau diuji di perangkat.

## Draft v12: gudang kota dan reservasi (parsial)

Pemain dapat membuka akun gudang kerajaan baru di kota Singasari dari daftar kota skenario, membeli/menjual besi atau batu bara memakai asumsi pasar lokal playtest, serta mencadangkan atau melepas stok untuk rencana pembangunan/perdagangan/militer. Gudang Malang menggunakan stok bengkel lama, tidak ada perpindahan stok otomatis, dan semua transaksi memakai kas yang sama. Akun gudang baru yang kosong bukan inventaris penuh kota. Reservasi dan keputusan disimpan melalui replay; migrasi v11 mempertahankan keputusan pembangunan, pembelian, rekrutmen dan penjualan serta tidak menghapus save dan cadangan lama.

Mesin produksi terisolasi kini memeriksa stok yang dicadangkan; pratinjau bengkel menggunakan stok dan kas draft, tetapi tidak menghasilkan barang atau mengubah saldo. Pemilihan wilayah pada peta sementara tidak lagi melakukan pembangunan; aksi tersebut tersedia pada daftar administratif tanpa menganggap identitas poligon terverifikasi. Produksi nyata pada turn, ekonomi bulanan, perdagangan antarkerajaan, AI, perang, pemberontakan, event, suksesi, dan save kampanye lengkap masih belum tersedia. Tombol turn tetap terkunci; tidak ada klaim pengujian kampanye 1.212 turn atau APK baru.

## Referensi event PDF dan WB-07 (parsial)

Panel Buku menyediakan katalog **referensi**, yang dapat dicari, untuk 50 krisis domestik, 12 event ekonomi, 50 aristokrat, 35 Barat, dan 8 harga (155 entri). Petikan DOM/AR berasal dari naskah lama dan dapat bertentangan dengan ATURAN REVISI; pembaca harus mengikuti revisi. Entri harga merangkum tabel §22.8: sumber belum merinci narasi dan tiga opsi, sehingga katalog tidak mengarang pilihan. ID `DOM-xx` dan `HARGA-xx` adalah ID teknis katalog, bukan nomor resmi PDF. Katalog tidak masuk pool undian dan bukan bukti event dapat dimainkan.

WB-07 audiensi Barat memiliki kandidat dan penyelesai terisolasi dengan pembatasan turn ≥782, kekuatan aktif, pilihan berdasarkan kas, clamp Opinion/pengaruh dan batas sekali; tes memeriksa undian deterministik, simpan/muat pending melalui wadah save, dan resume fase 9 tanpa undian ulang. WB-01–04 juga ditolak dari pool setelah turn 781. Ini **belum** menghubungkan event ke draft kampanye atau UI keputusan: semua kategori masih memerlukan pemicu, target, efek, antrean chain dan integrasi sistem terkait. Tombol turn tetap terkunci. Rangka save/turn yang diuji bukan simulasi kampanye lengkap.
