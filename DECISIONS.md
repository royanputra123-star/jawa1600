# Keputusan dan kontradiksi — audit awal, belum lengkap

Nomor halaman di sini adalah **halaman fisik PDF**, bukan nomor halaman yang dicetak di naskah lama. Sumber: [`docs/konsep-kerajaan-jawa.pdf`](docs/konsep-kerajaan-jawa.pdf). Bagian revisi mengesampingkan naskah lama bila bertentangan (h. 1). Ini bukan daftar lengkap seluruh konflik dokumen: transkripsi dan penelaahan rinci 141 halaman belum selesai.

| Pokok | Konflik / keputusan | Acuan | Status |
|---|---|---|---|
| Waktu dan akhir | Jan 1500–Des 1600, 1.212 turn; menguasai empat ibu kota bukan syarat kemenangan. Kalah: tidak punya kota legal selama lima turn atau tidak ada pewaris/wali sah setelah suksesi. | Revisi h. 13; mengesampingkan kemenangan lama | Konversi tanggal diuji; kondisi menang/kalah dan urutan turn belum dibuat. |
| Kota | Hapus ID 4, 8, 13, 18, 22, 27, 32 dan status koloni; 25 kota, 8/10/7, NPD 456, bagian raja 336,40. ID tidak dipakai ulang. Total PPR 386,40 termasuk 22 desa hanya bersifat sementara. | Revisi h. 10–12 mengganti tabel lama h. 133–134 | Tabel inti dan agregat kota diuji; profil karakter/bangunan dan administrasi belum dibuat. |
| Desa | Pertahankan 22 desa beserta induk; pajak dasar 50. Jangan menciptakan jumlah, penghasilan, rute atau pemilik baru dari bentuk peta semata. | Revisi h. 11, 109; sumber h. 134–135 §22.2.4 | Tabel inti desa dan induk diuji, data kepala/karakter belum lengkap. |
| Perpustakaan dan Akademia | Satu bangunan gabungan, satu slot, bukan dua; biaya 600 dan 1,0/turn adalah keputusan integrasi playtest, bukan klaim angka sumber. | Revisi h. 10 §1.1 | Belum diimplementasikan. |
| Infrastruktur | Dihapus dari katalog, antrean dan rumus meski asetnya ada; migrasi save lama punya aturan pengembalian tersendiri. | Revisi h. 10 §1.1 | Belum ada katalog/migrasi; file resmi tetap dipertahankan. |
| Pajak kota | Modifier aditif dan bagian raja sekali; contoh Malang 46,080 menggantikan 47,880; Batu 4,4275 bukan 4,44675. | Revisi h. 10; sumber h. 134 §22.2.2–3 | Fungsi murni diuji pada dua contoh; validasi seluruh sumber modifier dan integrasi belum dibuat. |
| Opinion dan pemberontakan | Nilai kota/keluarga individual; rata-rata hanya untuk bar. Pita risiko 100/50/30/20/10/5/1%, cooldown t+1 sampai t+18, cek lagi t+19. Desa bukan roll rakyat independen. | Revisi h. 25–26 | Fungsi peluang dan cooldown diuji; undian acak, perubahan kendali, pasukan, resolusi dan simulasi belum dibuat. |
| Event | Satu kartu naratif per turn, bukan dua; pada turn 781 hanya satu WB-01–04 yang valid dan empat kekuatan hadir secara sistemik. Pool kosong memakai Laporan Perbekalan sebagaimana revisi. | Revisi h. 37, 61–63 | Primitif undian dan fallback diuji; katalog event, prasyarat, rantai dan integrasi turn belum dibuat. |
| Transfer diplomatik | Kelipatan 0,001; biaya tidak melebihi kas, bonus terarah maksimal 6; bonus standar tidak ditumpuk dengan bonus bantuan krisis. | Revisi h. 121 §5.1 | Fungsi transfer murni untuk kasus standar diuji; bantuan krisis, prasyarat hubungan/status dan penyimpanan per penerima belum dibuat. Interpretasi sementara: transfer dengan bonus 0 tidak memulai cooldown, dan turn t+5 boleh menerima bonus lagi; frasa “sekali per 5 turn” perlu konfirmasi pemilik desain. |
| Peta dan gerak | Peta baru memiliki 47 poligon dan 90 edge darat cocok geometri, tetapi tidak memberikan nama/ID kanonis, pemilik, induk, tujuh ibu kota atau jalur laut. Jangan menebaknya. Satu edge per turn, aliansi bukan akses otomatis. | Revisi h. 109, 126; `assets/map/peta_47_wilayah.svg` dan `wilayah_47.json` | Validator peta dan primitif satu edge diuji; pemetaan identitas/pemilik dan gerak laut belum tersedia. |
| Main Game View | PDF h. 123 menyebut aset belum diterima, tetapi repository kini memiliki JPG latar, objek RGBA, dan SVG layout dengan objek terpisah. Gunakan aset tersebut, bukan gambar ulang. Nama file kantong kosong menyebut 20; instruksi pengguna dan SVG menyatakan ambang 25. | Revisi h. 123; permintaan pengguna; `main-game-view-final-layout.svg` | Ambang 25 ditetapkan untuk implementasi nantinya; integrasi interaktif dan pengecekan visual belum dibuat. |
| Kayu T4 | Sumber menyatakan 8,0 koin/turn + 800 Kayu, mencatat kemungkinan 0,8. Jangan mengganti diam-diam. | Revisi h. 141 dan sumber h. 140 | Belum diimplementasikan; perlu konfirmasi/playtest. |
| Harga placeholder | Harga Pasar/Benteng/Arena adalah placeholder playtest; jangan memperlakukannya sebagai angka final yang terverifikasi. | Sumber h. 33–34, revisi h. 141 | Belum diimplementasikan. |

## Masalah yang belum diputuskan

- Angka dan efek lain yang bertentangan dalam naskah lama masih memerlukan audit sistematis seluruh tabel, karakter dan event. Jangan menyimpulkan daftar di atas sudah lengkap.
- Identitas kota/desa tiap poligon, kepemilikan awal, pelabuhan dan edge laut harus diverifikasi; tujuh ibu kota kanonis belum terpetakan. Dokumen revisi h. 109 mensyaratkan permintaan koordinat atau persetujuan jika peta tidak cukup.
- Ketepatan visual overlay dan apakah latar sudah bersih dari objek ganda harus diuji di aplikasi yang sesungguhnya; keberadaan file bukan bukti integrasi UI.

## Lanjutan: pemetaan, militer dan Android

- Peta 47 wilayah memiliki jenis dan graf darat, tetapi tidak memiliki pemetaan identitas ke tabel kanonis. `region-mapping-template.csv` dibiarkan kosong pada kolom identitas; jenis yang sudah ada hanya label dari JSON peta. Pemetaan dan operasi yang belum diverifikasi tidak diaktifkan (revisi h. 109).
- Dalam kalkulasi perlengkapan dengan lebih banyak blok tier campuran daripada jumlah blok prajurit, sumber tidak menetapkan prioritas otomatis. Implementasi menolak input ambigu sampai pemanggil memberi alokasi yang eksplisit (sumber h. 127 dan 135).
- Android saat ini adalah pembaca data pengembangan, bukan game atau release final. Build release pengujian ditandatangani dengan kunci sementara dari workflow dan tidak boleh dianggap tanda tangan produksi.

- Sumber lama h.110 mencantumkan rute laut Surabaya–Tuban, Surabaya–Bangkalan, Denpasar–Banyuwangi, dan Semarang–Tegal. Rute-rute ini dicatat sebagai kandidat, bukan edge aktif: revisi h.109 mensyaratkan pemetaan poligon dan verifikasi daerah pesisir/pelabuhan.
- Perubahan tahunan empat kekuatan Barat dan WB-01–04 berasal dari revisi h.61. Modul baru hanya mencakup keempat event pembuka ini; 31 event lain, ultimatum, perang, dan pendaratan belum dikerjakan. State opini awal dan kas Barat tidak dibuat-buat: harus disuplai dari skenario kanonis.
- Penolakan aliansi pada turn t mensyaratkan lima turn penuh t+1…t+5 sebelum usulan ulang; awal yang diizinkan t+6. Ini mengikuti revisi h.121. Keputusan undian diterima sebagai input acak tersimpan agar tidak menghasilkan undian tersembunyi kedua. Modul ini belum terhubung ke kampanye.

## Irisan catatan diplomasi Januari 1500

- Kas tujuh kerajaan pada profil sumber lama h.112–114 dan Opinion enam kerajaan asing terhadap Singasari pada profil yang sama digunakan untuk **catatan diplomasi parsial**, bukan save kampanye. Nilai relasi arah sebaliknya, poin awal dan state kampanye lain tidak dikarang. UI menonaktifkan kemajuan turn karena sepuluh fase belum lengkap. Hadiah hanya untuk Singasari kepada enam negara di Januari 1500; bonus mengikuti interpretasi cooldown yang telah dicatat di atas.
- Format catatan ini tersendiri dan sengaja tidak kompatibel dengan save kampanye: tanggal dan setiap transaksi diverifikasi dengan merekonstruksi keadaan; ini tidak menyimpan karakter, perang, event, atau wilayah dan tidak boleh disebut kampanye tersimpan. Saldo diturunkan dari transaksi agar perubahan rusak tidak diterima sebagai saldo sah. Perlu migrasi eksplisit ketika state kampanye lengkap dibuat.
- Matriks h.124–125 memuat status kualitatif tetapi bukan Opinion numerik dua arah; catatan hanya menyimpan arah yang tersedia dalam profil. Konflik bonus bendahara +5% h.16 dan +8% h.118 belum diselesaikan; tidak ada ekonomi turn yang dijalankan.

## State terpadu parsial, bukan kampanye siap dimainkan

- Draft menyatukan data yang sudah ditranskripsi: 25 Opinion kota individual (profil h.102–106; kota terhapus tetap dihapus), 13 Opinion wangsa (h.115–119), empat pejabat dari h.16, 25 kota/22 desa, profil awal bangunan dan produksi kota h.102–106 setelah revisi h.10, dan relasi serta kas dari catatan diplomasi. Identitas poligon, pasukan, stok dan poin awal yang belum ditranskripsi dicatat `null`, bukan dianggap kosong atau nol. Kepemilikan awal kota menurut tabel bukan identitas poligon peta.
- Draft disimpan di kunci/versi baru, tervalidasi dengan pemutaran ulang seluruh keputusan yang didukung; catatan diplomasi lama tetap tidak diubah dan dapat diimpor bila draft baru belum ada. Perubahan yang belum didukung sengaja ditolak agar tidak tampak sebagai save kampanye lengkap. Perlu format dan migrasi baru ketika lebih banyak aturan aktif.
- Evaluator akhir mengikuti revisi h.13 dan menolak pemeriksaan sebelum fase 10 atau dengan suksesi belum selesai; belum dipanggil dari UI karena pemeriksaan kepemilikan, suksesi, dan semua fase belum nyata. Jangan menafsirkan unit test evaluator sebagai simulasi kampanye.
- Tambahan 58 anggota wangsa ber-ID 1071–1128 ditranskripsi dari h.119–122; hubungan kepala/pasangan/anak bukan jabatan operasional. Kelahiran, kematian dan suksesi belum diimplementasikan. Draft format v2 menambahkan roster tersebut; v1 divalidasi lalu dimigrasikan tanpa menghapus salinan lama. Pratinjau hadiah memakai fungsi transaksi yang sama sebelum konfirmasi, termasuk batas Opinion dan cooldown.
