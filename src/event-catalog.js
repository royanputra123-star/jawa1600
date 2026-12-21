// Katalog referensi dari PDF yang disertakan; ini bukan implementasi aturan event.
// ID DOM dan HARGA adalah ID teknis lokal; nomor halaman menunjuk PDF fisik.
export const EVENT_CATALOG = Object.freeze([
 {
  "id": "DOM-01",
  "title": "Wabah Demam Merah",
  "category": "domestik",
  "pages": [
   39,
   40
  ],
  "sourceText": "Pemicu: Flag Kebersihan Buruk aktif di kota, atau Event 16 (banjir) terjadi di kota yang sama dalam\n3 turn terakhir.\nMonolog Penasihat Utama: “Tuanku, Demam Merah telah menyebar di permukiman timur. Para\ntabib melaporkan korban terus bertambah dan pasar mulai sepi. Jika penanganan terlambat,\npenyakit ini dapat mencapai ibu kota.”\nOpsi A — Karantina terbatas dan kerahkan tabib\nDampak: Kas −150; Opinion Rakyat kota +10; Legitimasi +2; produksi komoditas kota −25%\nselama 2 turn.\nLogika: Biaya tabib dan obat dibayar kas. Warga dibatasi bertemu sebagian kecil, tanpa\nmenghentikan seluruh kegiatan kota.\nOpsi B — Tutup wilayah tanpa bantuan tabib\nDampak: Kas 0; Opinion Rakyat kota −12; produksi komoditas kota −10% selama 2 turn.\nLogika: Tidak mengeluarkan kas, tetapi warga merasa ditinggalkan. Tidak ada bonus hukum atau\nbangsawan karena penutupan wilayah tidak berkaitan dengan keluarga aristokrat.\nOpsi C — Sita dana darurat keluarga bangsawan untuk tabib\nDampak: Kas +80; Supremasi Hukum −3; Opinion Aristokrat keluarga yang dananya disita −8;\nOpinion Rakyat kota +5.\nLogika: Penyitaan tanpa putusan pengadilan melanggar hukum. Dana yang disita langsung masuk\nkas dan menimbulkan kebencian keluarga yang terkena.\nChain-event: Jika memilih B, catat flag Wabah Tidak Tertangani. Setelah 2 turn, periksa apakah\nwabah masih aktif. Jika ya, Event 01 dapat muncul lagi dengan penalti Opinion −8 tambahan."
 },
 {
  "id": "DOM-02",
  "title": "Air Sumur Kota Tercemar",
  "category": "domestik",
  "pages": [
   40
  ],
  "sourceText": "Pemicu: Flag Kebersihan Buruk aktif di kota, atau Event 16 (banjir) terjadi di kota dalam 3 turn\nterakhir.\nMonolog Penasihat Utama: “Tuanku, air sumur utama berubah warna dan berbau. Anak-anak\nmulai sakit. Penduduk meminta sumber air bersih sebelum penyakit menyebar.”\nOpsi A — Perbaiki sumur dan bersihkan saluran\nDampak: Kas −90; Opinion Rakyat kota +8 (saat perbaikan selesai); Legitimasi +1; flag Kebersihan\nBuruk dihapus.\nLogika: Perbaikan aset kota dibayar saat dilaksanakan. Opinion naik setelah perbaikan selesai,\nsesuai pembangunan layanan publik.\nOpsi B — Beli air dari kota tetangga\nDampak: Kas −45; Opinion Rakyat kota +4; biaya transaksi kota +5% selama 1 turn.\nLogika: Solusi cepat, tetapi kota bergantung pada perdagangan dengan tetangga. Biaya tambahan\nmuncul pada penjualan komoditas.\nOpsi C — Paksa warga memakai sumur lama\nDampak: Kas 0; Opinion Rakyat kota −8; flag Kebersihan Buruk tetap aktif.\nLogika: Tidak ada biaya langsung, tetapi kesehatan warga memburuk dan kebersihan kota tidak\ndiperbaiki.\nChain-event: Jika memilih C, ada peluang 30% bahwa Event 01 muncul dalam 1 sampai 3 turn\nberikutnya."
 },
 {
  "id": "DOM-03",
  "title": "Gagal Panen Akibat Kekeringan",
  "category": "domestik",
  "pages": [
   40
  ],
  "sourceText": "Pemicu: Musim kering. Produksi beras atau jagung kota turun, atau stok beras dan jagung kota\nkurang dari kebutuhan 1 turn.\nEfek dasar (semua opsi): Gagal panen menaikkan harga Beras dan Jagung +30% selama 2 turn\nsesuai bagian 9.8.\nMonolog Penasihat Utama: “Tuanku, hujan tak kunjung turun. Ladang mengering dan para petani\nmemperkirakan hasil panen hanya separuh dari biasanya. Harga pangan mulai bergerak naik.”\nOpsi A — Beli pangan dari luar kerajaan\nDampak: Kas −120; Opinion Rakyat kota +7; stok pangan kota +500 unit; modifier harga gagal\npanen dihapus setelah turn pertama.\nLogika: Pasokan dari luar memenuhi kebutuhan. Harga kembali dihitung setelah stok masuk.\nOpsi B — Berikan keringanan pajak petani\nDampak: Pendapatan pajak kota −20% selama 2 turn; Opinion Rakyat kota +5; Legitimasi +1.\nLogika: Membantu petani bertahan, tetapi tidak menambah stok pangan. Kas kerajaan tidak\nberkurang langsung karena pendapatan pajak yang berkurang sudah menjadi biaya.\nOpsi C — Simpan cadangan untuk Ibu Kota\nDampak: Kas 0; Opinion Rakyat kota −10; stok pangan kota −200 unit (dipindahkan ke Ibu Kota).\nLogika: Melindungi pusat pemerintahan dengan mengorbankan kota asal. Tidak ada efek Opinion\nAristokrat karena tindakan ini tidak berkaitan dengan keluarga bangsawan.\nChain-event: Jika memilih C dan stok pangan kota tetap di bawah kebutuhan selama 2 turn, picu\nEvent 04."
 },
 {
  "id": "DOM-04",
  "title": "Antrean Beras dan Kelaparan",
  "category": "domestik",
  "pages": [
   40
  ],
  "sourceText": "Pemicu: Stok beras dan jagung kota tidak memenuhi kebutuhan selama 2 turn berturut-turut.\nMonolog Penasihat Utama: “Tuanku, antrean di gudang beras mengular sejak fajar. Warga saling\nberebut jatah dan beberapa orang jatuh pingsan. Pengawal meminta perintah sebelum kerumunan\nberubah menjadi amuk massa.”\nOpsi A — Buka cadangan beras kerajaan\nDampak: Kas −100; stok pangan kota +400 unit (diambil dari stok kerajaan); Opinion Rakyat kota\n+12; Legitimasi +2.\nLogika: Pangan dikeluarkan dari stok kerajaan. Jika stok kerajaan kurang dari 400 unit, opsi ini\ntidak tersedia.\nOpsi B — Bagi ransum hanya untuk pekerja penting\nDampak: Kas −30; stok pangan kota +150 unit (diambil dari stok kerajaan); Opinion Rakyat kota\n−4; produksi komoditas kota +10% selama 1 turn.\nLogika: Pekerja yang dijaga tetap berproduksi, tetapi pembagian yang tidak adil menimbulkan\nkekecewaan di luar kelompok tersebut.\nOpsi C — Biarkan pasar menentukan harga\nDampak: Kas 0; Opinion Rakyat kota −15; harga Beras dan Jagung +20% selama 2 turn.\nLogika: Tidak memakai kas, tetapi memperparah krisis dan memicu peluang kerusuhan.\nChain-event: Jika memilih C, 1 turn kemudian picu Event 05."
 },
 {
  "id": "DOM-05",
  "title": "Kerusuhan Gudang Beras",
  "category": "domestik",
  "pages": [
   40,
   41
  ],
  "sourceText": "Pemicu: Kelaparan aktif (Event 04 C dipilih dan krisis pangan belum selesai), dan Opinion Rakyat\nkota di bawah 40.\nMonolog Penasihat Utama: “Tuanku, massa menyerbu gudang beras milik kerajaan. Penjaga\nkewalahan. Sebagian warga hanya meminta makanan, tetapi para penghasut mulai membakar pintu\ngudang.”\nOpsi A — Bagikan pangan dan pengampunan bagi warga\nDampak: Kas −80; stok pangan kota −250 unit; Opinion Rakyat kota +8; Legitimasi +1.\nLogika: Menurunkan ketegangan tanpa hukuman massal. Pengampunan adalah keputusan raja\nyang sah dan tercatat.\nOpsi B — Kirim pengawal untuk memulihkan ketertiban\nDampak: Kas −35; Opinion Rakyat kota −5; peluang kerusuhan −10 poin persentase selama 2 turn;\nSupremasi Hukum −1.\nLogika: Kekerasan terbatas. Pengawal tidak boleh membunuh warga tanpa proses hukum.\nOpsi C — Tangkap seluruh kerumunan\nDampak: Kas −20; Opinion Rakyat kota −12; Supremasi Hukum −4; peluang kerusuhan +10 poin\npersentase selama 2 turn.\nLogika: Hukuman kolektif meningkatkan kemarahan dan merusak kepercayaan pada hukum.\nChain-event: Jika memilih C dan Opinion Rakyat kota turun hingga 20 atau kurang, kota masuk\nrentang “Membenci pemerintahan” (10–24) dengan pajak −25% dan peluang kerusuhan tinggi\nsesuai bagian 11.2."
 },
 {
  "id": "DOM-06",
  "title": "Jembatan Utama Ambruk",
  "category": "domestik",
  "pages": [
   41
  ],
  "sourceText": "Pemicu: Kota memiliki bangunan Infrastruktur yang kehilangan biaya operasional (lihat 13.7), atau\nEvent 16 (banjir besar) terjadi di kota.\nMonolog Penasihat Utama: “Tuanku, jembatan yang menghubungkan gudang dan pasar runtuh.\nGerobak tidak dapat melintas dan pedagang mulai membatalkan perjalanan.”\nOpsi A — Bangun ulang dengan bahan kerajaan\nDampak: Kas −110; Opinion Rakyat kota +3 (saat jembatan selesai); Legitimasi +1; jembatan aktif\nkembali setelah 1 turn.\nLogika: Perbaikan permanen. Opinion dari perbaikan layanan publik mengikuti rentang\npembangunan layanan publik.\nOpsi B — Bangun jembatan darurat\nDampak: Kas −45; Opinion Rakyat kota +2; biaya transaksi kota +5% selama 2 turn.\nLogika: Jalur terbuka cepat, tetapi kualitasnya rendah.\nOpsi C — Alihkan arus dagang ke jalur memutar\nDampak: Kas 0; penjualan komoditas kota −15% selama 2 turn; Opinion Rakyat kota −3.\nLogika: Menghindari biaya, tetapi aktivitas ekonomi melambat dan warga kesal.\nChain-event: Jika memilih B, setelah 3 turn lakukan pemeriksaan. Ada peluang 20% jembatan\ndarurat rusak, dan Event 06 muncul kembali dengan biaya perbaikan +25%."
 },
 {
  "id": "DOM-07",
  "title": "Kebakaran Permukiman",
  "category": "domestik",
  "pages": [
   41
  ],
  "sourceText": "Pemicu: Kota memiliki bangunan produksi khusus berbahan tungku dan kayu (Bengkel senjata,\nBengkel perhiasan, Pabrik gula, Pabrik alkohol, atau Pabrik tuak), dan terjadi pada musim kering\natau setelah Event 26.\nMonolog Penasihat Utama: “Tuanku, api menjalar dari kawasan pengrajin menuju rumah-rumah\npenduduk. Sumur terdekat tidak cukup untuk memadamkan kobaran.”\nOpsi A — Kerahkan pemadam dan dana pemulihan\nDampak: Kas −100; Opinion Rakyat kota +8; produksi komoditas kota −5% selama 1 turn.\nLogika: Mengurangi korban dan kerugian aset. Kerugian produksi tetap ada karena tungku dan\nbengkel berhenti sementara.\nOpsi B — Beri kompensasi setelah api padam\nDampak: Kas −60; Opinion Rakyat kota +4; produksi komoditas kota −10% selama 1 turn.\nLogika: Penanganan terlambat. Warga menerima bantuan setelah kerusakan terjadi.\nOpsi C — Gunakan tenaga paksa untuk memadamkan api\nDampak: Kas −10; Opinion Rakyat kota −7; Supremasi Hukum −2.\nLogika: Hemat biaya, tetapi warga dipaksa bekerja dalam bahaya dan menimbulkan kemarahan.\nChain-event: Jika memilih C, 2 turn kemudian picu Event 08."
 },
 {
  "id": "DOM-08",
  "title": "Pengungsi Kebakaran",
  "category": "domestik",
  "pages": [
   41,
   42
  ],
  "sourceText": "Pemicu: Event 07 C dipilih dan 2 turn telah berlalu.\nMonolog Penasihat Utama: “Tuanku, keluarga yang kehilangan rumah tidur di halaman kuil dan di\npasar. Pemilik tanah menolak mereka menetap, sementara penyakit dan pencurian mulai\nmeningkat.”\nOpsi A — Dirikan barak sementara sebagai aset kota\nDampak: Kas −85; Opinion Rakyat kota +7; peluang kerusuhan −5 poin persentase selama 3 turn.\nLogika: Barak sementara menampung pengungsi selama 3 turn. Barak bukan bangunan permanen\ndan tidak memakai slot bangunan umum.\nOpsi B — Berikan bantuan tunai terbatas\nDampak: Kas −50; Opinion Rakyat kota +4; harga Kayu +5% selama 1 turn.\nLogika: Bantuan fleksibel, tetapi tidak menjamin tempat tinggal. Permintaan bahan bangunan naik\nsementara.\nOpsi C — Usir pengungsi dari pusat kota\nDampak: Kas 0; Opinion Rakyat kota −10; peluang kerusuhan +5 poin persentase selama 2 turn.\nLogika: Memindahkan masalah dan memperburuk kondisi sosial.\nChain-event: Jika memilih C, pengungsi berpindah ke kota terdekat. Opinion Rakyat kota tujuan −3\ndicatat sebagai dampak pada kota tersebut."
 },
 {
  "id": "DOM-09",
  "title": "Pungutan Liar Petugas Kota",
  "category": "domestik",
  "pages": [
   42
  ],
  "sourceText": "Pemicu: Kota memiliki Pasar, atau berstatus Kota Otonom atau Ibu Kota. Opinion Rakyat kota di\nbawah 60, dan tidak ada event pungutan dalam 10 turn terakhir.\nMonolog Penasihat Utama: “Tuanku, warga melaporkan petugas gerbang meminta uang\ntambahan di luar tarif resmi. Jika dibiarkan, kepercayaan kepada mahkota akan runtuh.”\nOpsi A — Pecat dan adili petugas yang terbukti\nDampak: Kas +20 (denda sah 40, dikurangi biaya pengadilan 20); Opinion Rakyat kota +8;\nSupremasi Hukum +3.\nLogika: Denda hanya dikenakan atas pungutan yang terbukti. Uang yang dihitung adalah selisih\nbersih.\nOpsi B — Pindahkan petugas tanpa penyelidikan\nDampak: Kas 0; Opinion Rakyat kota +1; Supremasi Hukum −1.\nLogika: Meredakan keluhan, tetapi tidak mengungkap jaringan korupsi.\nOpsi C — Legalkan pungutan sebagai pajak darurat\nDampak: Kas +70; Opinion Rakyat kota −8; Legitimasi −2.\nLogika: Pungutan harus diumumkan sebagai pajak darurat dan ditampilkan sebelum disetujui.\nDukungan warga turun karena beban bertambah.\nChain-event: Jika memilih B, setelah 3 turn ada peluang 30% Event 10 muncul."
 },
 {
  "id": "DOM-10",
  "title": "Jaringan Korupsi Balai Kota",
  "category": "domestik",
  "pages": [
   42
  ],
  "sourceText": "Pemicu: Event 09 B dipilih dan 3 turn telah berlalu.\nMonolog Penasihat Utama: “Tuanku, penyelidikan baru menemukan bahwa pungutan liar di\ngerbang terhubung dengan bendahara kota. Sebagian uang mengalir ke pejabat yang lebih tinggi.”\nOpsi A — Buka pemeriksaan oleh Hakim Agung\nDampak: Kas −50; Supremasi Hukum +4; Opinion Rakyat kota +6; pejabat korup diberhentikan.\nLogika: Pemeriksaan membutuhkan biaya. Tidak ada uang sitaan yang masuk kas sebelum putusan.\nOpsi B — Tawarkan pengampunan dengan pengembalian dana\nDampak: Kas +80 (pengembalian dana yang disepakati); Opinion Rakyat kota +1; Supremasi\nHukum −1.\nLogika: Dana yang dikembalikan dicatat sebagai pengembalian, bukan sitaan. Pelaku kehilangan\njabatan dan dilarang menjabat selama 5 turn.\nOpsi C — Lindungi pejabat demi stabilitas\nDampak: Kas +100 (dana suap yang diterima istana); Opinion Rakyat kota −10; Supremasi Hukum\n−4; Legitimasi −2.\nLogika: Uang masuk kas, tetapi tindakan ini menutupi kejahatan dan merusak kepercayaan pada\nraja. Legitimasi turun karena raja melindungi pejabat yang korup.\nChain-event: Jika memilih C, 3 turn kemudian Event 11 muncul."
 },
 {
  "id": "DOM-11",
  "title": "Bukti Korupsi Bocor",
  "category": "domestik",
  "pages": [
   42,
   43
  ],
  "sourceText": "Pemicu: Event 10 C dipilih dan 3 turn telah berlalu. Kasus korupsi di Event 10 ditutupi.\nMonolog Penasihat Utama: “Tuanku, salinan catatan pembayaran telah tersebar di pasar. Rakyat\nmenyebut istana ikut menikmati uang haram. Para pejabat meminta penjelasan resmi.”\nOpsi A — Akui kesalahan dan adili pelaku\nDampak: Kas −30; Opinion Rakyat kota +10; Supremasi Hukum +3; Opinion Aristokrat keluarga\npejabat terkait −8.\nLogika: Pengakuan memulihkan kepercayaan. Keluarga pejabat yang dihukum merasa dirugikan,\nsedangkan uang suap lama tidak kembali.\nOpsi B — Salahkan juru tulis dan tutup perkara\nDampak: Kas 0; Opinion Rakyat kota −8; Supremasi Hukum −3; Legitimasi −1; pemulihan alami\nOpinion ditangguhkan selama 3 turn.\nLogika: Mengorbankan bawahan tanpa bukti memperburuk kredibilitas raja.\nOpsi C — Umumkan reformasi dan pemeriksaan menyeluruh\nDampak: Kas −70; Opinion Rakyat kota +7; Supremasi Hukum +4.\nLogika: Reformasi memerlukan biaya. Pemeriksaan lanjutan berjalan selama 2 turn dan tidak\nmenambah Opinion lagi.\nChain-event: Event ini menutup rantai korupsi. Tidak ada chain lanjutan."
 },
 {
  "id": "DOM-12",
  "title": "Protes Pajak Pasar",
  "category": "domestik",
  "pages": [
   43
  ],
  "sourceText": "Pemicu: Kota memiliki Pasar. Kebijakan Pajak Tinggi aktif, atau pungutan dagang meningkat\nkarena Event 09 C.\nMonolog Penasihat Utama: “Tuanku, perkumpulan pedagang menutup kios sebagai protes.\nMereka menyatakan tarif dan pungutan membuat usaha kecil tidak lagi menguntungkan.”\nOpsi A — Turunkan pungutan pasar\nDampak: Pendapatan pajak kota −10% selama 3 turn; Opinion Rakyat kota +6.\nLogika: Penurunan hanya berlaku pada pungutan pasar. Tidak ada efek Opinion Aristokrat, karena\npedagang tidak termasuk keluarga bangsawan.\nOpsi B — Adakan perundingan dan beri pengecualian usaha kecil\nDampak: Kas −35; Opinion Rakyat kota +4; Legitimasi +1.\nLogika: Pengecualian berlaku 2 turn untuk pedagang kecil. Pedagang besar tetap membayar.\nOpsi C — Paksa kios kembali buka\nDampak: Kas +15 (denda dari pelanggaran kontrak yang terbukti); Opinion Rakyat kota −8;\nSupremasi Hukum −2.\nLogika: Denda hanya dikenakan pada pelanggaran yang terbukti. Pemaksaan menambah\nketegangan.\nChain-event: Jika memilih C, boikot membuat penjualan komoditas kota −15% selama 2 turn."
 },
 {
  "id": "DOM-13",
  "title": "Harga Beras Melonjak",
  "category": "domestik",
  "pages": [
   43
  ],
  "sourceText": "Pemicu: Harga beras di atas 150% harga dasar (lihat 9.9), atau stok beras kota kurang dari\nkebutuhan.\nMonolog Penasihat Utama: “Tuanku, harga beras di pasar telah melampaui kemampuan keluarga\nmiskin. Pedagang menyalahkan kelangkaan, sementara warga menuduh adanya penimbunan.”\nOpsi A — Lepas cadangan beras kerajaan\nDampak: Stok beras kerajaan −300 unit; Opinion Rakyat kota +8; modifier kelangkaan beras −0,10\nselama 2 turn.\nLogika: Harus memiliki cadangan minimal 300 unit. Pasokan kembali menurunkan harga.\nOpsi B — Pengawasan pasar dan pemantauan takaran\nDampak: Kas −20; Opinion Rakyat kota +4; modifier kelangkaan beras −0,05 selama 2 turn.\nLogika: Pengawasan tidak menambah stok. Jika stok memang kurang, kelangkaan tetap ada dan\npenjualan dapat turun.\nOpsi C — Biarkan harga mengikuti pasar\nDampak: Kas 0; Opinion Rakyat kota −7.\nLogika: Tidak ada biaya, tetapi keluhan warga bertambah. Penalti Opinion −10 dari harga pangan\nyang sangat mahal (lihat 11.2) dapat berlaku jika harga tetap di atas 150% selama 3 turn.\nChain-event: Jika memilih C dan harga tetap di atas 150% selama 3 turn, Event 04 dapat terpicu."
 },
 {
  "id": "DOM-14",
  "title": "Penimbunan Pangan oleh Saudagar",
  "category": "domestik",
  "pages": [
   43
  ],
  "sourceText": "Pemicu: Harga beras atau jagung di atas 125% harga dasar, stok pasar kota turun, dan produksi\nkota sebenarnya cukup untuk kebutuhan.\nMonolog Penasihat Utama: “Tuanku, beberapa saudagar menyimpan beras di gudang pribadi\nuntuk menunggu harga naik. Rakyat menuntut tindakan, tetapi pedagang mengingatkan bahwa\ngudang mereka milik sah.”\nOpsi A — Periksa gudang dengan surat perintah\nDampak: Kas −25; Supremasi Hukum +3; Opinion Rakyat kota +6; stok beras kota +200 unit jika\npenimbunan terbukti.\nLogika: Pemeriksaan harus berdasarkan bukti. Stok hanya disita setelah putusan.\nOpsi B — Beli stok dengan harga wajar\nDampak: Kas −90; Opinion Rakyat kota +4; stok beras kota +200 unit.\nLogika: Transaksi sukarela dan tidak ada hukuman bagi pedagang. Biaya pembelian tercatat\nsebagai biaya event.\nOpsi C — Sita seluruh gudang tanpa pengadilan\nDampak: Kas +40 (hasil penjualan stok sitaan); Opinion Rakyat kota +2; Supremasi Hukum −5;\nOpinion Aristokrat keluarga pemilik gudang −8 jika keluarga itu bangsawan.\nLogika: Penjualan stok sitaan menjadi kas sekali saja. Tindakan melanggar prosedur hukum\nsehingga Supremasi Hukum turun.\nChain-event: Tidak ada chain lanjutan. Penalti Opinion Aristokrat hanya satu kali (−8), tidak\nditambah lagi."
 },
 {
  "id": "DOM-15",
  "title": "Jalur Dagang Terputus Banjir",
  "category": "domestik",
  "pages": [
   43,
   44
  ],
  "sourceText": "Pemicu: Efek Banjir atau Longsor (lihat 9.8) aktif di kota dan jalur dagang kota terhambat.\nMonolog Penasihat Utama: “Tuanku, banjir menutup jalur dagang selatan. Komoditas menumpuk\ndi gudang dan bahan kebutuhan tidak dapat masuk ke kota.”\nOpsi A — Bangun jalur darurat\nDampak: Kas −100; Opinion Rakyat kota +3 (saat jalur selesai); penjualan komoditas kota pulih\nsetelah 1 turn.\nLogika: Jalur darurat memiliki peluang rusak 10% pada hujan berikutnya. Opsi ini tidak mendapat\npenalti jalur pada banjir yang sama.\nOpsi B — Gunakan perahu dan angkutan alternatif\nDampak: Kas −55; biaya transaksi kota +5% selama 2 turn; Opinion Rakyat kota +2.\nLogika: Pengiriman tetap berjalan dengan biaya lebih tinggi.\nOpsi C — Tunggu air surut\nDampak: Kas 0; Opinion Rakyat kota −5; penjualan komoditas kota −20% selama 2 turn.\nLogika: Tidak mengeluarkan biaya, tetapi menunda pemulihan dan mengurangi pendapatan.\nChain-event: Tidak ada chain lanjutan."
 },
 {
  "id": "DOM-16",
  "title": "Banjir Menggenangi Permukiman",
  "category": "domestik",
  "pages": [
   44
  ],
  "sourceText": "Pemicu: Musim hujan dan kota tidak memiliki tanggul aset, atau flag Kebersihan Buruk aktif, atau\nflag Tanggul Lemah aktif.\nMonolog Penasihat Utama: “Tuanku, air memasuki rumah-rumah di dataran rendah. Warga\nmengungsi ke balai kota dan meminta perahu serta tempat berlindung.”\nOpsi A — Evakuasi dan sediakan tempat aman\nDampak: Kas −100; Opinion Rakyat kota +9; produksi komoditas kota −10% selama 1 turn; flag\nTempat Perlindungan Aktif (durasi 2 turn).\nLogika: Balai kota dan tempat perlindungan mengurangi korban, tetapi aktivitas kota terganggu\nsementara.\nOpsi B — Bangun tanggul darurat sebagai aset kota\nDampak: Kas −130; Opinion Rakyat kota +6 (saat tanggul selesai); flag Tanggul Diperkuat (durasi 4\nturn).\nLogika: Perlindungan jangka menengah. Tanggul bukan jaminan bebas banjir, sehingga efeknya\nhanya mengurangi penalti Opinion dari banjir berikutnya sebesar 50%.\nOpsi C — Fokus menyelamatkan gudang kerajaan\nDampak: Kas −20; Opinion Rakyat kota −8; stok komoditas kerajaan aman; rumah warga rusak.\nLogika: Melindungi aset negara dengan mengabaikan sebagian warga. Kerusakan rumah warga\ntercatat sebagai penalti Opinion.\nChain-event: Jika memilih C, Event 17 muncul 2 turn kemudian."
 },
 {
  "id": "DOM-17",
  "title": "Tuntutan Ganti Rugi Korban Banjir",
  "category": "domestik",
  "pages": [
   44
  ],
  "sourceText": "Pemicu: Event 16 C dipilih dan 2 turn telah berlalu. Rumah warga tercatat rusak.\nMonolog Penasihat Utama: “Tuanku, para korban banjir datang membawa daftar rumah dan\nsawah yang rusak. Mereka menuntut bantuan. Jika diabaikan, kepercayaan kepada mahkota akan\njatuh.”\nOpsi A — Bayar kompensasi berdasarkan kerusakan\nDampak: Kas −90; Opinion Rakyat kota +8; Legitimasi +1.\nLogika: Kompensasi hanya untuk kerusakan yang sudah diverifikasi. Jika flag Tanggul Lemah aktif,\nbiaya kompensasi bertambah 50% menjadi −135.\nOpsi B — Pembebasan pajak selama 2 turn\nDampak: Pendapatan pajak kota −15% selama 2 turn; Opinion Rakyat kota +6.\nLogika: Tidak mengeluarkan kas langsung, tetapi mengurangi pemasukan kota selama dua turn.\nOpsi C — Tolak tuntutan sebagai bencana alam\nDampak: Kas 0; Opinion Rakyat kota −9; peluang kerusuhan +5 poin persentase selama 2 turn.\nLogika: Pemerintah tidak memberi bantuan meski kerusakan sudah terverifikasi. Jika Opinion\nRakyat kota turun di bawah 25, lakukan pemeriksaan kerusuhan.\nChain-event: Rantai berakhir setelah keputusan."
 },
 {
  "id": "DOM-18",
  "title": "Tanggul Kota Retak",
  "category": "domestik",
  "pages": [
   44,
   45
  ],
  "sourceText": "Pemicu: Kota memiliki aset tanggul yang belum diperbaiki sejak banjir terakhir (Event 16 pernah\nterjadi di kota tersebut).\nMonolog Penasihat Utama: “Tuanku, retakan besar muncul pada tanggul barat. Para insinyur\nmemperingatkan bahwa satu hujan deras lagi dapat membuat tanggul jebol.”\nOpsi A — Perkuat tanggul sekarang\nDampak: Kas −85; Opinion Rakyat kota +3 (saat perbaikan selesai pada turn ini); flag Tanggul\nDiperkuat (durasi 5 turn).\nLogika: Perbaikan selesai pada turn ini. Penalti Opinion dari banjir berikutnya dikurangi 50%\nselama flag aktif.\nOpsi B — Tutup area rawan dan evakuasi\nDampak: Kas −35; Opinion Rakyat kota +2; produksi komoditas kota −10% selama 1 turn.\nLogika: Mengurangi risiko korban tanpa memperbaiki tanggul. Penutupan area membuat sebagian\nproduksi berhenti sementara.\nOpsi C — Abaikan laporan insinyur\nDampak: Kas 0; Opinion Rakyat kota −4; flag Tanggul Lemah (aktif sampai Event 16 berikutnya).\nLogika: Tidak ada biaya sekarang, tetapi risiko dicatat sebagai flag. Jika banjir berikutnya terjadi,\nkerugian bertambah.\nChain-event: Jika memilih C, ketika Event 17 berikutnya muncul, kerusakan dan biaya pemulihan\nbertambah 50%."
 },
 {
  "id": "DOM-19",
  "title": "Rumah Perawatan Kota Kekurangan Tabib",
  "category": "domestik",
  "pages": [
   45
  ],
  "sourceText": "Pemicu: Kota memiliki aset rumah perawatan kota yang kekurangan tabib atau obat, atau flag\nWabah Tidak Tertangani sedang aktif.\nMonolog Penasihat Utama: “Tuanku, rumah perawatan kota hanya memiliki satu tabib untuk\nratusan pasien. Obat-obatan menipis dan keluarga miskin mulai ditolak.”\nOpsi A — Rekrut tabib dan tambah obat\nDampak: Kas −65; Opinion Rakyat kota +7 (saat layanan dibuka); rumah perawatan aktif 4 turn\ndengan biaya tambahan 5 koin per turn (total tambahan −20).\nLogika: Tenaga dan obat dibayar sejak awal. Biaya tambahan dibayar selama layanan aktif.\nOpsi B — Berikan subsidi kepada tabib yang bekerja di kota\nDampak: Kas −40; Opinion Rakyat kota +4; flag Rumah Perawatan Aktif (durasi 2 turn).\nLogika: Tidak membangun layanan permanen. Flag mengurangi penalti Opinion dari Event 01 dan\nEvent 02 sebesar 50% selama 2 turn.\nOpsi C — Batasi layanan untuk warga yang mampu membayar\nDampak: Kas +15; Opinion Rakyat kota −8; Legitimasi −1.\nLogika: Biaya layanan masuk kas, tetapi akses warga miskin turun. Legitimasi turun karena raja\nmembiarkan layanan kesehatan dikomersialkan.\nChain-event: Jika memilih C dan terjadi wabah (Event 01), penalti Opinion Rakyat dari wabah\nbertambah −3."
 },
 {
  "id": "DOM-20",
  "title": "Serangan Hama di Sawah",
  "category": "domestik",
  "pages": [
   45
  ],
  "sourceText": "Pemicu: Musim tanam aktif, kota memiliki produksi padi atau jagung, dan tidak ada bantuan\npengendalian hama yang aktif.\nMonolog Penasihat Utama: “Tuanku, kawanan hama menyerang sawah di dataran rendah. Petani\nmeminta obat dan tenaga untuk menyelamatkan sisa tanaman.”\nOpsi A — Kirim bantuan pengendalian hama\nDampak: Kas −60; Opinion Rakyat kota +6; produksi padi atau jagung kota −10% selama 1 turn\n(bukan kehilangan penuh).\nLogika: Bantuan diberikan sebelum panen. Kehilangan dibatasi, tetapi tidak hilang sama sekali.\nOpsi B — Bebaskan pajak hasil panen\nDampak: Pendapatan pajak kota −15% selama 2 turn; Opinion Rakyat kota +4.\nLogika: Meringankan petani, tetapi tidak menghentikan hama. Produksi tetap mengikuti kondisi\ntanaman.\nOpsi C — Ambil hasil panen yang tersisa untuk gudang kerajaan\nDampak: Stok pangan kerajaan +100 unit; Opinion Rakyat kota −6; Legitimasi −1.\nLogika: Pungutan hasil panen wajib diumumkan dan ditampilkan sebelum disetujui sebagai\npungutan darurat. Warga kehilangan sebagian pangan.\nChain-event: Jika memilih B, pemulihan panen tetap bergantung pada produksi. Stok pangan tidak\nbertambah secara otomatis."
 },
 {
  "id": "DOM-21",
  "title": "Petani Menolak Menanam",
  "category": "domestik",
  "pages": [
   45,
   46
  ],
  "sourceText": "Pemicu: Kebijakan Pajak Tinggi aktif, atau harga jual Beras atau Jagung di bawah 90% harga dasar\nselama 2 turn berturut-turut.\nMonolog Penasihat Utama: “Tuanku, para petani meninggalkan cangkul mereka. Mereka menilai\nhasil panen tidak sebanding dengan pajak dan biaya benih.”\nOpsi A — Turunkan pajak pertanian\nDampak: Pendapatan pajak kota −15% selama 3 turn; Opinion Rakyat kota +7; Legitimasi +1.\nLogika: Keringanan khusus pertanian diumumkan resmi oleh raja, sehingga Legitimasi naik.\nOpsi B — Berikan benih sebagai pinjaman\nDampak: Kas −45; Opinion Rakyat kota +4; piutang 45 dicatat dan jatuh tempo 4 turn.\nLogika: Benih membantu musim tanam. Kas berkurang saat pinjaman diberikan dan bertambah\nsaat dilunasi, sesuai contoh 17.4.\nOpsi C — Paksa petani kembali bekerja\nDampak: Kas 0; Opinion Rakyat kota −10; Supremasi Hukum −2; produksi padi dan jagung kota\n−20% selama 2 turn.\nLogika: Kerja paksa menurunkan produktivitas dan menambah ketegangan.\nChain-event: Jika memilih C, peluang Event 22 “Eksodus Petani” naik sebesar 25 poin persentase\nselama 3 turn."
 },
 {
  "id": "DOM-22",
  "title": "Eksodus Petani",
  "category": "domestik",
  "pages": [
   46
  ],
  "sourceText": "Pemicu: Opinion Rakyat kota 25–39 dan Kebijakan Pajak Tinggi aktif, atau Event 21 C dipilih dalam\n5 turn terakhir.\nMonolog Penasihat Utama: “Tuanku, keluarga petani mulai meninggalkan desa menuju kota\ntetangga. Ladang terbengkalai dan pejabat khawatir pajak pertanian akan merosot.”\nOpsi A — Tawarkan lahan dan penghapusan tunggakan\nDampak: Kas −80; Opinion Rakyat kota +8; produksi padi dan jagung kota pulih 25% setelah 2\nturn.\nLogika: Tunggakan pajak yang dihapus tidak dihitung sebagai pendapatan. Efek produksi berlaku\nsetelah petani kembali menggarap lahan.\nOpsi B — Beri keamanan dan fasilitas desa\nDampak: Kas −60; Opinion Rakyat kota +5; produksi komoditas kota −10% selama 3 turn, lalu\nkembali normal.\nLogika: Membangun kepercayaan tanpa penghapusan pajak. Migrasi berhenti, tetapi produksi\npulih lebih lambat.\nOpsi C — Tutup jalan keluar desa\nDampak: Kas −15; Opinion Rakyat kota −12; Legitimasi −2; produksi komoditas kota −15% selama\n2 turn.\nLogika: Pembatasan gerak tidak memulihkan tenaga kerja dan dianggap represif. Penalti Opinion\nberat mengikuti tindakan represi.\nChain-event: Jika memilih C, peluang kerusuhan desa +10 poin persentase selama 2 turn."
 },
 {
  "id": "DOM-23",
  "title": "Gudang Penyimpanan Kerajaan Bocor",
  "category": "domestik",
  "pages": [
   46
  ],
  "sourceText": "Pemicu: Aset gudang penyimpanan kerajaan rusak atau biayanya tidak dibayar, dan stok beras\natau jagung kerajaan minimal 100 unit.\nMonolog Penasihat Utama: “Tuanku, atap gudang bocor dan sebagian beras membusuk. Kepala\ngudang meminta dana perbaikan sebelum kerugian bertambah.”\nOpsi A — Perbaiki gudang dan sortir stok\nDampak: Kas −50; kehilangan stok dibatasi 5%; Opinion Rakyat kota +2 (saat perbaikan selesai).\nLogika: Perbaikan mencegah kerusakan lanjutan. Stok yang masih baik tetap tersedia.\nOpsi B — Pindahkan pangan ke tempat simpan sewaan\nDampak: Kas −25 dan biaya penyimpanan 5 koin per turn selama 2 turn; stok aman.\nLogika: Biaya sewa dibayar untuk dua turn. Opsi ini tidak membangun gudang baru.\nOpsi C — Jual stok sebelum rusak\nDampak: Kas +30; stok beras atau jagung kerajaan −150 unit; Opinion Rakyat kota −3 jika stok kota\ndi bawah kebutuhan.\nLogika: Penjualan mencegah pembusukan, tetapi cadangan berkurang. Nilai kas mengikuti harga\npasar yang tercatat (lihat 17.7).\nChain-event: Jika memilih C, jangan picu kelaparan jika stok setelah penjualan masih memenuhi\nkebutuhan kota."
 },
 {
  "id": "DOM-24",
  "title": "Pasokan Air Musim Kemarau",
  "category": "domestik",
  "pages": [
   46
  ],
  "sourceText": "Pemicu: Event 03 terjadi di kota dalam 4 turn terakhir, dan aset sumur kota dalam kondisi buruk.\nMonolog Penasihat Utama: “Tuanku, sumur-sumur mulai surut. Petani, pengrajin, dan rumah\ntangga berebut air. Perselisihan kecil mulai terjadi di tempat pengambilan air.”\nOpsi A — Perbaiki sumur dan bangun penampungan air sebagai aset kota\nDampak: Kas −100; Opinion Rakyat kota +7 (saat aset selesai); penalti Opinion dari kekeringan\nberikutnya dikurangi 50%.\nLogika: Aset selesai setelah 1 turn dan berlaku permanen.\nOpsi B — Atur jadwal pembagian air\nDampak: Kas −15; Opinion Rakyat kota +4; produksi padi dan jagung kota −5% selama 1 turn.\nLogika: Pembagian lebih adil, tetapi membatasi jam kerja petani.\nOpsi C — Prioritaskan produksi bangunan produksi khusus\nDampak: Kas 0; Opinion Rakyat kota −8; produksi bangunan produksi khusus kota +10% selama 1\nturn.\nLogika: Bangunan produksi mendapat air lebih banyak, rumah tangga kekurangan.\nChain-event: Jika memilih C, Opinion Rakyat kota tidak mendapat pemulihan alami selama 1 turn."
 },
 {
  "id": "DOM-25",
  "title": "Tanah Longsor Menutup Jalan",
  "category": "domestik",
  "pages": [
   46,
   47
  ],
  "sourceText": "Pemicu: Hujan deras di wilayah berbukit atau di lereng yang tidak stabil. Kota memiliki jalan desa\natau Infrastruktur.\nMonolog Penasihat Utama: “Tuanku, longsor menutup jalan pegunungan. Beberapa rumah\ntertimbun, dan rombongan pedagang terjebak di sisi utara.”\nOpsi A — Kirim tim penyelamat dan buka jalan\nDampak: Kas −95; Opinion Rakyat kota +5; jalur pulih setelah 2 turn.\nLogika: Mengutamakan korban dan akses. Bantuan saat bencana diberikan sesuai skala bantuan\ndan dibayar.\nOpsi B — Buka jalur alternatif\nDampak: Kas −45; Opinion Rakyat kota +3; biaya transaksi kota +5% selama 2 turn.\nLogika: Perdagangan berjalan dengan biaya tambahan. Tidak ada korban yang diabaikan karena\njalur alternatif dipakai untuk bantuan.\nOpsi C — Tutup kawasan dan tunggu\nDampak: Kas 0; Opinion Rakyat kota −3; penjualan komoditas kota −10% selama 2 turn.\nLogika: Pilihan aman bagi pemerintah, tetapi bantuan tertunda.\nChain-event: Jika memilih C dan korban belum dievakuasi setelah 2 turn, Opinion Rakyat kota −3\ntambahan."
 },
 {
  "id": "DOM-26",
  "title": "Kebakaran Hutan dan Kabut Asap",
  "category": "domestik",
  "pages": [
   47
  ],
  "sourceText": "Pemicu: Musim kering dan pembakaran lahan tidak terkendali. Kota memiliki produksi kayu.\nMonolog Penasihat Utama: “Tuanku, api menyebar di hutan dekat desa. Asap menutupi ladang,\ndan warga mengeluhkan sesak napas. Sumber kayu kerajaan terancam.”\nOpsi A — Kerahkan pemadam dan larang pembakaran\nDampak: Kas −80; Opinion Rakyat kota +6; kehilangan stok kayu dibatasi 20%; Legitimasi +1.\nLogika: Penegakan larangan berlaku 2 turn. Larangan adalah keputusan raja yang sah dan dicatat\nsebagai tindakan pemerintahan.\nOpsi B — Buat sekat api dan evakuasi\nDampak: Kas −55; Opinion Rakyat kota +4; produksi kayu kota −10% selama 1 turn.\nLogika: Mengurangi dampak tanpa menindak penyebab.\nOpsi C — Izinkan penebangan darurat untuk sekat api\nDampak: Kas +35 (kayu darurat dijual, nilai mengikuti harga pasar yang tercatat); stok kayu\nkerajaan +100 unit; Opinion Rakyat kota −3; produksi kayu kota −10% selama 3 turn.\nLogika: Kayu dijual dan dipakai, tetapi kerusakan hutan meningkat dan produksi kayu tertekan\nselama beberapa turn.\nChain-event: Tidak ada chain lanjutan. Penurunan produksi kayu sudah tercantum pada dampak."
 },
 {
  "id": "DOM-27",
  "title": "Asap Tungku Memburuk di Kota Industri",
  "category": "domestik",
  "pages": [
   47
  ],
  "sourceText": "Pemicu: Kota memiliki minimal satu bangunan produksi khusus berbahan tungku (Bengkel senjata,\nBengkel perhiasan, Pabrik gula, Pabrik alkohol, atau Pabrik tuak) yang beroperasi penuh.\nMonolog Penasihat Utama: “Tuanku, asap tungku menutupi permukiman. Para pengrajin\nmengeluhkan penyakit pernapasan, dan warga meminta pembatasan jam produksi.”\nOpsi A — Wajibkan cerobong dan jam operasi yang aman\nDampak: Kas −70; Opinion Rakyat kota +7; produksi bangunan produksi khusus kota −5% selama\n2 turn.\nLogika: Biaya perbaikan dibayar sekarang. Pembatasan jam operasi mengurangi produksi selama\ndua turn.\nOpsi B — Pindahkan permukiman yang paling dekat\nDampak: Kas −90; Opinion Rakyat kota +3; produksi komoditas kota −5% selama 1 turn.\nLogika: Mengurangi paparan asap, tetapi memindahkan beban kepada warga dan mengganggu\nkerja mereka.\nOpsi C — Biarkan industri beroperasi penuh\nDampak: Kas +30 (pajak dari keuntungan industri); Opinion Rakyat kota −8; Opinion Aristokrat\nkeluarga pemilik industri +4 jika pemilik adalah keluarga aristokrat; Opinion Rakyat kota −3 per\nturn selama 2 turn.\nLogika: Keuntungan industri naik sementara, tetapi kesehatan warga memburuk. Penalti per turn\nmengikuti aturan kerugian berkala.\nChain-event: Tidak ada chain lanjutan."
 },
 {
  "id": "DOM-28",
  "title": "Keluhan Upah Pengrajin",
  "category": "domestik",
  "pages": [
   47,
   48
  ],
  "sourceText": "Pemicu: Harga beras atau jagung di atas 125% harga dasar, atau bangunan produksi khusus\npengolahan aktif dan upah pekerja tertinggal dari harga pangan.\nMonolog Penasihat Utama: “Tuanku, para pengrajin mengeluhkan upah yang tidak cukup untuk\nmembeli makanan. Mereka mengancam berhenti bekerja jika pemilik usaha tidak mau berunding.”\nOpsi A — Tetapkan ketetapan upah sementara\nDampak: Kas −50 sebagai subsidi upah (total); Opinion Rakyat kota +6; Opinion Aristokrat\nkeluarga pemilik usaha −3 jika pemilik adalah keluarga aristokrat; berlaku 3 turn.\nLogika: Subsidi dibayar kerajaan; pengusaha tetap membayar upah dasar. Pengusaha yang\nbangsawan merasa dibatasi.\nOpsi B — Fasilitasi perundingan pekerja dan pemilik usaha\nDampak: Kas −15; Opinion Rakyat kota +3; Legitimasi +1; produksi tidak terganggu jika\nkesepakatan tercapai.\nLogika: Kesepakatan bersifat sukarela dan dicatat selama 3 turn.\nOpsi C — Larangan berhenti kerja dan kerahkan penjaga\nDampak: Kas −20; Opinion Rakyat kota −9; Supremasi Hukum −2; produksi kota −10% selama 1\nturn.\nLogika: Pembatasan berhenti kerja menimbulkan ketegangan dan tidak menyelesaikan masalah\nupah.\nChain-event: Jika memilih C, Event 28 dapat muncul kembali dengan peluang +20 poin persentase\nselama 2 turn."
 },
 {
  "id": "DOM-29",
  "title": "Kekurangan Juru Tulis dan Pencatatan Pajak",
  "category": "domestik",
  "pages": [
   48
  ],
  "sourceText": "Pemicu: Pajak final kota turun selama 3 turn berturut-turut tanpa penyebab yang jelas, dan kota\ntidak memiliki Perpustakaan.\nMonolog Penasihat Utama: “Tuanku, catatan pajak kota tidak lagi lengkap. Juru tulis tua telah\nwafat, dan tidak ada yang mampu menyalin catatan lama. Para pemungut pajak mulai menghitung\ndengan ingatan mereka.”\nOpsi A — Bangun Perpustakaan di kota\nDampak: Kas −300 (harga Perpustakaan); Legitimasi +1; biaya operasional 0,6 per turn;\nPerpustakaan menghasilkan satu kandidat tenaga ahli setiap 15 turn.\nLogika: Investasi jangka panjang. Perpustakaan menghasilkan tenaga ahli, bukan sekolah umum,\nsehingga tidak memberi Opinion Rakyat langsung.\nOpsi B — Kirim juru tulis kerajaan membantu pencatatan\nDampak: Kas −45; Opinion Rakyat kota +3; pendapatan pajak kota +5% selama 3 turn.\nLogika: Pencatatan menjadi lebih tertib dan pendapatan pajak naik sementara. Juru tulis yang\ndikirim tidak menjadi pejabat tetap.\nOpsi C — Biarkan pemungut pajak bekerja seperti biasa\nDampak: Kas 0; Opinion Rakyat kota −3; Supremasi Hukum −1; pendapatan pajak kota −5% selama\n3 turn.\nLogika: Tidak mengeluarkan kas, tetapi pencatatan yang salah mengurangi penerimaan dan\nmenimbulkan ketidakpercayaan.\nChain-event: Tidak ada chain lanjutan."
 },
 {
  "id": "DOM-30",
  "title": "Pasar Kota Terbakar",
  "category": "domestik",
  "pages": [
   48
  ],
  "sourceText": "Pemicu: Kota memiliki Pasar, dan kebakaran terjadi di kawasan pasar.\nMonolog Penasihat Utama: “Tuanku, api melahap deretan kios di pasar utama. Pedagang\nkehilangan barang dagangan dan pasokan harian kota terancam terganggu.”\nOpsi A — Bangun kembali kios dengan dana kerajaan\nDampak: Kas −120; Opinion Rakyat kota +3 (saat pembangunan ulang selesai); Pasar tidak aktif 1\nturn lalu pulih.\nLogika: Kerajaan menanggung pembangunan ulang. Pasar tidak aktif selama satu turn, sehingga\nbonus pajak dan biaya transaksi kembali setelah pemulihan.\nOpsi B — Beri pinjaman kepada pedagang\nDampak: Kas −70; Opinion Rakyat kota +4; piutang 70 dicatat dan jatuh tempo 4 turn; Pasar pulih\n1 turn.\nLogika: Pinjaman harus dikembalikan dan tidak dihitung sebagai pengeluaran permanen.\nPemulihan Pasar sama dengan opsi A.\nOpsi C — Pindahkan pasar ke alun-alun sementara\nDampak: Kas −35; Opinion Rakyat kota +2; biaya transaksi kota +5% selama 2 turn.\nLogika: Aktivitas pasar tetap berlangsung dengan kapasitas lebih rendah. Biaya tambahan muncul\ndalam penjualan.\nChain-event: Jika memilih B, pembayaran pinjaman dicatat dan jatuh tempo 4 turn. Pelunasan\ntepat waktu memberi Opinion Aristokrat +2 hanya jika pedagang adalah keluarga aristokrat."
 },
 {
  "id": "DOM-31",
  "title": "Pedagang Kecil Terdesak Monopoli",
  "category": "domestik",
  "pages": [
   48,
   49
  ],
  "sourceText": "Pemicu: Satu keluarga aristokrat memegang hak monopoli atas komoditas penting (flag Monopoli\naktif), dan Opinion Rakyat kota di bawah 60.\nMonolog Penasihat Utama: “Tuanku, pedagang kecil mengeluh tidak dapat bersaing dengan\npemegang monopoli. Harga barang naik dan kios-kios kecil mulai tutup.”\nOpsi A — Cabut monopoli dan buka persaingan\nDampak: Kas −20 (biaya transisi); Opinion Rakyat kota +8; Opinion Aristokrat keluarga pemegang\nmonopoli −10.\nLogika: Persaingan dibuka dan tidak ada pendapatan monopoli. Pencabutan hak istimewa yang sah\nmenurunkan Opinion keluarga tersebut.\nOpsi B — Wajibkan pasokan minimum ke pasar\nDampak: Kas −30; Opinion Rakyat kota +5; penjualan komoditas kota +10% selama 3 turn; Opinion\nAristokrat keluarga pemegang monopoli −4.\nLogika: Monopoli tetap ada, tetapi pemegangnya wajib memasok pasar. Harga tetap mengikuti\nmekanisme pasar.\nOpsi C — Pertahankan monopoli demi pemasukan\nDampak: Kas +60 (royalti sekali); Opinion Aristokrat keluarga pemegang monopoli +6; Opinion\nRakyat kota −7.\nLogika: Royalti masuk kas sekali saja. Harga barang tidak boleh ditetapkan sewenang-wenang, dan\nkeluhan pedagang kecil tetap berjalan.\nChain-event: Tidak ada chain lanjutan. Harga tetap mengikuti modifier permintaan atau\nkelangkaan."
 },
 {
  "id": "DOM-32",
  "title": "Keluhan Beratnya Pungutan Tempat Tinggal",
  "category": "domestik",
  "pages": [
   49
  ],
  "sourceText": "Pemicu: Kebijakan Pajak Tinggi aktif dan Opinion Rakyat kota 25–49.\nMonolog Penasihat Utama: “Tuanku, keluarga sederhana mengeluhkan pungutan tempat tinggal\nyang meningkat. Banyak warga menunggak dan meminta peninjauan ulang.”\nOpsi A — Beri keringanan bagi rumah berpenghasilan rendah\nDampak: Pendapatan pajak kota −10% selama 3 turn; Opinion Rakyat kota +7; Legitimasi +1.\nLogika: Pengecualian hanya untuk rumah kategori rendah. Keputusan raja diumumkan secara\nresmi.\nOpsi B — Cicil tunggakan tanpa denda\nDampak: Kas 0 (penerimaan tunggakan tertunda 2 turn); Opinion Rakyat kota +4.\nLogika: Pajak pokok tetap dibayar, tetapi jadwal diperpanjang. Tidak ada denda tambahan.\nOpsi C — Sita aset penunggak tanpa seleksi\nDampak: Kas +50 (nilai sitaan); Opinion Rakyat kota −10; Supremasi Hukum −3; Opinion\nAristokrat keluarga yang asetnya disita −8 per aset jika keluarga tersebut aristokrat.\nLogika: Penyitaan massal tidak membedakan ketidakmampuan dan penghindaran pajak sehingga\nmelanggar prinsip keadilan hukum.\nChain-event: Jika memilih C, jangan tambahkan pungutan baru di luar hasil sitaan."
 },
 {
  "id": "DOM-33",
  "title": "Sengketa Batas Lahan Warga",
  "category": "domestik",
  "pages": [
   49
  ],
  "sourceText": "Pemicu: Peta lahan tidak jelas atau batas lahan antardesa belum ditetapkan. Dua desa di kota yang\nsama bersengketa.\nMonolog Penasihat Utama: “Tuanku, dua desa berselisih mengenai batas sawah dan saluran air.\nKedua pihak membawa saksi dan mengancam menyelesaikan masalah dengan senjata.”\nOpsi A — Kirim juru ukur dan putuskan berdasarkan bukti\nDampak: Kas −35; Supremasi Hukum +3; Opinion Rakyat kota +5.\nLogika: Putusan mengikat setelah pemeriksaan batas dan saksi. Desa yang kalah tetap mendapat\nhak untuk menyampaikan keberatan.\nOpsi B — Bagi hasil lahan sementara\nDampak: Kas 0; Opinion Rakyat desa yang bersengketa +2 (masing-masing); produksi padi dan\njagung kota −5% selama 1 turn.\nLogika: Kompromi sementara sampai pengukuran selesai. Efek produksi berasal dari lahan yang\nterbagi.\nOpsi C — Berikan lahan kepada desa yang membayar pajak lebih besar\nDampak: Kas +20 (biaya perizinan lahan); Opinion Rakyat desa pemenang +2; Opinion Rakyat desa\nyang kalah −9; Supremasi Hukum −2.\nLogika: Keputusan fiskal mengabaikan bukti kepemilikan, sehingga keadilan hukum turun.\nChain-event: Jika memilih B, sengketa harus diperiksa ulang dalam 2 turn. Jika tidak, konflik\nberulang dan Event 33 dapat muncul kembali."
 },
 {
  "id": "DOM-34",
  "title": "Kepala Desa Menjual Tanah Warga",
  "category": "domestik",
  "pages": [
   49,
   50
  ],
  "sourceText": "Pemicu: Keluhan pemilik tanah tercatat, dan kota pernah mengalami Event 10 atau Event 11\ndengan pejabat desa yang sama.\nMonolog Penasihat Utama: “Tuanku, kepala desa diduga menjual tanah milik keluarga yang\nsedang pergi bekerja. Dokumen kerajaan dipalsukan dan pembeli mengaku telah membayar.”\nOpsi A — Adili pejabat dan pulihkan hak pemilik\nDampak: Kas −25; Supremasi Hukum +4; Opinion Rakyat kota +8; pejabat diberhentikan.\nLogika: Tanah dikembalikan setelah bukti pemalsuan sah. Pemilik tanah mendapat kembali\nhaknya.\nOpsi B — Kompensasi pemilik dari kas kerajaan\nDampak: Kas −70; Opinion Rakyat kota +5; Supremasi Hukum +1; pembeli mempertahankan\ntanah.\nLogika: Pemerintah membayar kompensasi dan menuntut pejabat secara terpisah. Keadilan hukum\nsebagian terpenuhi.\nOpsi C — Biarkan transaksi demi pemasukan daerah\nDampak: Kas +40 (biaya pencatatan transaksi); Opinion Rakyat kota −10; Supremasi Hukum −4.\nLogika: Biaya pencatatan masuk kas, tetapi hak warga diabaikan dan dokumen palsu dibiarkan.\nChain-event: Jika memilih C, Opinion Rakyat kota tidak pulih secara alami selama 2 turn."
 },
 {
  "id": "DOM-35",
  "title": "Kota Tidak Memiliki Tempat Perlindungan",
  "category": "domestik",
  "pages": [
   50
  ],
  "sourceText": "Pemicu: Kota pernah terkena Event 15 atau Event 16, dan tidak ada flag Tempat Perlindungan\nAktif. Kota memiliki balai kota atau Benteng.\nMonolog Penasihat Utama: “Tuanku, saat banjir terakhir warga berdesakan di balai kecil. Kepala\nkota meminta tempat perlindungan yang dapat menampung keluarga dan persediaan darurat.”\nOpsi A — Siapkan balai kota sebagai tempat perlindungan\nDampak: Kas −90; Opinion Rakyat kota +4 (saat persiapan selesai); flag Tempat Perlindungan Aktif\n(tanpa batas waktu, selama balai kota tetap disiapkan).\nLogika: Balai kota yang sudah ada diperbaiki dan dilengkapi. Penalti Opinion dari bencana\nberikutnya dikurangi 25%.\nOpsi B — Gunakan Benteng dan gudang yang sudah ada\nDampak: Kas −20; Opinion Rakyat kota +3; flag Tempat Perlindungan Aktif (durasi 2 turn).\nLogika: Solusi sementara dengan kapasitas terbatas. Opsi ini hanya tersedia jika kota memiliki\nBenteng.\nOpsi C — Tidak menyediakan tempat perlindungan\nDampak: Kas 0; Opinion Rakyat kota −4; flag Tanpa Perlindungan (penalti Opinion bencana\nberikutnya +25%).\nLogika: Tidak ada biaya, tetapi kerugian pada bencana berikutnya meningkat.\nChain-event: Jika flag Tempat Perlindungan Aktif berlaku, kurangi penalti Opinion dari bencana\nberikutnya sebesar 25%."
 },
 {
  "id": "DOM-36",
  "title": "Kekurangan Petugas Kebersihan",
  "category": "domestik",
  "pages": [
   50
  ],
  "sourceText": "Pemicu: Flag Kebersihan Buruk aktif di kota, dengan sampah menumpuk di saluran dan jalan.\nMonolog Penasihat Utama: “Tuanku, saluran dan jalan dipenuhi sampah. Warga mengeluhkan bau\ndan lalat, sementara petugas kebersihan tidak menerima upah tepat waktu.”\nOpsi A — Rekrut petugas dan bayar upah\nDampak: Kas −50; Opinion Rakyat kota +6; flag Kebersihan Buruk dihapus; biaya operasional\ntambahan 4 koin per turn selama 4 turn.\nLogika: Biaya tenaga kebersihan dibayar sejak awal dan selama masa kerja. Kota kembali bersih\nsetelah pekerjaan selesai.\nOpsi B — Adakan kerja bakti berbayar\nDampak: Kas −25; Opinion Rakyat kota +4; flag Kebersihan Buruk dihapus.\nLogika: Warga dibayar untuk kegiatan kebersihan. Tidak ada biaya tenaga tetap, tetapi kebersihan\nhanya bertahan sebentar jika tidak dirawat.\nOpsi C — Wajibkan kerja bakti tanpa upah\nDampak: Kas 0; Opinion Rakyat kota −5; Supremasi Hukum −1; flag Kebersihan Buruk tetap aktif.\nLogika: Kerja wajib tanpa kompensasi dianggap beban tidak adil dan tidak menyelesaikan masalah.\nChain-event: Jika flag Kebersihan Buruk masih aktif setelah 2 turn, peluang Event 01 naik 10 poin\npersentase."
 },
 {
  "id": "DOM-37",
  "title": "Saluran Pembuangan Tersumbat",
  "category": "domestik",
  "pages": [
   50,
   51
  ],
  "sourceText": "Pemicu: Aset saluran pembuangan kota tidak dirawat, atau sampah menumpuk di saluran sehingga\nair kotor meluap ke jalan.\nMonolog Penasihat Utama: “Tuanku, saluran pembuangan tersumbat dan air kotor meluap ke\njalan. Jika hujan turun, permukiman rendah dapat terendam.”\nOpsi A — Bersihkan dan perbesar saluran\nDampak: Kas −65; Opinion Rakyat kota +6 (saat pekerjaan selesai); flag Saluran Diperbaiki (durasi\n3 turn) yang mengurangi penalti Opinion Event 16 sebesar 25%.\nLogika: Perbaikan selesai setelah 1 turn. Penurunan penalti banjir berlaku selama saluran tetap\nberfungsi.\nOpsi B — Bersihkan titik paling kritis\nDampak: Kas −30; Opinion Rakyat kota +3; flag Saluran Diperbaiki (durasi 1 turn).\nLogika: Penanganan terbatas. Titik lain tetap tersumbat.\nOpsi C — Kenakan denda kepada warga yang membuang sampah\nDampak: Kas +15 (denda hanya dari pelaku yang terbukti); Opinion Rakyat kota −3; Supremasi\nHukum +1 jika bukti pelanggaran jelas.\nLogika: Denda hanya kepada pelaku yang terbukti, bukan pungutan umum. Jika bukti tidak jelas,\nSupremasi Hukum tidak bertambah dan Opinion tetap turun.\nChain-event: Jika memilih C dan flag Kebersihan Buruk belum dihapus, event ini tidak menghapus\nflag tersebut."
 },
 {
  "id": "DOM-38",
  "title": "Jalan Desa Rusak Parah",
  "category": "domestik",
  "pages": [
   51
  ],
  "sourceText": "Pemicu: Aset jalan desa rusak dan hasil tani desa tidak dapat dibawa ke pasar dengan lancar.\nMonolog Penasihat Utama: “Tuanku, jalan menuju desa pertanian berubah menjadi lumpur.\nGerobak sulit membawa hasil panen ke pasar, dan sebagian hasil mulai membusuk.”\nOpsi A — Perbaiki seluruh jalan utama\nDampak: Kas −95; Opinion Rakyat kota +3 (saat jalan selesai); biaya transaksi kota −5% selama 3\nturn.\nLogika: Pekerjaan selesai setelah 1 turn. Penurunan biaya transaksi mencerminkan jalan yang lebih\nlancar.\nOpsi B — Perbaiki titik yang paling rusak\nDampak: Kas −45; Opinion Rakyat kota +2; penjualan komoditas kota +5% selama 2 turn.\nLogika: Perbaikan parsial. Sebagian jalan tetap sulit dilewati.\nOpsi C — Alihkan dana perbaikan untuk keperluan lain\nDampak: Kas +30 (anggaran perbaikan tidak dibelanjakan); Opinion Rakyat kota −6; penjualan\nkomoditas kota −10% selama 2 turn.\nLogika: Wilayah desa menanggung kerugian ekonomi sebagai harga dari hemat kas.\nChain-event: Jika memilih C, produksi yang sudah dipanen tidak berkurang. Hanya unit yang\nterjual yang turun."
 },
 {
  "id": "DOM-39",
  "title": "Permukiman Padat dan Pendatang",
  "category": "domestik",
  "pages": [
   51
  ],
  "sourceText": "Pemicu: Opinion Rakyat kota 70 atau lebih selama 3 turn (kota menarik pendatang), dan kota\nmemiliki Pasar atau Kastil.\nMonolog Penasihat Utama: “Tuanku, pendatang memenuhi gang-gang sempit dan rumah dibagi\nmenjadi ruang kecil. Kebakaran dan penyakit akan lebih mudah menyebar.”\nOpsi A — Bangun kawasan hunian baru sebagai aset kota\nDampak: Kas −120; Opinion Rakyat kota +5 (saat selesai); produksi komoditas kota +5% selama 3\nturn.\nLogika: Solusi jangka panjang. Tenaga pendatang yang tertampung meningkatkan produksi, meski\ntidak ada slot bangunan baru.\nOpsi B — Perbaiki sanitasi dan perluas gang\nDampak: Kas −65; Opinion Rakyat kota +5; peluang Event 01 dan Event 07 −10 poin persentase\nselama 3 turn.\nLogika: Tidak menambah tempat tinggal, tetapi menekan peluang wabah dan kebakaran.\nOpsi C — Batasi pendatang tanpa menyediakan alternatif\nDampak: Kas −10; Opinion Rakyat kota −7; produksi komoditas kota −5% selama 2 turn.\nLogika: Pembatasan mengurangi tekanan sementara, tetapi merugikan ekonomi dan menimbulkan\nketidakpuasan.\nChain-event: Jika memilih C, jangan menghapus penduduk. Produksi berkurang sementara sesuai\nefek."
 },
 {
  "id": "DOM-40",
  "title": "Perselisihan Pendatang dan Warga Setempat",
  "category": "domestik",
  "pages": [
   51
  ],
  "sourceText": "Pemicu: Event 39 terjadi di kota dalam 5 turn terakhir, atau Opinion Rakyat kota 25–49.\nPenyebabnya kelangkaan pekerjaan dan tempat tinggal, bukan identitas kelompok.\nMonolog Penasihat Utama: “Tuanku, perselisihan terjadi karena tempat tinggal dan pekerjaan\nterbatas. Kedua kelompok saling menyalahkan, sementara provokator menyebarkan kabar palsu.”\nOpsi A — Bentuk mediasi dan aturan akses yang adil\nDampak: Kas −25; Opinion Rakyat kota +6; Legitimasi +1; peluang kerusuhan −10 poin persentase\nselama 3 turn.\nLogika: Aturan berlaku setara bagi semua warga. Legitimasi naik karena raja menetapkan aturan\nyang sah.\nOpsi B — Buka pekerjaan perbaikan dengan upah\nDampak: Kas −60; Opinion Rakyat kota +5; produksi komoditas kota +5% selama 2 turn.\nLogika: Pekerjaan perbaikan jalan, jembatan, atau aset kota dibagikan berdasarkan kebutuhan dan\nkemampuan. Upah dibayar kas.\nOpsi C — Hukum satu kelompok secara kolektif\nDampak: Kas 0; Opinion Rakyat kota −12; Supremasi Hukum −4; peluang Event 40 muncul kembali\n+20 poin persentase selama 3 turn.\nLogika: Hukuman kolektif tanpa bukti dilarang dan memicu ketegangan.\nChain-event: Jika memilih C, event konflik dapat muncul kembali dengan peluang tambahan 20\npoin persentase selama 3 turn."
 },
 {
  "id": "DOM-41",
  "title": "Kabar Palsu tentang Kerajaan",
  "category": "domestik",
  "pages": [
   51,
   52
  ],
  "sourceText": "Pemicu: Kebijakan Pajak Tinggi aktif, atau Event 21 C dipilih dalam 5 turn terakhir, dan Opinion\nRakyat kota di bawah 60.\nMonolog Penasihat Utama: “Tuanku, kabar bahwa kerajaan akan menyita seluruh hasil panen\nmenyebar di pasar. Meski tidak benar, warga mulai menyimpan pangan dan menolak membayar\npungutan.”\nOpsi A — Sampaikan pengumuman terbuka dengan bukti\nDampak: Kas −15; Opinion Rakyat kota +6; Legitimasi +2; flag Rumor Aktif dihapus.\nLogika: Informasi harus benar dan dapat diverifikasi. Pengumuman yang jelas menghapus rumor.\nOpsi B — Kirim pejabat menjelaskan ke desa\nDampak: Kas −30; Opinion Rakyat kota +4; flag Rumor Aktif dihapus setelah 1 turn.\nLogika: Komunikasi langsung memerlukan biaya perjalanan. Rumor berkurang setelah pejabat\nsampai ke desa.\nOpsi C — Tangkap penyebar rumor tanpa penyelidikan\nDampak: Kas −10; Opinion Rakyat kota −7; Supremasi Hukum −3; flag Rumor Aktif tetap aktif.\nLogika: Penindakan tanpa bukti membuat rumor semakin dipercaya.\nChain-event: Jika memilih C, setelah 2 turn Event 50 dapat muncul jika flag Rumor Aktif masih\naktif."
 },
 {
  "id": "DOM-42",
  "title": "Petisi Menuntut Perwakilan Warga",
  "category": "domestik",
  "pages": [
   52
  ],
  "sourceText": "Pemicu: Opinion Rakyat kota 25–49 selama 2 turn, atau warga merasa keputusan kota tidak\ndidengar.\nMonolog Penasihat Utama: “Tuanku, para kepala kampung membawa petisi agar warga dilibatkan\ndalam keputusan pungutan, jalan, dan penyimpanan pangan. Mereka tidak menuntut takhta, hanya\nsaluran untuk menyampaikan keluhan.”\nOpsi A — Bentuk dewan kota sebagai penasihat\nDampak: Kas −40; Opinion Rakyat kota +8; Legitimasi +2.\nLogika: Dewan bersifat penasihat dan tidak mengambil alih kekuasaan raja. Keputusan lokal\ndimintakan pertimbangan dewan.\nOpsi B — Adakan pertemuan warga setiap 2 turn\nDampak: Kas −20; Opinion Rakyat kota +5; Legitimasi +1 selama 3 turn.\nLogika: Forum konsultasi berkala tanpa lembaga permanen.\nOpsi C — Tolak petisi dan larang pertemuan\nDampak: Kas 0; Opinion Rakyat kota −9; Legitimasi −2.\nLogika: Penolakan mempersempit ruang keluhan dan meningkatkan ketegangan.\nChain-event: Jika memilih A atau B, event petisi yang sama tidak muncul selama 6 turn."
 },
 {
  "id": "DOM-43",
  "title": "Mogok Pasar dan Penutupan Kios",
  "category": "domestik",
  "pages": [
   52
  ],
  "sourceText": "Pemicu: Event 12 tidak diselesaikan dalam 2 turn, atau pungutan pasar yang tinggi masih berlaku.\nMonolog Penasihat Utama: “Tuanku, seluruh kios di pasar utama tutup. Pedagang menyatakan\nmereka tidak akan berdagang sampai tuntutan mereka didengar. Warga mulai kesulitan membeli\nkebutuhan.”\nOpsi A — Buka perundingan dan cabut pungutan yang bermasalah\nDampak: Pendapatan pajak kota −10% selama 2 turn; Opinion Rakyat kota +7; Opinion Aristokrat\nkeluarga yang memegang izin pungutan pasar +4 jika ada.\nLogika: Perjanjian berlaku 2 turn dan mengakhiri boikot. Efek Opinion Aristokrat hanya berlaku\njika keluarga tersebut benar-benar memegang izin pungutan.\nOpsi B — Beri izin pasar alternatif sementara\nDampak: Kas −35; Opinion Rakyat kota +3; penjualan komoditas kota pulih 50% selama 1 turn.\nLogika: Pasar alternatif mengurangi dampak boikot.\nOpsi C — Tutup pasar dan sita kios yang melanggar\nDampak: Kas +40 (nilai sitaan kios yang melanggar kontrak terbukti); Opinion Rakyat kota −12;\nSupremasi Hukum −3; penjualan komoditas kota −20% selama 2 turn.\nLogika: Penyitaan hanya sah jika ada pelanggaran yang terbukti. Jika tidak terbukti, penalti\nSupremasi Hukum tetap berlaku.\nChain-event: Jika memilih C, rantai konflik berakhir setelah 2 turn, tetapi pendapatan pasar\nberkurang selama penutupan."
 },
 {
  "id": "DOM-44",
  "title": "Kota Otonom Menuntut Kewenangan Lebih Luas",
  "category": "domestik",
  "pages": [
   52,
   53
  ],
  "sourceText": "Pemicu: Kota berstatus Kota Otonom dengan Opinion Rakyat di bawah 50.\nMonolog Penasihat Utama: “Tuanku, dewan kota meminta kewenangan mengatur sebagian\npungutan dan pembangunan. Mereka mengingatkan bahwa kota telah membiayai banyak\nkebutuhan sendiri.”\nOpsi A — Setujui otonomi terbatas dengan pemeriksaan\nDampak: Bagian raja turun dari 50% menjadi 45% selama 4 turn; Opinion Rakyat kota +8;\nLegitimasi +2.\nLogika: Kewenangan lokal bertambah, tetapi pemeriksaan kerajaan tetap berlaku. Bagian raja\nkembali ke 50% setelah 4 turn kecuali status kota diubah melalui keputusan terpisah.\nOpsi B — Tolak, tetapi tambah dana layanan publik\nDampak: Kas −75; Opinion Rakyat kota +5 (saat layanan selesai); Legitimasi +1.\nLogika: Kedaulatan tetap di pusat dan layanan diperbaiki.\nOpsi C — Cabut status otonomi dan jadikan Kota Kerajaan\nDampak: Syarat Legitimasi minimal 5; biaya Legitimasi −5 (perubahan status, lihat 13.5); Opinion\nRakyat kota −15 (menggantikan penalti umum −30 untuk perubahan status); bagian raja menjadi\n100%; biaya pengelolaan tambahan 10 koin per turn selama 3 turn; Opinion Aristokrat keluarga\npengelola kota −5 jika pengelola adalah keluarga aristokrat.\nLogika: Konversi status mengikuti aturan kota. Penalti Opinion khusus event menggantikan penalti\numum secara eksplisit, sehingga tidak dihitung dua kali.\nChain-event: Opsi C menggantikan penalti umum. Tidak ada chain lanjutan."
 },
 {
  "id": "DOM-45",
  "title": "Pejabat Kota Mengabaikan Perintah Raja",
  "category": "domestik",
  "pages": [
   53
  ],
  "sourceText": "Pemicu: Pejabat lokal memiliki pengawasan yang rendah, perbaikan kota tertunda, dan Opinion\nAristokrat keluarga yang menguasai kota di bawah 50.\nMonolog Penasihat Utama: “Tuanku, pejabat kota menolak menjalankan perintah perbaikan jalan.\nIa berdalih bahwa dana lokal harus dipakai untuk kepentingan lain.”\nOpsi A — Kirim pemeriksa dan tetapkan tenggat\nDampak: Kas −30; Supremasi Hukum +2; Opinion Rakyat kota +4; pejabat wajib melapor pada turn\nberikutnya.\nLogika: Pemeriksaan administratif, bukan hukuman otomatis.\nOpsi B — Ganti pejabat dengan utusan raja\nDampak: Kas −20; Opinion Rakyat kota +2; Legitimasi +1; Opinion Aristokrat keluarga pejabat −6\njika pejabat berasal dari keluarga aristokrat.\nLogika: Penggantian dilakukan sah melalui keputusan resmi. Keluarga yang kehilangan jabatan\nmerasa dirugikan.\nOpsi C — Biarkan demi menghindari konflik\nDampak: Kas 0; Opinion Rakyat kota −5; proyek tertunda 2 turn.\nLogika: Menghindari konflik politik, tetapi layanan memburuk.\nChain-event: Jika memilih A dan laporan tidak diserahkan pada turn berikutnya, pejabat tercatat\ntidak patuh. Chain ke bab intrik aristokrasi belum tersedia di bab ini (lihat 17.7)."
 },
 {
  "id": "DOM-46",
  "title": "Warga Menuntut Perbaikan Jalan dan Air",
  "category": "domestik",
  "pages": [
   53
  ],
  "sourceText": "Pemicu: Opinion Rakyat kota 25–39, dan ada minimal satu aset kota (jalan, sumur, atau saluran)\ndalam kondisi buruk.\nMonolog Penasihat Utama: “Tuanku, warga berkumpul di depan balai kota membawa daftar jalan\nberlubang dan sumur rusak. Mereka berjanji tetap damai, tetapi meminta jadwal perbaikan yang\njelas.”\nOpsi A — Umumkan proyek dengan jadwal dan anggaran\nDampak: Kas −80; Opinion Rakyat kota +8 saat proyek selesai setelah 2 turn; Legitimasi +2.\nLogika: Pengumuman memberi kepastian dan Legitimasi, tetapi Opinion hanya naik setelah proyek\nselesai, sesuai aturan bahwa janji tidak memberi bonus.\nOpsi B — Pilih satu masalah paling mendesak dan perbaiki segera\nDampak: Kas −45; Opinion Rakyat kota +3; satu aset kota diperbaiki pada turn ini.\nLogika: Penanganan parsial dan transparan. Opinion naik karena perbaikan benar-benar\ndikerjakan.\nOpsi C — Bubarkan kerumunan dengan paksa\nDampak: Kas −20; Opinion Rakyat kota −10; Supremasi Hukum −3; peluang kerusuhan +10 poin\npersentase selama 2 turn.\nLogika: Kekuatan hanya boleh dipakai untuk mencegah kekerasan langsung, bukan untuk\nmembungkam tuntutan damai.\nChain-event: Jika memilih A tetapi proyek tidak dibiayai pada turn berikutnya, Opinion Rakyat\nkota −5 karena janji tidak ditepati."
 },
 {
  "id": "DOM-47",
  "title": "Kerusuhan Akibat Harga dan Hilangnya Mata Pencaharian",
  "category": "domestik",
  "pages": [
   53,
   54
  ],
  "sourceText": "Pemicu: Opinion Rakyat kota 24 atau kurang, atau harga beras, jagung, atau daging di atas 150%\nharga dasar selama 3 turn, dan Opinion Rakyat kota di bawah 40.\nMonolog Penasihat Utama: “Tuanku, kerumunan besar memenuhi alun-alun. Harga pangan dan\nhilangnya pekerjaan membuat warga putus asa. Pengawal meminta izin untuk membubarkan\nmassa.”\nOpsi A — Buka pembagian pangan dan pekerjaan perbaikan dengan upah\nDampak: Kas −120; stok pangan kota +150 unit (diambil dari stok kerajaan); Opinion Rakyat kota\n+10; Legitimasi +2; produksi komoditas kota +5% selama 2 turn.\nLogika: Mengatasi kebutuhan pangan dan pekerjaan sekaligus. Pekerjaan dibayar kas dan\ndikerjakan pada aset kota.\nOpsi B — Tawarkan bantuan terbatas dan mediasi\nDampak: Kas −60; Opinion Rakyat kota +5; peluang kerusuhan −10 poin persentase selama 2 turn.\nLogika: Meredakan ketegangan, tetapi akar masalah belum sepenuhnya selesai.\nOpsi C — Deklarasikan keadaan darurat dan gunakan kekuatan\nDampak: Kas −35; Opinion Rakyat kota −15; Supremasi Hukum −4; tidak ada Legitimasi.\nLogika: Keadaan darurat memberi kewenangan sementara, harus berakhir setelah 2 turn, dan tidak\nmenghapus hak dasar warga. Tindakan ini tidak menambah Legitimasi karena kekerasan merusak\nmandat raja.\nChain-event: Jika memilih C, keadaan darurat berakhir setelah 2 turn. Setelah penalti Opinion\nditerapkan, lakukan pemeriksaan peluang kerusuhan. Pemberontakan tidak otomatis terjadi."
 },
 {
  "id": "DOM-48",
  "title": "Pemberontakan Lokal di Balai Kota",
  "category": "domestik",
  "pages": [
   54
  ],
  "sourceText": "Pemicu: Opinion Rakyat kota 0–9 (pemberontakan otomatis, lihat 11.2), atau Opinion Rakyat kota\n10–24 dan pemeriksaan kerusuhan berhasil.\nMonolog Penasihat Utama: “Tuanku, kelompok bersenjata telah menguasai balai kota dan\nmengibarkan panji perlawanan. Mereka mengklaim pemerintah tidak lagi melindungi warga.”\nOpsi A — Kirim utusan dan tawarkan reformasi terukur\nDampak: Kas −100; Legitimasi +3; jika negosiasi berhasil (peluang 60%, naik 10 poin persentase\njika Opinion Rakyat kota 10 atau lebih setelah efek), Opinion Rakyat kota +8; jika gagal, Opinion\nRakyat kota +2.\nLogika: Pemberontak tidak otomatis menerima. Bonus Opinion diberikan sesuai hasil negosiasi,\nbukan sebelumnya.\nOpsi B — Kepung dan putus jalur persenjataan\nDampak: Kas −70; Opinion Rakyat kota −3; peluang kerusuhan −10 poin persentase setelah 2 turn;\nproduksi komoditas kota −20% selama 2 turn.\nLogika: Operasi terbatas. Hindari hukuman kolektif dan beri jalur evakuasi bagi warga.\nOpsi C — Serbu tanpa negosiasi\nDampak: Kas −40; Opinion Rakyat kota −12; Supremasi Hukum −3; peluang merebut balai 70%.\nLogika: Jika gagal, pemberontakan bertahan dan produksi komoditas kota turun 10% selama 2\nturn. Jika berhasil, kota tetap membutuhkan pemulihan.\nChain-event: Event ini adalah puncak rantai domestik. Setelah selesai, Event 49 dapat dimulai."
 },
 {
  "id": "DOM-49",
  "title": "Pemulihan Kota Pasca-Pemberontakan",
  "category": "domestik",
  "pages": [
   54
  ],
  "sourceText": "Pemicu: Event 48 selesai dengan hasil apa pun dan kota tidak lagi dikuasai pemberontak.\nMonolog Penasihat Utama: “Tuanku, pertempuran telah usai, tetapi pasar tutup dan rumah-\nrumah rusak. Warga menunggu bukti bahwa pemerintahan akan berubah, bukan sekadar kembali\nmemungut pajak.”\nOpsi A — Bentuk komisi pemulihan dan kompensasi\nDampak: Kas −130; Opinion Rakyat kota +12; Supremasi Hukum +2; produksi komoditas kota\npulih 50% setelah 2 turn.\nLogika: Pemulihan membutuhkan dana dan pencatatan korban serta kerusakan. Komisi yang\ndibentuk dan bekerja adalah tindakan yang sudah dilaksanakan.\nOpsi B — Pulihkan layanan yang paling penting dahulu\nDampak: Kas −80; Opinion Rakyat kota +7 (saat aset selesai, setelah 2 turn); satu aset kota pulih\npenuh setelah 2 turn.\nLogika: Pemulihan terfokus. Kerusakan lain tetap tercatat dan dapat ditangani di kemudian hari.\nOpsi C — Naikkan pajak untuk membiayai rekonstruksi\nDampak: Pendapatan pajak kota +15% selama 3 turn; Opinion Rakyat kota −8; peluang kerusuhan\n+5 poin persentase selama 3 turn.\nLogika: Pajak tambahan harus diumumkan dan berakhir setelah 3 turn. Penalti Opinion dikenakan\nsebagai pungutan darurat.\nChain-event: Setelah pemulihan, flag Pemulihan Pascakerusuhan aktif selama 3 turn. Selama flag\nini aktif, pemeriksaan peluang kerusuhan ditunda, kecuali Opinion Rakyat kota turun di bawah 10."
 },
 {
  "id": "DOM-50",
  "title": "Kabar Pemberontakan Akan Menyebar",
  "category": "domestik",
  "pages": [
   54,
   55
  ],
  "sourceText": "Pemicu: Event 49 selesai dan kota baru pulih dari krisis, atau Event 41 C dipilih dan flag Rumor\nAktif masih aktif setelah 2 turn.\nMonolog Penasihat Utama: “Tuanku, para pengelana membawa kabar bahwa kota lain mulai\nmeniru tuntutan pemberontak. Jika kerajaan tidak memberi penjelasan, ketakutan dapat berubah\nmenjadi gelombang penolakan.”\nOpsi A — Kirim utusan dan umumkan hasil pemulihan yang sedang berjalan\nDampak: Kas −35; Opinion Rakyat kota +5 (hanya jika pemulihan Event 49 sedang berjalan);\nLegitimasi +2; peluang Event 41 atau Event 50 berikutnya −15 poin persentase.\nLogika: Komunikasi hanya efektif jika pemulihan nyata sedang berjalan. Pengumuman tanpa\npekerjaan tidak menambah Opinion.\nOpsi B — Adakan bantuan lintas kota\nDampak: Kas −75; Opinion Rakyat kota penerima +4; Opinion Rakyat kota asal +2.\nLogika: Bantuan menunjukkan solidaritas dan dibayar kas. Kedua kota disebutkan karena\nkeduanya terdampak, dan perubahan dihitung per kota.\nOpsi C — Sensor kabar dan larang perjalanan\nDampak: Kas −15; Opinion Rakyat kota −6; Legitimasi −2; peluang Event 41 +10 poin persentase.\nLogika: Sensor menekan informasi sementara dan berisiko memperkuat rumor.\nChain-event: Jika memilih C, 2 turn kemudian Event 41 dapat muncul dengan peluang tambahan\n25 poin persentase."
 },
 {
  "id": "DOM-51",
  "title": "Ukuran Timbangan Dipersoalkan",
  "category": "ekonomi",
  "pages": [
   93
  ],
  "sourceText": "Tema: Pasar dan persaingan usaha\nPemicu: Kota [X] memiliki bangunan Pasar; dalam dua turn terakhir Opinion Rakyat kota turun sedikitnya 3 poin dan terdapat\ntransaksi komoditas di kota tersebut.\nMonolog Penasihat Utama: “Tuanku, para saudagar di Kota [X] saling menuduh memakai anak timbangan yang berbeda.\nSelisih ukuran membuat harga jual sulit dipercaya, sementara para pembeli mulai mengurangi belanja.”\nOpsi A — Memeriksa timbangan di balai pasar\nDampak: Kas Kerajaan −50; Opinion Rakyat Kota [X] +6; Supremasi Hukum +1.\nLogika: Pemeriksaan, juru tulis, dan penyegelan alat ukur memerlukan 50 koin. Keputusan diumumkan dan pemeriksaan\ndilakukan terbuka; warga mendapat kepastian, sedangkan Supremasi Hukum naik karena pelanggaran diperiksa.\nSyarat kas: Kas minimal 50 koin.\nOpsi B — Menetapkan satu ukuran resmi untuk saudagar\nDampak: Kas Kerajaan −25; Opinion Rakyat Kota [X] +3; biaya transaksi Kota [X] +5% selama 2 turn.\nLogika: Pembuatan contoh ukuran resmi membutuhkan 25 koin. Penerapannya memperlambat transaksi selama dua turn\nkarena saudagar harus menyesuaikan alat, tetapi tidak menyelesaikan sengketa lama sepenuhnya.\nSyarat kas: Kas minimal 25 koin.\nOpsi C — Membiarkan saudagar menyelesaikan sendiri\nDampak: Kas Kerajaan 0; Opinion Rakyat Kota [X] −5; flag Ukuran Diperselisihkan aktif 3 turn.\nLogika: Raja tidak mengeluarkan uang, tetapi pembeli menanggung risiko ukuran yang berbeda. Flag menjadi syarat bagi\nEvent 52 dan tidak memberi penalti tambahan sebelum event lanjutan muncul.\nSyarat kas: Tidak memerlukan kas.\nChain-event: Jika memilih C, picu Event 52 satu turn kemudian hanya jika flag Ukuran Diperselisihkan masih aktif dan Kota [X]\nmasih memiliki Pasar.\nFlag: Ukuran Diperselisihkan — dibuat oleh Event 51 C; durasi 3 turn; menjadi syarat pemicu Event 52."
 },
 {
  "id": "DOM-52",
  "title": "Saudagar Menahan Barang Dagangan",
  "category": "ekonomi",
  "pages": [
   93,
   94
  ],
  "sourceText": "Tema: Perdagangan dan jalur dagang\nPemicu: Flag Ukuran Diperselisihkan aktif di Kota [X] dan terdapat stok komoditas non-pangan yang belum terjual.\nMonolog Penasihat Utama: “Tuanku, beberapa saudagar menahan kayu dan besi di gudang mereka karena takut ukuran jual\nbeli tidak diakui. Persediaan masih ada, tetapi barang tidak sampai ke pasar sebagaimana biasanya.”\nOpsi A — Menjamin pemeriksaan ukuran bagi setiap muatan\nDampak: Kas Kerajaan −45; Opinion Rakyat Kota [X] +4; biaya transaksi Kota [X] kembali ke nilai sebelum Event 51 jika masih\nberlaku.\nLogika: Petugas memeriksa muatan sebelum dijual dengan biaya 45 koin. Kepastian ukuran memulihkan perdagangan, tetapi\nkas kerajaan berkurang dan hanya biaya transaksi dari Event 51 yang dipulihkan.\nSyarat kas: Kas minimal 45 koin.\nOpsi B — Mengadakan pertemuan saudagar dan pembeli\nDampak: Kas Kerajaan −20; Opinion Rakyat Kota [X] +2; flag Ukuran Diperselisihkan dihapus.\nLogika: Pertemuan dan pencatatan kesepakatan membutuhkan 20 koin. Sengketa dihentikan tanpa pemeriksaan menyeluruh,\nsehingga pemulihan kepercayaan lebih kecil.\nSyarat kas: Kas minimal 20 koin.\nOpsi C — Membebaskan saudagar menentukan ukuran sendiri\nDampak: Kas Kerajaan +20; Opinion Rakyat Kota [X] −7; Supremasi Hukum −1; flag Ukuran Diperselisihkan dihapus.\nLogika: Raja menerima pungutan izin sebesar 20 koin, tetapi menyerahkan penentuan ukuran kepada saudagar. Keputusan\nmemberi pemasukan dengan mengorbankan perlindungan pembeli dan kepastian hukum.\nSyarat kas: Tidak memerlukan kas; pemasukan hanya berlaku sekali.\nChain-event: Tidak ada chain lanjutan.\nFlag: Tidak ada flag baru; Event 52 menghapus flag Ukuran Diperselisihkan bila salah satu pilihan diambil."
 },
 {
  "id": "DOM-53",
  "title": "Koin Kecil Sulit Ditemukan",
  "category": "ekonomi",
  "pages": [
   94
  ],
  "sourceText": "Tema: Uang dan koin\nPemicu: Kota [X] memiliki bangunan Pasar; dalam dua turn terakhir Opinion Rakyat kota turun sedikitnya 3 poin dan terdapat\ntransaksi komoditas yang tercatat.\nMonolog Penasihat Utama: “Tuanku, para pembeli di Kota [X] kesulitan membayar barang murah karena koin bernilai kecil\njarang beredar. Saudagar mulai meminta pembayaran dibulatkan, dan pembeli mengeluhkan selisih yang harus mereka\ntanggung.”\nOpsi A — Menukar sebagian koin besar menjadi pecahan\nDampak: Kas Kerajaan −55; Opinion Rakyat Kota [X] +5; biaya transaksi Kota [X] −5% selama 2 turn.\nLogika: Penukaran dan pengangkutan koin membutuhkan 55 koin. Ketersediaan pecahan mengurangi hambatan pembayaran\nuntuk dua turn, tetapi tidak mengubah harga dasar komoditas.\nSyarat kas: Kas minimal 55 koin.\nOpsi B — Mengizinkan pembayaran gabungan beberapa pembeli\nDampak: Kas Kerajaan −25; Opinion Rakyat Kota [X] +2; biaya transaksi Kota [X] +5% selama 1 turn.\nLogika: Juru tulis mencatat pembayaran gabungan dengan biaya 25 koin. Cara ini membantu sebagian pembeli, tetapi\nmemperpanjang pencatatan dan menambah biaya transaksi untuk satu turn.\nSyarat kas: Kas minimal 25 koin.\nOpsi C — Membiarkan saudagar membulatkan pembayaran\nDampak: Kas Kerajaan 0; Opinion Rakyat Kota [X] −5; flag Pembayaran Dibulatkan aktif 2 turn.\nLogika: Tidak ada biaya kerajaan, tetapi pembeli menanggung selisih pembulatan. Flag hanya mencatat kebiasaan\npembayaran untuk pemeriksaan event berikutnya dan tidak menambah indikator baru.\nSyarat kas: Tidak memerlukan kas.\nChain-event: Jika memilih C, Event 54 dapat dipicu satu turn kemudian bila flag Pembayaran Dibulatkan aktif dan Opinion\nRakyat Kota [X] belum pulih.\nFlag: Pembayaran Dibulatkan — dibuat oleh Event 53 C; durasi 2 turn; menjadi syarat pemicu Event 54."
 },
 {
  "id": "DOM-54",
  "title": "Keluhan Pembayaran Dibulatkan",
  "category": "ekonomi",
  "pages": [
   94,
   95
  ],
  "sourceText": "Tema: Upah dan tenaga kerja\nPemicu: Flag Pembayaran Dibulatkan aktif di Kota [X] dan kota memiliki produksi atau perdagangan komoditas; event hanya\nmuncul sekali dari rantai Event 53.\nMonolog Penasihat Utama: “Tuanku, para pengangkut dan pekerja pasar menerima pembayaran yang dibulatkan ke bawah.\nMereka meminta aturan yang jelas karena selisih kecil itu terkumpul setelah beberapa hari bekerja.”\nOpsi A — Membayar ganti selisih dari kas kerajaan\nDampak: Kas Kerajaan −50; Opinion Rakyat Kota [X] +6; Legitimasi +1.\nLogika: Kas 50 koin digunakan untuk menutup selisih yang dilaporkan. Pengumuman pembayaran sebagai keputusan resmi\nmemberi kepastian, tetapi kerajaan menanggung biaya yang seharusnya dibayar pemberi kerja.\nSyarat kas: Kas minimal 50 koin.\nOpsi B — Memerintahkan saudagar mencatat upah secara tertulis\nDampak: Kas Kerajaan −25; Opinion Rakyat Kota [X] +3; biaya transaksi Kota [X] +5% selama 1 turn.\nLogika: Pencatatan memerlukan 25 koin untuk juru tulis dan pemeriksaan. Proses jual beli sedikit melambat selama satu turn,\ntetapi pembayaran berikutnya dapat diperiksa.\nSyarat kas: Kas minimal 25 koin.\nOpsi C — Membiarkan kesepakatan lisan tetap berlaku\nDampak: Kas Kerajaan 0; Opinion Rakyat Kota [X] −6; Supremasi Hukum −1.\nLogika: Raja tidak mengeluarkan uang, tetapi pekerja kehilangan kepastian bukti pembayaran. Supremasi Hukum turun karena\nsengketa dibiarkan tanpa pencatatan yang dapat diperiksa.\nSyarat kas: Tidak memerlukan kas.\nChain-event: Tidak ada chain lanjutan.\nFlag: Tidak ada flag baru; flag Pembayaran Dibulatkan berakhir sesuai durasinya."
 },
 {
  "id": "DOM-55",
  "title": "Tungku Pengolahan Besi Rusak",
  "category": "ekonomi",
  "pages": [
   95
  ],
  "sourceText": "Tema: Industri pengolahan\nPemicu: Kota [X] memiliki sumber daya Besi dan industri pengolahan Besi menjadi Senjata; produksi Senjata turun sedikitnya\n10% selama 1 turn karena bahan baku tersedia tetapi pengolahan tidak berjalan penuh.\nMonolog Penasihat Utama: “Tuanku, tungku pengolahan besi di Kota [X] retak dan sebagian pekerjaan terhenti. Stok Besi\nmasih tersedia, tetapi jumlah Senjata yang selesai dibuat berkurang.”\nOpsi A — Membayar perbaikan tungku\nDampak: Kas Kerajaan −60; produksi Senjata Kota [X] +20% selama 2 turn.\nLogika: Perbaikan tungku dan upah pandai besi memerlukan 60 koin. Kenaikan produksi berlaku dua turn dan tetap\nmengurangi Besi sesuai aturan pengolahan yang sudah ada.\nSyarat kas: Kas minimal 60 koin.\nOpsi B — Memakai tungku dengan pekerjaan terbatas\nDampak: Kas Kerajaan −30; produksi Senjata Kota [X] +10% selama 1 turn; biaya operasional kota +5% selama 1 turn.\nLogika: Penggantian bagian yang paling rusak membutuhkan 30 koin. Tungku dapat bekerja lebih baik untuk satu turn, tetapi\npemeliharaan sementara menambah biaya operasional.\nSyarat kas: Kas minimal 30 koin.\nOpsi C — Menjual Besi sebagai bahan mentah\nDampak: Kas Kerajaan +25; produksi Senjata Kota [X] −20% selama 2 turn; Opinion Rakyat Kota [X] −3.\nLogika: Penjualan sebagian Besi memberi 25 koin sekali saja, tetapi bahan yang seharusnya diolah berkurang dan pekerja\nkehilangan pekerjaan sementara. Pemasukan tidak dihitung sebagai pendapatan berulang.\nSyarat kas: Tidak memerlukan kas; stok Besi harus tersedia.\nChain-event: Tidak ada chain lanjutan.\nFlag: Tidak ada."
 },
 {
  "id": "DOM-56",
  "title": "Barang Simpanan Menyusut",
  "category": "ekonomi",
  "pages": [
   95
  ],
  "sourceText": "Tema: Stok dan gudang\nPemicu: Stok Kayu atau Wol di Kota [X] berkurang sedikitnya 10% dalam satu pembaruan turn tanpa penjualan yang tercatat;\nevent hanya berlaku untuk komoditas non-pangan.\nMonolog Penasihat Utama: “Tuanku, juru simpan melaporkan sebagian Kayu di gudang Kota [X] tidak lagi ditemukan dalam\njumlah yang tercatat. Belum ada bukti pencurian, tetapi selisih persediaan perlu diperiksa sebelum barang lain hilang.”\nOpsi A — Menghitung ulang seluruh persediaan\nDampak: Kas Kerajaan −45; Opinion Rakyat Kota [X] +4; Supremasi Hukum +1.\nLogika: Pemeriksaan daftar stok dan saksi gudang membutuhkan 45 koin. Supremasi Hukum naik karena pemeriksaan\ndilakukan berdasarkan catatan, tanpa langsung menuduh seseorang.\nSyarat kas: Kas minimal 45 koin.\nOpsi B — Memeriksa hanya komoditas yang berkurang\nDampak: Kas Kerajaan −20; Opinion Rakyat Kota [X] +2.\nLogika: Pemeriksaan terbatas membutuhkan 20 koin dan dapat menemukan selisih pada komoditas sasaran. Barang lain tidak\ndiperiksa sehingga masalah yang lebih luas mungkin belum terlihat.\nSyarat kas: Kas minimal 20 koin.\nOpsi C — Menutup catatan selisih tanpa penyelidikan\nDampak: Kas Kerajaan 0; Opinion Rakyat Kota [X] −5; flag Catatan Gudang Diragukan aktif 2 turn.\nLogika: Keputusan ini tidak memerlukan biaya, tetapi warga dan saudagar meragukan catatan kerajaan. Flag dapat menjadi\nsyarat event lanjutan; tidak ada kerugian stok tambahan yang diterapkan sekarang.\nSyarat kas: Tidak memerlukan kas.\nChain-event: Jika memilih C, Event 57 dapat muncul satu turn kemudian hanya jika flag Catatan Gudang Diragukan masih aktif\ndan stok komoditas terkait kembali berkurang.\nFlag: Catatan Gudang Diragukan — dibuat oleh Event 56 C; durasi 2 turn; menjadi syarat pemicu Event 57."
 },
 {
  "id": "DOM-57",
  "title": "Sengketa Utang Keluarga Bangsawan",
  "category": "ekonomi",
  "pages": [
   95,
   96
  ],
  "sourceText": "Tema: Aristokrat dan ekonomi\nPemicu kanonis: keluarga [X] memiliki utang resmi yang telah jatuh tempo dan belum lunas. Kompatibilitas chain: jika Event 56\nC dipilih, flag Catatan Gudang Diragukan harus masih aktif dan stok komoditas terkait kembali berkurang agar pemeriksaan\nEvent 57 dijadwalkan satu turn kemudian; ketika jatuh tempo, utang resmi tetap harus telah jatuh tempo dan belum lunas. Jika\nsyarat utang tidak terpenuhi, chain dibatalkan. Event 57 tidak mengurangi stok lagi.\nMonolog Penasihat Utama: “Tuanku, utang keluarga [X] telah melewati hari pembayaran yang disepakati. Pemberi pinjaman\nmeminta keputusan istana, sementara keluarga tersebut menyatakan hasil panennya belum cukup untuk membayar seluruh\nkewajiban.”\nOpsi A — Memerintahkan pelunasan sesuai catatan\nDampak: Opinion Aristokrat keluarga [X] −5; Supremasi Hukum +2; Kas Kerajaan 0.\nLogika: Perintah mengikuti perjanjian yang telah disahkan, sehingga Supremasi Hukum naik. Keluarga [X] kehilangan 5 poin\nOpinion karena diwajibkan memenuhi utang; kas kerajaan tidak menerima uang secara langsung kecuali aturan pinjaman\nmencatat pembayaran kepada kas.\nSyarat kas: Tidak memerlukan kas.\nOpsi B — Memberi tambahan waktu satu kali\nDampak: Kas Kerajaan −30; Opinion Aristokrat keluarga [X] +3; flag Penundaan Utang [X] aktif 2 turn.\nLogika: Pencatatan ulang dan jaminan saksi membutuhkan 30 koin. Keluarga mendapat kelonggaran, tetapi penundaan hanya\nberlaku sekali dan tidak menghapus pokok utang.\nSyarat kas: Kas minimal 30 koin.\nOpsi C — Membebaskan keluarga dari kewajiban melalui keputusan istana\nDampak: Opinion Aristokrat keluarga [X] +5; Supremasi Hukum −3; Kas Kerajaan 0.\nLogika: Keluarga memperoleh keuntungan besar, tetapi pembebasan tanpa dasar dalam perjanjian melemahkan kepastian\nhukum dan dapat merugikan pemberi pinjaman. Tidak ada koin yang otomatis masuk atau keluar dari kas kerajaan.\nSyarat kas: Tidak memerlukan kas.\nChain-event: Jika memilih B, periksa pelunasan pada akhir durasi 2 turn. Jika belum dibayar, gunakan aturan tunggakan\npinjaman pada Bab 13.7; jangan membuat penalti baru atau menggandakan penalti yang sudah ada.\nFlag: Penundaan Utang [X] — dibuat oleh Event 57 B; durasi 2 turn; menandai satu kali penundaan jatuh tempo."
 },
 {
  "id": "DOM-58",
  "title": "Permohonan Pinjaman Saudagar",
  "category": "ekonomi",
  "pages": [
   96
  ],
  "sourceText": "Tema: Pembiayaan dan investasi\nPemicu: Saudagar atau keluarga [X] mengajukan pinjaman resmi untuk perdagangan; pemohon belum menerima dana untuk\npermohonan yang sama dan Kas Kerajaan mencukupi.\nMonolog Penasihat Utama: “Tuanku, saudagar dari Kota [X] meminta pinjaman 60 koin untuk membeli barang dagangan.\nMereka bersedia mencatat kewajiban dan tanggal pelunasan, tetapi kas kerajaan juga diperlukan untuk keperluan lain.”\nOpsi A — Menyetujui pinjaman resmi sebesar 60 koin\nDampak: Kas Kerajaan −60; Opinion Aristokrat keluarga [X] +3 hanya jika peminjam berasal dari keluarga aristokrat; pinjaman\nresmi 60 koin dicatat beserta bunga dan jatuh tempo.\nLogika: Dana dibayarkan hanya setelah perjanjian dan jadwal pelunasan dicatat. Bonus Opinion +3 diberikan satu kali sesuai\naturan pinjaman yang sudah ada; jangan menambahkan bonus kedua dari event ini.\nSyarat kas: Kas minimal 60 koin; pemohon harus memenuhi syarat pinjaman resmi.\nOpsi B — Memeriksa jaminan dan catatan pemohon\nDampak: Kas Kerajaan −25; Supremasi Hukum +1; Opinion Aristokrat keluarga [X] +1 jika pemohon berasal dari keluarga\naristokrat.\nLogika: Pemeriksaan catatan dan jaminan membutuhkan 25 koin. Pinjaman belum dicairkan, tetapi keputusan berdasarkan\nbukti memperkuat kepastian perjanjian; Opinion hanya berubah kecil karena permohonan ditangani, bukan karena dana\nditerima.\nSyarat kas: Kas minimal 25 koin.\nOpsi C — Menolak permohonan pinjaman\nDampak: Kas Kerajaan 0; Opinion Aristokrat keluarga [X] −3 jika pemohon berasal dari keluarga aristokrat.\nLogika: Penolakan menjaga kas kerajaan dan tidak menciptakan utang baru. Keluarga pemohon kecewa karena kebutuhan\ndagangnya tidak dibantu.\nSyarat kas: Tidak memerlukan kas.\nChain-event: Tidak ada chain lanjutan. Jika memilih A, pembayaran dan pelunasan mengikuti aturan pinj aman resmi; bonus +3\nsaat dana diterima dan +2 saat pelunasan tepat waktu tidak boleh dihitung dua kali.\nFlag: Tidak ada."
 },
 {
  "id": "DOM-59",
  "title": "Sewa Tambang Belum Disetor",
  "category": "ekonomi",
  "pages": [
   96,
   97
  ],
  "sourceText": "Tema: Pendapatan non-pajak\nPemicu: Kota [X] memiliki bangunan produksi khusus Emas dan catatan sewa tambang telah jatuh tempo tetapi belum dibayar;\nevent hanya muncul jika kewajiban sewa tercatat.\nMonolog Penasihat Utama: “Tuanku, penyewa tambang emas di Kota [X] belum menyerahkan sewa yang jatuh tempo.\nMereka menyatakan hasil tambang berkurang, tetapi catatan produksi dan perjanjian sewa belum diubah.”\nOpsi A — Menagih sewa sesuai perjanjian\nDampak: Kas Kerajaan +30; Supremasi Hukum −1; Opinion Rakyat Kota [X] −2.\nLogika: Kerajaan menerima 30 koin dari kewajiban sewa yang telah jatuh tempo. Penagihan dilakukan sebelum pemeriksaan\nulang atas keberatan penyewa, sehingga warga menilai keputusan terlalu keras dan kepastian proses sedikit terganggu.\nSyarat kas: Pemasukan hanya jika tunggakan sewa tercatat minimal 30 koin.\nOpsi B — Menerima pembayaran sebagian\nDampak: Kas Kerajaan +15; Supremasi Hukum −1; Opinion Rakyat Kota [X] −1.\nLogika: Kerajaan menerima 15 koin dan menunda sisa sewa tanpa menghapus kewajiban. Pemasukan lebih kecil, tetapi beban\npenyewa berkurang; penundaan tetap harus dicatat pada perjanjian yang ada.\nSyarat kas: Pemasukan hanya jika tunggakan sewa tercatat minimal 15 koin.\nOpsi C — Menunda penagihan sampai catatan produksi diperiksa\nDampak: Kas Kerajaan 0; Opinion Rakyat Kota [X] +2; Supremasi Hukum +1.\nLogika: Kerajaan tidak menerima uang sekarang, tetapi memberi kesempatan memeriksa catatan produksi dan perjanjian.\nSewa tidak dihapus; kewajiban tetap tercatat dan penagihan dilakukan setelah jumlahnya dipastikan.\nSyarat kas: Tidak memerlukan kas.\nChain-event: Tidak ada chain lanjutan. Penagihan atau penundaan hanya berlaku pada kewajiban sewa yang tercatat.\nFlag: Tidak ada."
 },
 {
  "id": "DOM-60",
  "title": "Upeti Wilayah Terlambat",
  "category": "ekonomi",
  "pages": [
   97
  ],
  "sourceText": "Tema: Pendapatan non-pajak\nPemicu: Wilayah vassal memiliki kewajiban upeti yang jatuh tempo dan belum dibayar pada jadwal yang tercatat; event hanya\nmuncul untuk satu wilayah vassal sasaran.\nMonolog Penasihat Utama: “Tuanku, utusan dari wilayah [X] belum membawa upeti pada hari yang ditetapkan. Penguasa\nwilayah itu menyebut hasil dagangnya menurun, tetapi belum mengajukan perubahan perjanjian.”\nOpsi A — Menagih upeti sesuai perjanjian\nDampak: Kas Kerajaan +45; Supremasi Hukum −1; Diplomasi +1.\nLogika: Penagihan menghasilkan 45 koin sesuai kewajiban yang telah jatuh tempo. Supremasi Hukum turun karena kerajaan\nmenagih sebelum memberi ruang pemeriksaan atas keberatan, sementara Diplomasi naik karena tuntutan tetap disampaikan\nmelalui utusan resmi.\nSyarat kas: Pemasukan hanya jika tunggakan tercatat minimal 45 koin.\nOpsi B — Menerima pembayaran sebagian\nDampak: Kas Kerajaan +25; Supremasi Hukum −1; Opinion Kerajaan terhadap wilayah [X] +2.\nLogika: Kerajaan menerima 25 koin dan menunda sisa kewajiban tanpa menghapusnya. Supremasi Hukum turun karena\nperubahan jadwal tidak dicatat sebagai perubahan perjanjian yang lengkap; wilayah vassal menghargai kelonggaran, tetapi kas\nmenerima lebih sedikit pada turn ini.\nSyarat kas: Pemasukan hanya jika tunggakan tercatat minimal 25 koin.\nOpsi C — Membiarkan keterlambatan tanpa keputusan\nDampak: Kas Kerajaan 0; Opinion Kerajaan terhadap wilayah [X] +1; flag Upeti Tertunda [X] aktif 2 turn.\nLogika: Raja menghindari perselisihan untuk sementara, tetapi tidak menerima pemasukan. Flag mencatat tunggakan agar\ndapat diperiksa kembali; tidak menghapus kewajiban upeti.\nSyarat kas: Tidak memerlukan kas.\nChain-event: Jika memilih C, periksa kembali satu turn kemudian. Bila upeti masih belum dibayar dan flag aktif, jadwalkan\npenagihan ulang; jangan memberi pemasukan sebelum pembayaran nyata diterima.\nFlag: Upeti Tertunda [X] — dibuat oleh Event 60 C; durasi 2 turn; menjadi penanda pemeriksaan ulang tunggakan."
 },
 {
  "id": "DOM-61",
  "title": "Biaya Operasional Menekan Kas",
  "category": "ekonomi",
  "pages": [
   97,
   98
  ],
  "sourceText": "Tema: Krisis fiskal\nPemicu: Kas Kerajaan berada pada 20–100 koin dan total biaya operasional bangunan pada pembaruan turn terakhir lebih\nbesar daripada pendapatan pajak bersih yang diterima kerajaan.\nMonolog Penasihat Utama: “Tuanku, kas kerajaan tinggal [jumlah] koin, sedangkan biaya pemeliharaan bangunan melampaui\npenerimaan pajak bersih. Jika semua pengeluaran diteruskan tanpa penyesuaian, kas akan semakin menipis.”\nOpsi A — Membayar seluruh kewajiban operasional tepat waktu\nDampak: Kas Kerajaan −50; Opinion Rakyat Kota [X] +2; Legitimasi +1.\nLogika: Pembayaran 50 koin menjaga kewajiban yang jatuh tempo tetap dipenuhi. Pengumuman resmi menjaga kepercayaan\npada pemerintahan, tetapi kas berkurang dan tidak ada bonus pendapatan baru.\nSyarat kas: Kas minimal 50 koin.\nOpsi B — Menunda pemeliharaan satu bangunan umum\nDampak: Kas Kerajaan −20; Opinion Rakyat Kota [X] −2; biaya operasional bangunan yang dipilih −10% selama 1 turn.\nLogika: Pemeriksaan dan penjadwalan ulang membutuhkan 20 koin. Pengeluaran turun sementara, tetapi warga menerima\nlayanan yang lebih buruk; bangunan produksi khusus tidak boleh dipilih melalui opsi ini.\nSyarat kas: Kas minimal 20 koin.\nOpsi C — Mengurangi pengeluaran tanpa pemberitahuan\nDampak: Kas Kerajaan 0; Opinion Rakyat Kota [X] −5; Legitimasi −1; flag Pemeliharaan Ditunda aktif 2 turn.\nLogika: Kerajaan tidak membayar biaya awal, tetapi pengurangan sepihak menimbulkan keluhan dan melemahkan dasar\nkeputusan pemerintahan. Flag menandai penundaan yang perlu diperiksa, bukan penghapusan biaya permanen.\nSyarat kas: Tidak memerlukan kas.\nChain-event: Jika memilih C, satu turn kemudian periksa apakah biaya operasional masih melampaui pendapatan paj ak bersih.\nJika masih terjadi dan flag aktif, tampilkan Event 62.\nFlag: Pemeliharaan Ditunda — dibuat oleh Event 61 C; durasi 2 turn; menjadi syarat pemicu Event 62."
 },
 {
  "id": "DOM-62",
  "title": "Pungutan Tambahan Dipersoalkan",
  "category": "ekonomi",
  "pages": [
   98
  ],
  "sourceText": "Tema: Pajak dan pungutan\nPemicu: Flag Pemeliharaan Ditunda aktif dan kebijakan pajak kerajaan bukan Pajak Rendah; Event 62 hanya muncul sebagai\ntindak lanjut Event 61 C.\nMonolog Penasihat Utama: “Tuanku, para pemungut mengusulkan pungutan sementara untuk menutup biaya pemeliharaan\nyang tertunda. Warga Kota [X] telah menanggung beban pajak menurut kebijakan kerajaan dan meminta agar pungutan baru\ntidak diberlakukan tanpa alasan yang jelas.”\nOpsi A — Menolak pungutan dan membayar perbaikan terbatas\nDampak: Kas Kerajaan −40; Opinion Rakyat Kota [X] +5; Legitimasi +1.\nLogika: Kas 40 koin digunakan untuk menyelesaikan bagian pemeliharaan yang paling mendesak. Penolakan pungutan\ndiumumkan secara sah sehingga warga mendapat kepastian, tetapi kas kembali berkurang.\nSyarat kas: Kas minimal 40 koin.\nOpsi B — Memungut biaya sementara dari perdagangan kota\nDampak: Kas Kerajaan +25; Opinion Rakyat Kota [X] −5; biaya transaksi Kota [X] +5% selama 1 turn.\nLogika: Pungutan menghasilkan 25 koin sekali saja dari transaksi yang tercatat. Pedagang dan pembeli menanggung biaya\ntambahan, sehingga Opinion turun dan transaksi menjadi lebih mahal selama satu turn.\nSyarat kas: Pemasukan hanya jika transaksi yang tercatat cukup untuk menghasilkan 25 koin.\nOpsi C — Meminta persetujuan dewan kota sebelum bertindak\nDampak: Kas Kerajaan −20; Opinion Rakyat Kota [X] +2; flag Pemeliharaan Ditunda dihapus.\nLogika: Pertemuan dan pencatatan persetujuan membutuhkan 20 koin. Keputusan menunda pungutan sampai persetujuan\ndiperoleh, sehingga masalah biaya tidak langsung selesai tetapi flag penundaan ditutup dan tidak memicu rantai berulang.\nSyarat kas: Kas minimal 20 koin.\nChain-event: Tidak ada chain lanjutan. Event ini menutup rantai Event 61; hapus flag Pemeliharaan Ditunda setelah keputusan.\nFlag: Tidak ada flag baru; flag Pemeliharaan Ditunda dihapus setelah Event 62 diproses."
 },
 {
  "id": "AR-001",
  "title": "Surat Rahasia Sang Pangeran",
  "category": "aristokrat",
  "pages": [
   64,
   65
  ],
  "sourceText": "Kategori: Aristokrat/Internal Istana\nJenis: Negatif\nPrasyarat: Turn ≥ 5; terdapat anggota keluarga kerajaan yang belum menikah.\nPemicu: Penasihat Utama menemukan surat pribadi anggota keluarga kerajaan yang mengindikasikan hubungan terlarang\ndengan anggota keluarga aristokrat.\nNarasi:\n\"Tuanku, sebuah surat ditemukan di kamar pribadi sang pangeran. Isinya menunjukkan hubungan rahasia dengan seseorang\ndari keluarga bangsawan. Jika kabar ini tersebar, kehormatan kerajaan dapat dipertanyakan.\"\nPilihan:\n70. Menyelidiki secara diam-diam.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Flag \"Surat Rahasia\" selama 3 turn.\n Konsekuensi/risiko: Jika tidak diselesaikan, AR-002 muncul 3 turn kemudian.\n71. Membuka perkara melalui Hakim Agung.\n Biaya/Syarat: 3 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] −5 poin.\n Efek langsung lain: Opinion Rakyat kota terkait −2 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Jika tuduhan tidak terbukti, keluarga tersebut dapat mengajukan tuntutan pemulihan nama baik.\n72. Menutupi perkara dengan kompensasi.\n Biaya/Syarat: 40 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Rumor tetap dapat muncul melalui event lain.\nEvent lanjutan: AR-002 jika pilihan 1 dipilih dan flag belum diselesaikan.\nCatatan konsistensi: Tidak memberikan bonus royal marriage karena belum terjadi pernikahan dinasti."
 },
 {
  "id": "AR-002",
  "title": "Pengakuan Anak di Luar Pernikahan",
  "category": "aristokrat",
  "pages": [
   65
  ],
  "sourceText": "Prasyarat: AR-001 aktif atau terdapat bukti hubungan terlarang; turn ≥ 5.\nPemicu: Seorang bangsawan mengaku bahwa anak dalam keluarganya kemungkinan merupakan keturunan anggota\nkeluarga kerajaan.\nNarasi:\n\"Tuanku, perkara yang sebelumnya tersembunyi kini menjadi semakin rumit. Seorang bangsawan mengklaim bahwa anaknya\nmemiliki hubungan darah dengan keluarga kerajaan. Pengakuan tersebut berpotensi memengaruhi kehormatan dan urusan\npewarisan.\"\nPilihan:\n73. Menolak pengakuan dan menjaga garis keturunan resmi.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −8 poin.\n Efek langsung lain: Opinion Rakyat kota terkait −2 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Flag \"Sengketa Keturunan\" selama 3 turn.\n74. Memerintahkan pemeriksaan silsilah.\n Biaya/Syarat: 4 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] +2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Hasil pemeriksaan muncul 2 turn kemudian.\n Konsekuensi/risiko: Jika bukti mendukung pengakuan, perkara pewarisan baru dapat muncul.\n75. Memberikan pengakuan terbatas tanpa hak suksesi.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Opinion Rakyat kota terkait +2 poin.\n Efek per turn/durasi: Permanen untuk status pengakuan yang disetujui.\n Konsekuensi/risiko: Tidak memberikan hak otomatis atas takhta atau warisan.\nEvent lanjutan: AR-003 jika pilihan 2 dipilih dan hasil pemeriksaan menunjukkan adanya bukti.\nCatatan konsistensi: Hak suksesi anak di luar pernikahan belum memiliki aturan lengkap. Perlu konfirmasi."
 },
 {
  "id": "AR-003",
  "title": "Perebutan Warisan Keluarga Bangsawan",
  "category": "aristokrat",
  "pages": [
   65,
   66
  ],
  "sourceText": "Prasyarat: Terdapat keluarga aristokrat dengan kepala keluarga meninggal atau tidak mampu menjalankan tugasnya;\nmemiliki lebih dari satu calon penerus.\nPemicu: Dua anggota keluarga mengajukan klaim atas tanah dan kekuasaan keluarga.\nNarasi:\n\"Tuanku, keluarga [X] sedang mengalami perselisihan. Dua calon penerus sama-sama mengklaim hak atas warisan keluarga.\nJika perkara ini dibiarkan, persatuan keluarga tersebut dapat terancam.\"\nPilihan:\n76. Mengakui penerus yang ditunjuk keluarga.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Pihak yang kalah dapat menyimpan ketidakpuasan.\n77. Menyerahkan perkara kepada Hakim Agung.\n Biaya/Syarat: 4 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin jika keputusan berdasarkan bukti.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Penyelesaian maksimal 2 turn.\n Konsekuensi/risiko: Jika bukti tidak cukup, sengketa belum dapat diselesaikan.\n78. Membagi warisan berdasarkan kesepakatan.\n Biaya/Syarat: 25 koin emas untuk mediasi.\n Efek Opinion Aristokrat: Keluarga [X] +7 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Permanen setelah kesepakatan disahkan.\n Konsekuensi/risiko: Pembagian wilayah kekuasaan perlu mengikuti aturan status kota yang berlaku.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menciptakan kota atau wilayah baru."
 },
 {
  "id": "AR-004",
  "title": "Fitnah di Balik Jamuan Bangsawan",
  "category": "aristokrat",
  "pages": [
   66
  ],
  "sourceText": "Prasyarat: Minimal dua keluarga aristokrat aktif; turn ≥ 8.\nPemicu: Penasihat Utama menerima laporan bahwa seorang bangsawan menyebarkan tuduhan palsu terhadap keluarga\nlain.\nNarasi:\n\"Tuanku, jamuan bangsawan yang seharusnya mempererat hubungan justru menjadi tempat penyebaran fitnah. Keluarga [X]\nmenuduh keluarga [Y] melakukan pengkhianatan terhadap kerajaan, tetapi belum ada bukti yang mendukung tuduhan tersebut.\"\nPilihan:\n79. Meminta kedua keluarga menghentikan perselisihan.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −2 poin; keluarga [Y] +2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Flag \"Ketegangan Keluarga\" selama 2 turn.\n Konsekuensi/risiko: Perselisihan dapat kembali muncul.\n80. Melakukan penyelidikan resmi.\n Biaya/Syarat: 3 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin jika tuduhan terbukti palsu; keluarga [Y] +5 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Hasil pemeriksaan 2 turn kemudian.\n Konsekuensi/risiko: Jika tuduhan ternyata benar, perkara berubah menjadi penyelidikan terhadap keluarga [Y].\n81. Menghukum penyebar fitnah jika terbukti bersalah.\n Biaya/Syarat: 4 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga pelaku −8 poin; keluarga korban +6 poin.\n Efek langsung lain: Supremasi Hukum +2 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Memerlukan bukti yang cukup dan prosedur peradilan yang adil.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Perubahan Opinion diterapkan kepada keluarga yang benar-benar terlibat."
 },
 {
  "id": "AR-005",
  "title": "Duel Kehormatan di Halaman Istana",
  "category": "aristokrat",
  "pages": [
   66,
   67
  ],
  "sourceText": "Prasyarat: Minimal dua keluarga aristokrat aktif.\nPemicu: Dua bangsawan terlibat duel setelah perselisihan mengenai kehormatan keluarga.\nNarasi:\n\"Tuanku, dua bangsawan telah menghunus pedang di halaman istana. Keduanya menolak mengalah karena menganggap\nkehormatan keluarga mereka telah dihina. Para pengawal berhasil menghentikan duel sebelum perkara menjadi lebih besar.\"\nPilihan:\n82. Melarang duel dan memulangkan kedua bangsawan.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −3 poin; keluarga [Y] −3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Kedua keluarga dapat kembali berselisih.\n83. Mengadili pelaku berdasarkan bukti.\n Biaya/Syarat: 3 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga yang terbukti bersalah −7 poin; keluarga lainnya +3 poin.\n Efek langsung lain: Supremasi Hukum +2 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Jika kedua pihak terbukti sama-sama bersalah, keduanya menerima keputusan yang sepadan.\n84. Mengadakan mediasi kehormatan.\n Biaya/Syarat: 20 koin emas.\n Efek Opinion Aristokrat: Kedua keluarga +4 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Flag \"Perdamaian Keluarga\" selama 3 turn.\n Konsekuensi/risiko: Jika salah satu pihak melanggar kesepakatan, mediasi dianggap gagal.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menetapkan hukuman mati atau ambang pemberontakan baru."
 },
 {
  "id": "AR-006",
  "title": "Bendahara Adipati yang Korup",
  "category": "aristokrat",
  "pages": [
   67
  ],
  "sourceText": "Prasyarat: Terdapat kota berstatus Kadipaten; Hakim Agung tersedia.\nPemicu: Hakim Agung menerima laporan mengenai penyalahgunaan uang oleh pejabat yang bekerja untuk seorang Adipati.\nNarasi:\n\"Tuanku, terdapat ketidaksesuaian dalam laporan keuangan Kadipaten milik keluarga [X]. Seorang pejabat diduga mengambil\nuang yang seharusnya digunakan untuk kepentingan pemerintahan. Namun, Adipati terkait membantah tuduhan tersebut.\"\nPilihan:\n85. Melakukan audit tanpa penindakan terlebih dahulu.\n Biaya/Syarat: 2 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] −2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Audit berlangsung 2 turn.\n Konsekuensi/risiko: Jika ditemukan bukti, AR-007 dapat muncul.\n86. Mengadili pejabat jika terbukti bersalah.\n Biaya/Syarat: 4 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin jika keluarga bekerja sama; −3 poin jika keluarga terbukti melindungi pelaku.\n Efek langsung lain: Supremasi Hukum +3 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Pemulihan uang hanya dapat dilakukan sebesar jumlah yang terbukti diselewengkan.\n87. Menyelesaikan perkara secara internal.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] +2 poin.\n Efek langsung lain: Opinion Rakyat kota −4 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Flag \"Dugaan Korupsi Belum Tuntas\" selama 3 turn.\nEvent lanjutan: AR-007 jika audit menemukan bukti penyalahgunaan.\nCatatan konsistensi: Denda dan sitaan hanya diberikan jika pelanggaran terbukti."
 },
 {
  "id": "AR-007",
  "title": "Adipati Menyalahgunakan Kekuasaan",
  "category": "aristokrat",
  "pages": [
   67,
   68
  ],
  "sourceText": "Prasyarat: Kota berstatus Kadipaten; keluarga penguasa memiliki Opinion Aristokrat di bawah 60 atau audit AR-006\nmenemukan pelanggaran.\nPemicu: Penasihat Utama melaporkan bahwa seorang Adipati menggunakan kedudukannya untuk menguntungkan keluarga\nsendiri.\nNarasi:\n\"Tuanku, seorang Adipati diduga menggunakan kekuasaannya untuk memberikan keuntungan kepada kerabatnya. Beberapa\nbangsawan lain mulai mempertanyakan apakah jabatan Adipati masih dijalankan demi kepentingan kerajaan.\"\nPilihan:\n88. Memberikan peringatan resmi.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Flag \"Pengawasan Adipati\" selama 3 turn.\n Konsekuensi/risiko: Pelanggaran berulang dapat memicu pemeriksaan hukum.\n89. Mengadili Adipati berdasarkan bukti.\n Biaya/Syarat: 5 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] −8 poin jika terbukti bersalah; keluarga lain +3 poin.\n Efek langsung lain: Supremasi Hukum +3 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Pencabutan jabatan memerlukan keputusan pemerintahan tersendiri.\n90. Mencabut jabatan Adipati.\n Biaya/Syarat: 5 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −15 poin.\n Efek langsung lain: Jabatan Adipati dicabut.\n Efek per turn/durasi: Permanen sampai ada pengangkatan baru.\n Konsekuensi/risiko: Keluarga lain dapat menilai keputusan ini sebagai peringatan politik.\nEvent lanjutan: AR-008 jika keluarga menolak keputusan pencabutan.\nCatatan konsistensi: Penalti −15 mengikuti aturan pencabutan jabatan Adipati tanpa alasan sah. Jika terbukti ada alasan\nhukum yang sah, penerapan penalti perlu mengikuti aturan pencabutan yang berlaku."
 },
 {
  "id": "AR-008",
  "title": "Bangsawan Menolak Perintah Raja",
  "category": "aristokrat",
  "pages": [
   68
  ],
  "sourceText": "Prasyarat: Opinion Aristokrat keluarga terkait 25–59; terdapat perintah resmi yang belum dilaksanakan.\nPemicu: Seorang kepala keluarga aristokrat menolak menjalankan perintah pemerintahan raja.\nNarasi:\n\"Tuanku, keluarga [X] menolak melaksanakan perintah yang telah dikeluarkan istana. Mereka beralasan bahwa perintah\ntersebut merugikan kepentingan keluarga. Sikap ini mulai menimbulkan pertanyaan mengenai kewibawaan kerajaan.\"\nPilihan:\n91. Mengirim utusan untuk meminta penjelasan.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Menunggu jawaban 1 turn.\n Konsekuensi/risiko: Penolakan dapat berlanjut.\n92. Mengeluarkan perintah resmi kedua.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −5 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tenggat pelaksanaan 2 turn.\n Konsekuensi/risiko: Penolakan berikutnya dapat memicu pemeriksaan Supremasi Hukum.\n93. Membatalkan perintah demi menghindari konflik.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Kebijakan yang dibatalkan tidak dapat memberikan manfaat yang direncanakan.\nEvent lanjutan: AR-009 jika perintah kedua tetap ditolak.\nCatatan konsistensi: Tidak otomatis memicu pemberontakan."
 },
 {
  "id": "AR-009",
  "title": "Konspirasi di Ruang Dewan",
  "category": "aristokrat",
  "pages": [
   68,
   69
  ],
  "sourceText": "Prasyarat: Turn ≥ 15; minimal dua keluarga aristokrat aktif; terdapat flag konflik keluarga atau Opinion Aristokrat salah satu\nkeluarga di bawah 40.\nPemicu: Penasihat Utama menemukan pertemuan rahasia beberapa bangsawan yang diduga membicarakan pergantian\npenguasa.\nNarasi:\n\"Tuanku, beberapa bangsawan diketahui mengadakan pertemuan tertutup tanpa sepengetahuan istana. Isi pembicaraan\nmereka belum diketahui secara pasti, tetapi terdapat dugaan bahwa mereka sedang menyusun rencana untuk mengurangi\npengaruh kerajaan.\"\nPilihan:\n94. Mengawasi pertemuan secara diam-diam.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −3 poin.\n Efek langsung lain: Flag \"Konspirasi Terpantau\".\n Efek per turn/durasi: 2 turn.\n Konsekuensi/risiko: Jika tidak ditemukan bukti, pengawasan dapat dianggap sebagai tindakan mencurigai bangsawan\ntanpa\nalasan.\n95. Memulai penyelidikan resmi.\n Biaya/Syarat: 5 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] −5 poin; keluarga lain +3 poin.\n Efek langsung lain: Supremasi Hukum +2 poin jika penyelidikan sah.\n Efek per turn/durasi: 2 turn.\n Konsekuensi/risiko: Hasil pemeriksaan dapat mengungkap atau membebaskan pihak yang dicurigai.\n96. Mengundang para bangsawan ke pertemuan terbuka.\n Biaya/Syarat: 30 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +4 poin.\n Efek langsung lain: Opinion Rakyat kota terkait +1 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Para bangsawan dapat menolak undangan.\nEvent lanjutan: AR-010 jika penyelidikan menemukan bukti konspirasi.\nCatatan konsistensi: Konspirasi tidak langsung berarti pemberontakan. Dibutuhkan proses lanjutan."
 },
 {
  "id": "AR-010",
  "title": "Pengkhianatan Orang Kepercayaan",
  "category": "aristokrat",
  "pages": [
   69
  ],
  "sourceText": "Prasyarat: AR-009 menghasilkan bukti konspirasi; terdapat anggota keluarga aristokrat yang menjadi pejabat atau penasihat\nkerajaan.\nPemicu: Hasil penyelidikan menunjukkan bahwa seseorang dalam lingkungan istana memberikan informasi rahasia kepada\npihak yang berseberangan dengan raja.\nNarasi:\n\"Tuanku, penyelidikan menemukan bahwa salah satu orang kepercayaan istana telah membocorkan informasi pemerintahan.\nNama keluarga [X] muncul dalam laporan tersebut. Kini raja harus menentukan apakah hubungan politik keluarga itu masih\ndapat dipertahankan.\"\nPilihan:\n97. Memecat pejabat dari tugas istana.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −6 poin.\n Efek langsung lain: Jabatan pejabat tersebut berakhir.\n Efek per turn/durasi: Permanen.\n Konsekuensi/risiko: Keluarga terkait dapat menuntut penjelasan.\n98. Mengadili pelaku berdasarkan bukti.\n Biaya/Syarat: 5 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] −10 poin jika terbukti bersalah; keluarga lain +3 poin.\n Efek langsung lain: Supremasi Hukum +3 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Tidak boleh menjatuhkan hukuman tanpa prosedur yang adil.\n99. Memberikan kesempatan untuk mengungkap jaringan konspirasi.\n Biaya/Syarat: 2 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] +2 poin.\n Efek langsung lain: Flag \"Saksi Konspirasi\".\n Efek per turn/durasi: 2 turn.\n Konsekuensi/risiko: Jika informasi tidak terbukti, perkara tetap harus diproses berdasarkan bukti awal.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menetapkan hukuman mati secara otomatis."
 },
 {
  "id": "AR-011",
  "title": "Tuntutan Hak Istimewa Bangsawan",
  "category": "aristokrat",
  "pages": [
   69,
   70
  ],
  "sourceText": "Prasyarat: Minimal dua keluarga aristokrat aktif; turn ≥ 8.\nPemicu: Sekelompok bangsawan menuntut hak istimewa dalam pemerintahan kerajaan.\nNarasi:\n\"Tuanku, beberapa keluarga bangsawan mengajukan tuntutan agar mereka memperoleh hak lebih besar dalam urusan\npemerintahan. Mereka menganggap kontribusi keluarga mereka terhadap kerajaan belum mendapatkan penghargaan yang\nsepadan.\"\nPilihan:\n100. Menolak tuntutan tersebut.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −5 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Tuntutan dapat diajukan kembali setelah 5 turn.\n101. Memenuhi sebagian tuntutan yang sah.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Hak istimewa yang disetujui dicatat.\n Efek per turn/durasi: Permanen sesuai isi hak istimewa.\n Konsekuensi/risiko: Hak tersebut tidak boleh bertentangan dengan kewenangan raja.\n102. Meminta mereka menyampaikan bukti kontribusi.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Evaluasi 2 turn.\n Konsekuensi/risiko: Tuntutan dapat ditolak jika tidak memiliki dasar.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Pemenuhan tuntutan hanya memberikan perubahan Opinion satu kali, tidak setiap turn."
 },
 {
  "id": "AR-012",
  "title": "Utang Bangsawan yang Tidak Dibayar",
  "category": "aristokrat",
  "pages": [
   70
  ],
  "sourceText": "Prasyarat: Terdapat keluarga aristokrat yang pernah menerima pinjaman kerajaan; pinjaman telah jatuh tempo.\nPemicu: Bendahara melaporkan bahwa keluarga [X] belum melunasi pinjamannya.\nNarasi:\n\"Tuanku, keluarga [X] telah melewati batas waktu pembayaran pinjaman kerajaan. Mereka meminta tambahan waktu, tetapi\nBendahara mengingatkan bahwa penundaan dapat merugikan kas kerajaan.\"\nPilihan:\n103. Memberikan perpanjangan waktu.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin.\n Efek langsung lain: Jadwal pembayaran diperpanjang 2 turn.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Jika tetap tidak membayar, penalti keterlambatan berlanjut sesuai aturan pinjaman.\n104. Menagih pinjaman sesuai perjanjian.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −5 poin.\n Efek langsung lain: Kas kerajaan + nilai pembayaran yang benar-benar diterima.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Jika tidak mampu membayar, utang tetap tercatat.\n105. Mengajukan penyelesaian melalui perjanjian baru.\n Biaya/Syarat: 10 koin emas untuk administrasi.\n Efek Opinion Aristokrat: Keluarga [X] +4 poin.\n Efek langsung lain: Jadwal pembayaran disusun ulang.\n Efek per turn/durasi: Sesuai perjanjian.\n Konsekuensi/risiko: Tidak menghapus pokok utang secara otomatis.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak memberikan bonus +3 pinjaman lagi karena pinjaman telah diberikan sebelumnya."
 },
 {
  "id": "AR-013",
  "title": "Skandal Permaisuri",
  "category": "aristokrat",
  "pages": [
   70,
   71
  ],
  "sourceText": "Prasyarat: Permaisuri aktif; terdapat laporan atau rumor mengenai hubungan yang mencoreng kehormatan keluarga\nkerajaan.\nPemicu: Sebuah rumor mengenai kehidupan pribadi permaisuri mulai menyebar di kalangan bangsawan.\nNarasi:\n\"Tuanku, nama permaisuri sedang menjadi bahan pembicaraan di kalangan istana. Beberapa bangsawan mempertanyakan\nkebenaran rumor tersebut. Jika tidak ditangani dengan hati-hati, persoalan ini dapat merusak hubungan keluarga kerajaan\ndengan para aristokrat.\"\nPilihan:\n106. Membiarkan rumor mereda dengan sendirinya.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Flag \"Rumor Istana\" selama 3 turn.\n Konsekuensi/risiko: Rumor dapat berkembang.\n107. Memeriksa tuduhan secara resmi.\n Biaya/Syarat: 4 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin jika tuduhan tidak terbukti.\n Efek langsung lain: Supremasi Hukum +2 poin jika proses berjalan adil.\n Efek per turn/durasi: 2 turn.\n Konsekuensi/risiko: Tuduhan yang terbukti memerlukan event lanjutan.\n108. Mengadakan pertemuan keluarga kerajaan.\n Biaya/Syarat: 30 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +4 poin.\n Efek langsung lain: Opinion Rakyat kota terkait +2 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Pertemuan tidak otomatis membuktikan kebenaran rumor.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Skandal tidak otomatis membatalkan pernikahan dinasti."
 },
 {
  "id": "AR-014",
  "title": "Penghinaan terhadap Lambang Kerajaan",
  "category": "aristokrat",
  "pages": [
   71
  ],
  "sourceText": "Prasyarat: Minimal satu keluarga aristokrat memiliki jabatan atau kedudukan penting.\nPemicu: Seorang bangsawan secara terbuka menghina lambang kerajaan dalam suatu pertemuan.\nNarasi:\n\"Tuanku, seorang bangsawan telah memperlihatkan sikap tidak hormat terhadap lambang kerajaan. Tindakan tersebut\ndisaksikan oleh sejumlah keluarga bangsawan. Sebagian meminta raja mengambil tindakan, sementara yang lain\nmenganggapnya sebagai persoalan pribadi.\"\nPilihan:\n109. Meminta permintaan maaf secara terbuka.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −3 poin.\n Efek langsung lain: Opinion Rakyat kota terkait +1 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Pelaku dapat menolak.\n110. Mengajukan perkara pelanggaran kehormatan kerajaan.\n Biaya/Syarat: 3 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] −6 poin jika terbukti bersalah.\n Efek langsung lain: Supremasi Hukum +2 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Memerlukan bukti dan prosedur yang adil.\n111. Menyelesaikan perkara secara pribadi.\n Biaya/Syarat: 20 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Tidak ada pengakuan kesalahan secara terbuka.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menciptakan indikator kehormatan baru."
 },
 {
  "id": "AR-015",
  "title": "Perebutan Pengaruh di Istana",
  "category": "aristokrat",
  "pages": [
   71,
   72
  ],
  "sourceText": "Prasyarat: Minimal dua keluarga aristokrat memiliki anggota yang menduduki jabatan kerajaan.\nPemicu: Dua kelompok bangsawan berusaha memengaruhi keputusan Penasihat Utama.\nNarasi:\n\"Tuanku, persaingan antarkeluarga semakin terlihat dalam rapat pemerintahan. Keluarga [X] dan [Y] sama-sama ingin\nmemperoleh pengaruh lebih besar dalam pengambilan keputusan kerajaan.\"\nPilihan:\n112. Mempertahankan susunan pejabat saat ini.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −2 poin; keluarga [Y] −2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Persaingan tetap berlangsung.\n113. Mengevaluasi kinerja pejabat.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga yang memperoleh penilaian baik +4 poin; keluarga yang terbukti menyalahgunakan\njabatan\n−4 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Evaluasi 1 turn.\n Konsekuensi/risiko: Perubahan jabatan memerlukan keputusan terpisah.\n114. Membatasi campur tangan keluarga dalam rapat.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Kedua keluarga −5 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Kebijakan berlaku permanen sampai dicabut.\n Konsekuensi/risiko: Pengaruh keluarga terhadap pemerintahan berkurang.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak mengubah kualitas pejabat secara otomatis."
 },
 {
  "id": "AR-016",
  "title": "Kastil yang Diklaim Dua Keluarga",
  "category": "aristokrat",
  "pages": [
   72
  ],
  "sourceText": "Prasyarat: Terdapat Kastil yang kepemilikannya sedang disengketakan; minimal dua keluarga aristokrat aktif.\nPemicu: Dua keluarga mengajukan dokumen yang berbeda mengenai kepemilikan Kastil.\nNarasi:\n\"Tuanku, kedua keluarga sama-sama mengklaim hak atas sebuah Kastil. Masing-masing membawa dokumen yang dianggap\nsah. Jika raja memihak salah satu keluarga tanpa pemeriksaan, keputusan tersebut dapat menimbulkan ketidakpuasan.\"\nPilihan:\n115. Mempertahankan kepemilikan sementara.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Kedua keluarga −2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Sengketa ditunda 2 turn.\n Konsekuensi/risiko: Tidak ada perubahan kepemilikan selama penundaan.\n116. Menyerahkan perkara kepada Hakim Agung.\n Biaya/Syarat: 4 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga yang terbukti benar +5 poin; keluarga yang kalah −4 poin.\n Efek langsung lain: Supremasi Hukum +2 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Kepemilikan mengikuti hasil pemeriksaan.\n117. Mengadakan kesepakatan penggunaan bersama.\n Biaya/Syarat: 25 koin emas.\n Efek Opinion Aristokrat: Kedua keluarga +4 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: 3 turn.\n Konsekuensi/risiko: Kepemilikan resmi tidak berubah.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak memberikan Kastil baru atau bonus +4 karena tidak ada tindakan pemberian Kastil."
 },
 {
  "id": "AR-017",
  "title": "Pernikahan Dinasti yang Dikhianati",
  "category": "aristokrat",
  "pages": [
   72,
   73
  ],
  "sourceText": "Prasyarat: Terdapat ikatan royal marriage aktif antara keluarga kerajaan dan keluarga aristokrat.\nPemicu: Salah satu pihak mengajukan pembatalan sepihak terhadap ikatan pernikahan dinasti.\nNarasi:\n\"Tuanku, sebuah keluarga bangsawan mengumumkan keinginannya membatalkan ikatan pernikahan dengan keluarga\nkerajaan. Keputusan tersebut mengejutkan istana karena pernikahan itu sebelumnya menjadi dasar hubungan politik kedua\nkeluarga.\"\nPilihan:\n118. Menolak pembatalan sepihak.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −5 poin.\n Efek langsung lain: Ikatan pernikahan tetap tercatat.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Perselisihan keluarga dapat berlanjut.\n119. Menyetujui pembatalan melalui kesepakatan.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −3 poin.\n Efek langsung lain: Ikatan pernikahan berakhir jika seluruh pihak menyetujui.\n Efek per turn/durasi: Permanen.\n Konsekuensi/risiko: Hak dan kewajiban dinasti yang telah terbentuk perlu diperiksa.\n120. Mengadakan perundingan keluarga.\n Biaya/Syarat: 30 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: 2 turn.\n Konsekuensi/risiko: Jika tidak tercapai kesepakatan, permintaan pembatalan tetap berlaku.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak memberikan penalti pembatalan sepihak −15 karena pilihan 2 merupakan pembatalan\nberdasarkan kesepakatan."
 },
 {
  "id": "AR-018",
  "title": "Anak Bangsawan Menghina Pewaris Takhta",
  "category": "aristokrat",
  "pages": [
   73
  ],
  "sourceText": "Prasyarat: Terdapat penerus kerajaan dan anak dari keluarga aristokrat.\nPemicu: Seorang anak bangsawan menghina penerus kerajaan di hadapan anggota istana.\nNarasi:\n\"Tuanku, seorang anak dari keluarga [X] telah menghina pewaris takhta dalam sebuah pertemuan. Orang tua anak tersebut\nmeminta agar perkara diselesaikan sebagai kesalahpahaman antaranak, tetapi beberapa bangsawan menuntut adanya\npermintaan maaf.\"\nPilihan:\n121. Meminta keluarga memberikan permintaan maaf.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Hubungan antarkeluarga masih dapat memburuk.\n122. Mengadakan pertemuan keluarga.\n Biaya/Syarat: 20 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +4 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Membutuhkan kesediaan kedua keluarga.\n123. Mengeluarkan teguran resmi.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −5 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga dapat menganggap teguran terlalu keras.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak memberikan hukuman pidana otomatis kepada anak."
 },
 {
  "id": "AR-019",
  "title": "Penyalahgunaan Gelar Kebangsawanan",
  "category": "aristokrat",
  "pages": [
   73,
   74
  ],
  "sourceText": "Prasyarat: Terdapat keluarga aristokrat dengan gelar resmi.\nPemicu: Seorang anggota keluarga menggunakan gelar kebangsawanan untuk memperoleh keuntungan yang tidak sah.\nNarasi:\n\"Tuanku, laporan menunjukkan bahwa seorang anggota keluarga [X] menggunakan gelar kebangsawanannya untuk memaksa\npihak lain memberikan keuntungan pribadi. Keluarga tersebut meminta agar perkara tidak dibawa ke pengadilan.\"\nPilihan:\n124. Memberikan teguran kepada keluarga.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Pelanggaran berulang dapat diperiksa kembali.\n125. Melakukan penyelidikan hukum.\n Biaya/Syarat: 4 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] −7 poin jika terbukti bersalah; keluarga lain +2 poin.\n Efek langsung lain: Supremasi Hukum +3 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Memerlukan bukti yang sah.\n126. Meminta keluarga mengganti kerugian korban.\n Biaya/Syarat: Ganti rugi sebesar nilai kerugian yang terbukti.\n Efek Opinion Aristokrat: Keluarga [X] +2 poin.\n Efek langsung lain: Kas kerajaan tidak menerima uang ganti rugi; pembayaran diberikan kepada korban.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Jika keluarga menolak, perkara dapat dilanjutkan ke pengadilan.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Ganti rugi tidak dihitung sebagai pendapatan kerajaan."
 },
 {
  "id": "AR-020",
  "title": "Keluarga Bangsawan Mengancam Memisahkan Diri",
  "category": "aristokrat",
  "pages": [
   74
  ],
  "sourceText": "Prasyarat: Opinion Aristokrat keluarga 10–24; keluarga memiliki kota berstatus Kadipaten atau pasukan keluarga.\nPemicu: Kepala keluarga mengancam tidak lagi mengakui kewenangan raja.\nNarasi:\n\"Tuanku, kepala keluarga [X] mengirim pesan bahwa keluarganya tidak lagi bersedia mengikuti kebijakan istana. Mereka\nmenyatakan bahwa perlakuan kerajaan telah merugikan kehormatan dan kedudukan keluarga.\"\nPilihan:\n127. Mengirim utusan untuk berunding.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +4 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Negosiasi 2 turn.\n Konsekuensi/risiko: Jika negosiasi gagal, ancaman tetap berlaku.\n128. Menuntut keluarga mematuhi kewajiban kerajaan.\n Biaya/Syarat: 4 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −7 poin.\n Efek langsung lain: Flag \"Penolakan Kewenangan\".\n Efek per turn/durasi: 2 turn.\n Konsekuensi/risiko: Jika Opinion tetap berada pada rentang bermusuhan, pemeriksaan intrik keluarga mengikuti sistem\nOpinion yang sudah ada.\n129. Menawarkan penyelesaian atas tuntutan yang sah.\n Biaya/Syarat: 50 koin emas maksimal sesuai tuntutan yang disetujui.\n Efek Opinion Aristokrat: Keluarga [X] +7 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Sesuai kesepakatan.\n Konsekuensi/risiko: Tidak boleh memberikan hak yang bertentangan dengan hukum kerajaan.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Pemberontakan tidak otomatis terjadi hanya karena ancaman.\nBAGIAN II — EVENT NETRAL / ABU-ABU (15 EVENT)"
 },
 {
  "id": "AR-021",
  "title": "Permintaan Pinjaman Keluarga Bangsawan",
  "category": "aristokrat",
  "pages": [
   74,
   75
  ],
  "sourceText": "Jenis: Netral\nPrasyarat: Kas kerajaan mencukupi; terdapat keluarga aristokrat aktif.\nPemicu: Kepala keluarga [X] meminta pinjaman untuk memenuhi kebutuhan keluarganya.\nNarasi:\n\"Tuanku, keluarga [X] mengajukan permohonan pinjaman kepada kerajaan. Mereka berjanji mengembalikan uang tersebut\nsesuai jadwal, tetapi Bendahara mengingatkan bahwa setiap pinjaman tetap memiliki risiko keterlambatan.\"\nPilihan:\n130. Menolak permohonan.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga dapat mencari sumber pinjaman lain.\n131. Memberikan pinjaman sebesar 100 koin emas.\n Biaya/Syarat: 100 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin.\n Efek langsung lain: Kas kerajaan −100; utang tercatat.\n Efek per turn/durasi: Sesuai jadwal pembayaran yang disepakati.\n Konsekuensi/risiko: Keterlambatan mengikuti aturan pinjaman.\n132. Memberikan pinjaman lebih kecil sebesar 50 koin emas.\n Biaya/Syarat: 50 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin.\n Efek langsung lain: Kas kerajaan −50; utang tercatat.\n Efek per turn/durasi: Sesuai jadwal pembayaran.\n Konsekuensi/risiko: Kebutuhan keluarga mungkin tidak terpenuhi sepenuhnya.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Bonus +3 diberikan satu kali ketika uang diterima. Tidak ada bonus pinjaman tambahan untuk pilihan 3."
 },
 {
  "id": "AR-022",
  "title": "Dua Keluarga Menginginkan Jabatan Adipati",
  "category": "aristokrat",
  "pages": [
   75
  ],
  "sourceText": "Prasyarat: Terdapat jabatan Adipati yang kosong atau rencana pembentukan Kadipaten.\nPemicu: Dua keluarga aristokrat mengajukan anggota keluarga masing-masing untuk jabatan Adipati.\nNarasi:\n\"Tuanku, dua keluarga bangsawan mengajukan calon Adipati. Keduanya memiliki alasan yang kuat dan menganggap keluarga\nmasing-masing lebih pantas menerima tanggung jawab tersebut.\"\nPilihan:\n133. Memilih keluarga yang memiliki hubungan paling lama dengan kerajaan.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga terpilih menerima bonus tindakan +15; keluarga yang tidak terpilih −4 poin.\n Efek langsung lain: Pengangkatan Adipati.\n Efek per turn/durasi: Permanen selama jabatan berlaku.\n Konsekuensi/risiko: Keluarga yang tidak terpilih dapat mengajukan tuntutan.\n134. Memilih berdasarkan kualitas calon.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga terpilih menerima bonus tindakan +15; keluarga yang tidak terpilih −2 poin.\n Efek langsung lain: Pengangkatan Adipati.\n Efek per turn/durasi: Permanen selama jabatan berlaku.\n Konsekuensi/risiko: Memerlukan penilaian calon yang jelas.\n135. Menunda keputusan.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Kedua keluarga −2 poin.\n Efek langsung lain: Jabatan tetap kosong.\n Efek per turn/durasi: 2 turn.\n Konsekuensi/risiko: Persaingan tetap berlangsung.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Bonus +15 adalah bonus tindakan pengangkatan Adipati, bukan bonus event tambahan."
 },
 {
  "id": "AR-023",
  "title": "Tuntutan Pengembalian Kastil",
  "category": "aristokrat",
  "pages": [
   75,
   76
  ],
  "sourceText": "Prasyarat: Terdapat Kastil yang sebelumnya dimiliki keluarga aristokrat dan kemudian diambil alih kerajaan.\nPemicu: Keluarga [X] meminta agar Kastil yang pernah dimiliki leluhurnya dikembalikan.\nNarasi:\n\"Tuanku, keluarga [X] meminta pengembalian sebuah Kastil yang dahulu menjadi milik keluarga mereka. Mereka menganggap\npengambilalihan tersebut tidak adil, sedangkan pihak kerajaan menyatakan bahwa Kastil itu kini merupakan aset\npemerintahan.\"\nPilihan:\n136. Menolak tuntutan.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −5 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga dapat mengajukan perkara hukum.\n137. Mengembalikan Kastil melalui keputusan resmi.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Bonus tindakan pemberian Kastil +4 poin.\n Efek langsung lain: Kepemilikan Kastil berpindah kepada keluarga [X].\n Efek per turn/durasi: Bonus bertahan selama kepemilikan sah.\n Konsekuensi/risiko: Kerajaan kehilangan kendali langsung atas aset tersebut.\n138. Memberikan kompensasi 60 koin emas.\n Biaya/Syarat: 60 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Kepemilikan Kastil tidak berubah.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga dapat menilai kompensasi belum mencukupi.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Bonus +4 merupakan efek tindakan pemberian Kastil, bukan bonus tambahan."
 },
 {
  "id": "AR-024",
  "title": "Bangsawan Meminta Hak Perdagangan",
  "category": "aristokrat",
  "pages": [
   76
  ],
  "sourceText": "Prasyarat: Keluarga aristokrat memiliki kota dengan Pasar atau hubungan perdagangan aktif.\nPemicu: Keluarga [X] meminta hak mengelola kegiatan perdagangan di wilayah kekuasaannya.\nNarasi:\n\"Tuanku, keluarga [X] meminta izin untuk memperoleh peran lebih besar dalam perdagangan wilayahnya. Mereka berjanji\nmeningkatkan aktivitas ekonomi, tetapi Bendahara mengingatkan bahwa kewenangan perdagangan harus tetap berada dalam\naturan kerajaan.\"\nPilihan:\n139. Menolak permintaan.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga dapat mengajukan tuntutan baru.\n140. Memberikan izin perdagangan terbatas.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Tidak ada perubahan rumus pajak atau pendapatan.\n Efek per turn/durasi: 4 turn.\n Konsekuensi/risiko: Pelaksanaan harus mengikuti kebijakan perdagangan yang berlaku.\n141. Meminta keluarga mengajukan rencana usaha.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] +2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Evaluasi 2 turn.\n Konsekuensi/risiko: Tidak ada izin otomatis.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak memberikan modifier pajak baru yang bertumpuk dengan Pasar."
 },
 {
  "id": "AR-025",
  "title": "Perselisihan Batas Wilayah Keluarga",
  "category": "aristokrat",
  "pages": [
   76,
   77
  ],
  "sourceText": "Prasyarat: Dua keluarga aristokrat memiliki kota atau wilayah kekuasaan yang berdekatan.\nPemicu: Kedua keluarga saling mengklaim batas wilayah yang sama.\nNarasi:\n\"Tuanku, keluarga [X] dan [Y] berselisih mengenai batas wilayah kekuasaan mereka. Kedua pihak membawa catatan yang\nberbeda dan meminta kerajaan menentukan batas yang sah.\"\nPilihan:\n142. Mempertahankan batas yang tercatat saat ini.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −2 poin; keluarga [Y] +2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Permanen.\n Konsekuensi/risiko: Keluarga yang dirugikan dapat mengajukan bukti baru.\n143. Melakukan pemeriksaan dokumen.\n Biaya/Syarat: 3 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga yang terbukti benar +5 poin; pihak lain −3 poin.\n Efek langsung lain: Supremasi Hukum +2 poin.\n Efek per turn/durasi: 2 turn.\n Konsekuensi/risiko: Hasil mengikuti bukti yang tersedia.\n144. Membuat kesepakatan bersama.\n Biaya/Syarat: 20 koin emas.\n Efek Opinion Aristokrat: Kedua keluarga +4 poin.\n Efek langsung lain: Batas wilayah disepakati tanpa perubahan status kota.\n Efek per turn/durasi: Permanen.\n Konsekuensi/risiko: Membutuhkan persetujuan kedua pihak.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menciptakan status kota baru."
 },
 {
  "id": "AR-026",
  "title": "Bangsawan Meminta Pengampunan",
  "category": "aristokrat",
  "pages": [
   77
  ],
  "sourceText": "Prasyarat: Terdapat anggota keluarga aristokrat yang pernah melakukan pelanggaran dan belum menyelesaikan\nkonsekuensi hukumnya.\nPemicu: Keluarga [X] mengajukan permohonan pengampunan kepada raja.\nNarasi:\n\"Tuanku, keluarga [X] memohon agar anggota keluarganya diberikan pengampunan. Mereka mengakui bahwa telah terjadi\npelanggaran, tetapi meminta raja mempertimbangkan jasa keluarga tersebut terhadap keraj aan.\"\nPilihan:\n145. Menolak permohonan.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −5 poin.\n Efek langsung lain: Proses hukum tetap berjalan.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Hubungan dengan keluarga memburuk.\n146. Memberikan pengampunan terbatas sesuai kewenangan raja.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Hukuman yang dapat diampuni disesuaikan.\n Efek per turn/durasi: Permanen untuk keputusan tersebut.\n Konsekuensi/risiko: Tidak menghapus kewajiban ganti rugi atau hak korban secara otomatis.\n147. Meminta Hakim Agung meninjau perkara.\n Biaya/Syarat: 3 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] +2 poin.\n Efek langsung lain: Pemeriksaan ulang perkara.\n Efek per turn/durasi: 2 turn.\n Konsekuensi/risiko: Permohonan dapat ditolak berdasarkan bukti.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Pengampunan tidak boleh mengabaikan proses hukum yang telah ditetapkan."
 },
 {
  "id": "AR-027",
  "title": "Perjanjian Pernikahan Dua Keluarga",
  "category": "aristokrat",
  "pages": [
   77,
   78
  ],
  "sourceText": "Prasyarat: Dua keluarga aristokrat memiliki anggota yang memenuhi syarat menikah.\nPemicu: Kedua keluarga menawarkan pernikahan untuk mempererat hubungan politik.\nNarasi:\n\"Tuanku, keluarga [X] dan [Y] mengajukan rencana pernikahan antarkeluarga. Pernikahan tersebut dapat mempererat\nhubungan mereka, tetapi masing-masing keluarga juga memiliki kepentingan mengenai keturunan dan warisan.\"\nPilihan:\n148. Menolak rencana pernikahan.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Kedua keluarga −2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Hubungan kedua keluarga tidak mengalami perubahan.\n149. Menyetujui royal marriage.\n Biaya/Syarat: 4 Poin Diplomasi.\n Efek Opinion Aristokrat: Keluarga [X] +40 poin; keluarga [Y] +40 poin.\n Efek langsung lain: Ikatan dinasti terbentuk.\n Efek per turn/durasi: Permanen sesuai status pernikahan.\n Konsekuensi/risiko: Harus memenuhi syarat karakter, persetujuan, dan klaim suksesi.\n150. Meminta kedua keluarga membuat perjanjian terlebih dahulu.\n Biaya/Syarat: 2 Poin Diplomasi.\n Efek Opinion Aristokrat: Kedua keluarga +3 poin.\n Efek langsung lain: Perundingan berlangsung 2 turn.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Royal marriage belum terjadi.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Bonus +40 hanya diberikan ketika royal marriage benar-benar disahkan."
 },
 {
  "id": "AR-028",
  "title": "Penilaian Calon Penerus Bangsawan",
  "category": "aristokrat",
  "pages": [
   78
  ],
  "sourceText": "Prasyarat: Kepala keluarga aristokrat memiliki lebih dari satu anak laki-laki atau calon penerus yang memenuhi syarat.\nPemicu: Keluarga [X] meminta raja mengakui salah satu anak sebagai penerus keluarga.\nNarasi:\n\"Tuanku, keluarga [X] memiliki beberapa calon penerus. Mereka meminta raja memberikan pengakuan terhadap salah satu\ncalon agar urusan keluarga dapat berjalan tanpa perselisihan.\"\nPilihan:\n151. Mengakui calon pilihan kepala keluarga.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin.\n Efek langsung lain: Calon tersebut dicatat sebagai penerus keluarga.\n Efek per turn/durasi: Permanen sampai keputusan sah diubah.\n Konsekuensi/risiko: Calon lain dapat merasa tidak diutamakan.\n152. Menilai calon berdasarkan kemampuan.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Penerus ditentukan berdasarkan hasil penilaian.\n Efek per turn/durasi: 1 turn.\n Konsekuensi/risiko: Keluarga dapat menolak hasil jika prosedur tidak disepakati.\n153. Membiarkan keluarga menentukan sendiri.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] +2 poin.\n Efek langsung lain: Tidak ada pengakuan resmi dari raja.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Perselisihan internal tetap menjadi tanggung jawab keluarga.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menambahkan sistem pewarisan baru."
 },
 {
  "id": "AR-029",
  "title": "Permintaan Kursi dalam Dewan Kerajaan",
  "category": "aristokrat",
  "pages": [
   78
  ],
  "sourceText": "Prasyarat: Minimal satu keluarga aristokrat aktif; terdapat urusan pemerintahan yang sedang dibahas.\nPemicu: Keluarga [X] meminta perwakilan dalam pertemuan dewan kerajaan.\nNarasi:\n\"Tuanku, keluarga [X] merasa bahwa pendapat mereka tidak cukup diperhatikan dalam pemerintahan. Mereka meminta agar\nsalah satu anggota keluarga diizinkan menghadiri rapat dewan kerajaan.\"\nPilihan:\n154. Menolak permintaan.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga dapat mengajukan tuntutan lain.\n155. Mengizinkan perwakilan hadir.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Perwakilan memperoleh hak menyampaikan pendapat, bukan hak mengambil keputusan.\n Efek per turn/durasi: 3 turn.\n Konsekuensi/risiko: Tidak boleh menggantikan kewenangan raja atau pejabat.\n156. Mengundang perwakilan hanya untuk pembahasan tertentu.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin.\n Efek langsung lain: Hak hadir terbatas pada satu rapat.\n Efek per turn/durasi: Sekali.\n Konsekuensi/risiko: Tidak memberikan jabatan baru.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menambahkan jabatan kerajaan baru."
 },
 {
  "id": "AR-030",
  "title": "Sengketa Mahar Pernikahan",
  "category": "aristokrat",
  "pages": [
   78,
   79
  ],
  "sourceText": "Prasyarat: Terdapat royal marriage atau pernikahan aristokrat yang sedang dipersiapkan.\nPemicu: Kedua keluarga berbeda pendapat mengenai jumlah dan bentuk mahar.\nNarasi:\n\"Tuanku, persiapan pernikahan antara keluarga [X] dan [Y] mengalami hambatan. Kedua keluarga tidak sepakat mengenai\nmahar yang harus diberikan. Jika tidak ditemukan jalan tengah, rencana pernikahan dapat dibatalkan.\"\nPilihan:\n157. Meminta kedua keluarga menyepakati nilai yang lebih rendah.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Kedua keluarga +2 poin.\n Efek langsung lain: Negosiasi 1 turn.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Salah satu pihak dapat menolak.\n158. Membayar sebagian mahar dari kas kerajaan.\n Biaya/Syarat: 50 koin emas.\n Efek Opinion Aristokrat: Kedua keluarga +4 poin.\n Efek langsung lain: Kas kerajaan −50.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Royal marriage tetap memerlukan persetujuan dan pengesahan tersendiri.\n159. Membiarkan kedua keluarga menyelesaikan sendiri.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −2 poin; keluarga [Y] −2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: 2 turn.\n Konsekuensi/risiko: Rencana pernikahan dapat tertunda.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Mahar bukan biaya otomatis royal marriage dalam sistem inti; angka di sini merupakan biaya event\nyang diusulkan."
 },
 {
  "id": "AR-031",
  "title": "Permintaan Perlindungan dari Keluarga Aristokrat",
  "category": "aristokrat",
  "pages": [
   79
  ],
  "sourceText": "Prasyarat: Terdapat keluarga aristokrat yang memiliki kota atau Kastil.\nPemicu: Keluarga [X] meminta bantuan kerajaan setelah mengalami ancaman terhadap wilayahnya.\nNarasi:\n\"Tuanku, keluarga [X] meminta perlindungan kerajaan. Mereka menyatakan bahwa wilayah kekuasaan mereka sedang\nmenghadapi ancaman dan berharap raja memberikan bantuan.\"\nPilihan:\n160. Menolak permintaan.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −5 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga mungkin mengurangi dukungan kepada kerajaan.\n161. Memberikan bantuan perlindungan.\n Biaya/Syarat: 40 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Bantuan diberikan sesuai kebutuhan yang disetujui.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Perlindungan tidak menjamin seluruh ancaman hilang.\n162. Memeriksa ancaman terlebih dahulu.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: 1 turn.\n Konsekuensi/risiko: Bantuan ditunda sampai pemeriksaan selesai.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menambahkan bangunan pertahanan atau unit militer baru."
 },
 {
  "id": "AR-032",
  "title": "Perselisihan Mengenai Gelar Keturunan",
  "category": "aristokrat",
  "pages": [
   79,
   80
  ],
  "sourceText": "Prasyarat: Terdapat keluarga aristokrat dengan lebih dari satu calon penerus.\nPemicu: Salah satu anggota keluarga mempertanyakan hak gelar bangsawan anggota keluarga lainnya.\nNarasi:\n\"Tuanku, sebuah perselisihan muncul mengenai gelar kebangsawanan keluarga [X]. Salah satu anggota keluarga menilai\nbahwa gelar tersebut seharusnya diberikan kepada dirinya, bukan kepada saudara yang saat ini memegangnya.\"\nPilihan:\n163. Mempertahankan pemegang gelar saat ini.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] −2 poin.\n Efek langsung lain: Gelar tidak berubah.\n Efek per turn/durasi: Permanen.\n Konsekuensi/risiko: Pihak yang mengajukan tuntutan tetap tidak puas.\n164. Memeriksa dokumen keluarga.\n Biaya/Syarat: 3 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga [X] +4 poin jika keputusan sesuai bukti.\n Efek langsung lain: Supremasi Hukum +2 poin.\n Efek per turn/durasi: 2 turn.\n Konsekuensi/risiko: Gelar hanya dapat dipindahkan jika aturan pewarisan mengizinkan.\n165. Meminta keluarga mencapai kesepakatan.\n Biaya/Syarat: 20 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin.\n Efek langsung lain: Tidak ada perubahan gelar otomatis.\n Efek per turn/durasi: 2 turn.\n Konsekuensi/risiko: Jika gagal, sengketa tetap terbuka.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Aturan pewarisan gelar tertentu masih perlu konfirmasi."
 },
 {
  "id": "AR-033",
  "title": "Tawaran Aliansi Antarkeluarga",
  "category": "aristokrat",
  "pages": [
   80
  ],
  "sourceText": "Prasyarat: Minimal dua keluarga aristokrat aktif.\nPemicu: Dua keluarga mengajukan kesepakatan untuk saling mendukung dalam urusan kerajaan.\nNarasi:\n\"Tuanku, keluarga [X] dan [Y] mengajukan sebuah kesepakatan. Mereka ingin membentuk hubungan yang lebih erat agar\nkepentingan kedua keluarga dapat berjalan searah. Namun, aliansi tersebut berpotensi menciptakan kelompok politik baru di\ndalam kerajaan.\"\nPilihan:\n166. Menolak aliansi.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Kedua keluarga −2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Kedua keluarga dapat mencari dukungan lain.\n167. Menyetujui kerja sama terbatas.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Kedua keluarga +5 poin.\n Efek langsung lain: Kesepakatan kerja sama terbentuk.\n Efek per turn/durasi: 4 turn.\n Konsekuensi/risiko: Tidak memberikan hak otomatis atas jabatan atau kota.\n168. Meminta kedua keluarga menyampaikan kesepakatan tertulis.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Kedua keluarga +2 poin.\n Efek langsung lain: Pemeriksaan kesepakatan.\n Efek per turn/durasi: 1 turn.\n Konsekuensi/risiko: Persetujuan dapat ditolak jika bertentangan dengan kepentingan kerajaan.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Aliansi ini merupakan kesepakatan internal, bukan aliansi militer kerajaan asing."
 },
 {
  "id": "AR-034",
  "title": "Evaluasi Keluarga Pemegang Jabatan",
  "category": "aristokrat",
  "pages": [
   80,
   81
  ],
  "sourceText": "Prasyarat: Terdapat keluarga aristokrat yang anggotanya menjadi pejabat kerajaan.\nPemicu: Penasihat Utama menyarankan evaluasi terhadap anggota keluarga yang menduduki jabatan pemerintahan.\nNarasi:\n\"Tuanku, beberapa pejabat yang berasal dari keluarga bangsawan mulai dipertanyakan kinerjanya. Sebagian keluarga meminta\nagar anggota mereka tetap dipercaya, sementara pihak lain menginginkan penilaian yang lebih terbuka.\"\nPilihan:\n169. Mempertahankan pejabat.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga pejabat +3 poin.\n Efek langsung lain: Jabatan dan kualitas pejabat tidak berubah.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Kekurangan kinerja tetap ada jika memang terbukti.\n170. Melakukan evaluasi resmi.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga yang dinilai baik +4 poin; keluarga yang pejabatnya terbukti bermasalah −3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: 1 turn.\n Konsekuensi/risiko: Pergantian pejabat memerlukan keputusan tersendiri.\n171. Memberikan kesempatan perbaikan.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga pejabat +2 poin.\n Efek langsung lain: Flag \"Evaluasi Pejabat\" selama 3 turn.\n Efek per turn/durasi: 3 turn.\n Konsekuensi/risiko: Jika tidak ada perbaikan, evaluasi ulang dapat dilakukan.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Poin yang dihasilkan pejabat tetap mengikuti kualitas pejabat yang sudah ada."
 },
 {
  "id": "AR-035",
  "title": "Perayaan Hari Kelahiran Bangsawan",
  "category": "aristokrat",
  "pages": [
   81
  ],
  "sourceText": "Prasyarat: Terdapat keluarga aristokrat aktif; kas kerajaan minimal 30 koin emas.\nPemicu: Keluarga [X] meminta izin menyelenggarakan perayaan keluarga di wilayahnya.\nNarasi:\n\"Tuanku, keluarga [X] akan memperingati hari kelahiran kepala keluarganya. Mereka meminta izin mengadakan perayaan yang\njuga akan dihadiri keluarga bangsawan lainnya.\"\nPilihan:\n172. Mengizinkan perayaan sederhana.\n Biaya/Syarat: 20 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin.\n Efek langsung lain: Opinion Rakyat kota terkait +1 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Perayaan hanya dilakukan dalam skala terbatas.\n173. Mengadakan perayaan kerajaan.\n Biaya/Syarat: 50 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Opinion Rakyat kota terkait +3 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Membutuhkan biaya lebih besar.\n174. Menolak permintaan.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga kecewa atas keputusan raja.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Perayaan bukan bangunan baru dan tidak memberikan bonus Arena berulang.\nBAGIAN III — EVENT POSITIF (15 EVENT)"
 },
 {
  "id": "AR-036",
  "title": "Prestasi Anak Bangsawan di Akademia",
  "category": "aristokrat",
  "pages": [
   81,
   82
  ],
  "sourceText": "Jenis: Positif\nPrasyarat: Terdapat Akademia dengan slot yang tersedia; seorang anak aristokrat sedang menempuh pendidikan.\nPemicu: Seorang anak dari keluarga [X] menunjukkan prestasi luar biasa selama pendidikan di Akademia.\nNarasi:\n\"Tuanku, Akademia melaporkan bahwa salah satu anak keluarga [X] menunjukkan kemampuan yang sangat baik. Prestasinya\nmenarik perhatian para pengajar dan dianggap sebagai kebanggaan bagi keluarganya.\"\nPilihan:\n175. Memberikan penghargaan resmi.\n Biaya/Syarat: 20 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Penghargaan tidak otomatis memberikan jabatan.\n176. Memberikan kesempatan pendidikan lanjutan.\n Biaya/Syarat: 40 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +7 poin.\n Efek langsung lain: Anak tersebut tetap menempati slot Akademia sesuai aturan.\n Efek per turn/durasi: 3 turn.\n Konsekuensi/risiko: Hasil pendidikan tidak menjamin kelayakan menjadi pejabat.\n177. Mengundang anak tersebut ke istana.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +4 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Sekali.\n Konsekuensi/risiko: Tidak memberikan buff karakter otomatis.\nEvent lanjutan: AR-037 jika pendidikan lanjutan selesai.\nCatatan konsistensi: Akademia tetap memiliki empat slot dan biaya operasional sesuai dokumen."
 },
 {
  "id": "AR-037",
  "title": "Calon Penasihat dari Keluarga Bangsawan",
  "category": "aristokrat",
  "pages": [
   82
  ],
  "sourceText": "Prasyarat: AR-036 selesai; Perpustakaan tersedia atau terdapat kandidat tenaga ahli dari sistem yang sudah ada.\nPemicu: Anak bangsawan yang berprestasi menunjukkan minat untuk mengabdi kepada kerajaan.\nNarasi:\n\"Tuanku, anak keluarga [X] yang sebelumnya mendapatkan penghargaan dari Akademia kini menyampaikan keinginannya\nuntuk mengabdi kepada kerajaan. Ia berharap dapat memperoleh kesempatan untuk mengembangkan kemampuannya.\"\nPilihan:\n178. Memberikan kesempatan sebagai kandidat tenaga ahli.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Dapat masuk ke proses kandidat sesuai sistem Perpustakaan.\n Efek per turn/durasi: Mengikuti sistem kandidat yang berlaku.\n Konsekuensi/risiko: Tidak otomatis memperoleh jabatan.\n179. Meminta anak tersebut melanjutkan pendidikan.\n Biaya/Syarat: 30 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +4 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: 2 turn.\n Konsekuensi/risiko: Penempatan sebagai pejabat tetap memerlukan proses tersendiri.\n180. Menolak permintaan dengan alasan kebutuhan istana.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga dapat menganggap kesempatan anaknya diabaikan.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menciptakan sistem rekrutmen pejabat baru."
 },
 {
  "id": "AR-038",
  "title": "Kesetiaan Keluarga dalam Masa Sulit",
  "category": "aristokrat",
  "pages": [
   82,
   83
  ],
  "sourceText": "Prasyarat: Terdapat keluarga aristokrat dengan Opinion Aristokrat minimal 60; kerajaan sedang mengalami krisis domestik.\nPemicu: Keluarga [X] tetap mendukung raja ketika beberapa keluarga lain mulai mempertanyakan kebijakan istana.\nNarasi:\n\"Tuanku, di tengah ketidakpastian kerajaan, keluarga [X] tetap menyatakan dukungan terhadap pemerintahan. Mereka bahkan\nmenawarkan bantuan tanpa meminta imbalan khusus.\"\nPilihan:\n181. Memberikan ucapan terima kasih resmi.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] +4 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Tidak ada hadiah materi.\n182. Memberikan penghargaan sebesar 30 koin emas.\n Biaya/Syarat: 30 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +6 poin.\n Efek langsung lain: Kas kerajaan −30.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga lain dapat berharap memperoleh penghargaan serupa jika melakukan kontribusi yang setara.\n183. Mengangkat anggota keluarga menjadi Adipati jika tersedia jabatan yang sah.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Bonus tindakan pengangkatan Adipati +15 poin.\n Efek langsung lain: Pengangkatan Adipati.\n Efek per turn/durasi: Permanen selama jabatan berlaku.\n Konsekuensi/risiko: Harus memenuhi batas maksimal pengangkatan per keluarga.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Bonus +15 hanya berasal dari tindakan pengangkatan Adipati."
 },
 {
  "id": "AR-039",
  "title": "Kelahiran Penerus Keluarga Kerajaan",
  "category": "aristokrat",
  "pages": [
   83
  ],
  "sourceText": "Prasyarat: Terdapat pasangan kerajaan yang sah dan belum memiliki jumlah penerus sesuai kebutuhan skenario.\nPemicu: Permaisuri melahirkan seorang anak.\nNarasi:\n\"Tuanku, kabar gembira datang dari kediaman kerajaan. Permaisuri telah melahirkan seorang anak dengan selamat. Kelahiran\nini disambut baik oleh keluarga kerajaan dan para bangsawan yang berharap kelangsungan dinasti tetap terjaga.\"\nPilihan:\n184. Mengadakan perayaan sederhana.\n Biaya/Syarat: 30 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +4 poin.\n Efek langsung lain: Opinion Rakyat kota terkait +2 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Perayaan dilakukan secara terbatas.\n185. Mengadakan perayaan kerajaan besar.\n Biaya/Syarat: 80 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +7 poin.\n Efek langsung lain: Opinion Rakyat kota terkait +4 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Biaya perayaan lebih besar.\n186. Mengumumkan kelahiran secara resmi.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Status anak dicatat sebagai anggota keluarga kerajaan.\n Efek per turn/durasi: Permanen.\n Konsekuensi/risiko: Status pewaris takhta harus mengikuti aturan suksesi yang berlaku.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak otomatis memberikan hak suksesi tanpa pemeriksaan aturan pewarisan."
 },
 {
  "id": "AR-040",
  "title": "Pernikahan Strategis Kerajaan",
  "category": "aristokrat",
  "pages": [
   83,
   84
  ],
  "sourceText": "Prasyarat: Terdapat anggota keluarga kerajaan dan anggota keluarga aristokrat yang memenuhi syarat royal marriage.\nPemicu: Sebuah keluarga bangsawan mengajukan pernikahan dengan anggota keluarga kerajaan.\nNarasi:\n\"Tuanku, keluarga [X] mengajukan pernikahan antara salah satu anggotanya dengan anggota keluarga kerajaan. Mereka\nberharap hubungan tersebut dapat mempererat ikatan dinasti sekaligus memperkuat kedudukan keluarga.\"\nPilihan:\n187. Menolak pernikahan.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −3 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga dapat mencari pasangan dari keluarga lain.\n188. Menyetujui royal marriage.\n Biaya/Syarat: 4 Poin Diplomasi.\n Efek Opinion Aristokrat: Keluarga [X] +40 poin.\n Efek langsung lain: Ikatan dinasti resmi terbentuk.\n Efek per turn/durasi: Permanen.\n Konsekuensi/risiko: Harus memenuhi syarat pasangan, persetujuan, dan klaim suksesi.\n189. Menunda pernikahan untuk pemeriksaan silsilah.\n Biaya/Syarat: 2 Poin Diplomasi.\n Efek Opinion Aristokrat: Keluarga [X] +2 poin.\n Efek langsung lain: Pemeriksaan berlangsung 2 turn.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Pernikahan belum disahkan.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Bonus +40 hanya diberikan satu kali untuk ikatan dinasti yang sah."
 },
 {
  "id": "AR-041",
  "title": "Bangsawan Membantu Kerajaan Tanpa Diminta",
  "category": "aristokrat",
  "pages": [
   84
  ],
  "sourceText": "Prasyarat: Opinion Aristokrat keluarga terkait minimal 60.\nPemicu: Keluarga [X] memberikan bantuan ekonomi kepada kerajaan ketika kas mengalami tekanan.\nNarasi:\n\"Tuanku, keluarga [X] menawarkan bantuan kepada kerajaan tanpa mengajukan tuntutan terlebih dahulu. Mereka menyatakan\nbahwa kestabilan pemerintahan juga merupakan kepentingan keluarga mereka.\"\nPilihan:\n190. Menerima bantuan sebesar 50 koin emas.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] +4 poin.\n Efek langsung lain: Kas kerajaan +50.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Perlu dicatat apakah bantuan merupakan hadiah atau pinjaman.\n191. Menerima bantuan sebagai pinjaman.\n Biaya/Syarat: Perjanjian utang.\n Efek Opinion Aristokrat: Keluarga [X] +3 poin.\n Efek langsung lain: Kas kerajaan +50; utang tercatat.\n Efek per turn/durasi: Sesuai jadwal pelunasan.\n Konsekuensi/risiko: Kerajaan wajib membayar sesuai perjanjian.\n192. Menolak bantuan dengan ucapan terima kasih.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] +2 poin.\n Efek langsung lain: Tidak ada perubahan kas.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Kerajaan tidak memperoleh tambahan dana.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Hadiah dan pinjaman dibedakan. Bonus +3 hanya untuk pinjaman yang benar-benar diterima."
 },
 {
  "id": "AR-042",
  "title": "Mediasi Raja Berhasil",
  "category": "aristokrat",
  "pages": [
   84,
   85
  ],
  "sourceText": "Prasyarat: Terdapat dua keluarga aristokrat dengan Opinion Aristokrat 25–59; pernah terjadi perselisihan.\nPemicu: Kedua keluarga bersedia menerima tawaran mediasi raja.\nNarasi:\n\"Tuanku, kedua keluarga yang sebelumnya berselisih kini bersedia bertemu di istana. Mereka meminta raja menjadi penengah\nagar hubungan kedua keluarga dapat diperbaiki tanpa memperpanjang pertikaian.\"\nPilihan:\n193. Mengadakan mediasi sederhana.\n Biaya/Syarat: 20 koin emas.\n Efek Opinion Aristokrat: Kedua keluarga +4 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Flag \"Kesepakatan Damai\" selama 3 turn.\n Konsekuensi/risiko: Kesepakatan dapat dilanggar.\n194. Mengadakan perundingan dengan saksi kerajaan.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Kedua keluarga +6 poin.\n Efek langsung lain: Kesepakatan tertulis dicatat.\n Efek per turn/durasi: Permanen sesuai kesepakatan.\n Konsekuensi/risiko: Membutuhkan persetujuan kedua keluarga.\n195. Meminta Hakim Agung menjadi penengah jika terdapat sengketa hukum.\n Biaya/Syarat: 3 Poin Supremasi Hukum.\n Efek Opinion Aristokrat: Keluarga yang menerima putusan adil +5 poin; pihak lainnya +2 poin.\n Efek langsung lain: Supremasi Hukum +2 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keputusan mengikuti bukti, bukan kedudukan keluarga.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak memberikan bonus Opinion ganda untuk tindakan yang sama."
 },
 {
  "id": "AR-043",
  "title": "Keluarga Bangsawan Menyerahkan Pasukan",
  "category": "aristokrat",
  "pages": [
   85
  ],
  "sourceText": "Prasyarat: Keluarga aristokrat memiliki pasukan; kerajaan sedang mempersiapkan perang atau pertahanan.\nPemicu: Keluarga [X] menawarkan pasukannya untuk membantu kerajaan.\nNarasi:\n\"Tuanku, keluarga [X] menyatakan kesediaannya membantu kerajaan. Mereka menawarkan pasukan keluarga untuk\nmendukung kepentingan militer kerajaan dan meminta agar kontribusi tersebut dicatat sebagai bentuk pengabdian.\"\nPilihan:\n196. Menerima bantuan pasukan.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Pasukan keluarga tersedia sesuai sistem militer yang berlaku.\n Efek per turn/durasi: Selama penugasan.\n Konsekuensi/risiko: Penggunaan pasukan mengikuti aturan militer.\n197. Memberikan penghargaan sebesar 30 koin emas.\n Biaya/Syarat: 30 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +7 poin.\n Efek langsung lain: Kas kerajaan −30.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Penghargaan tidak menjamin bantuan berulang.\n198. Menolak bantuan karena kebutuhan militer sudah cukup.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga dapat merasa kontribusinya tidak dihargai.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menciptakan unit militer atau kekuatan tempur dengan angka baru."
 },
 {
  "id": "AR-044",
  "title": "Anak Bangsawan Menjadi Kebanggaan Kerajaan",
  "category": "aristokrat",
  "pages": [
   85,
   86
  ],
  "sourceText": "Prasyarat: Terdapat anak bangsawan yang telah menyelesaikan pendidikan di Akademia.\nPemicu: Anak keluarga [X] memperoleh prestasi yang diakui oleh pengajar Akademia.\nNarasi:\n\"Tuanku, Akademia melaporkan keberhasilan salah satu anak keluarga [X]. Ia menunjukkan kemampuan yang menonjol dan\nmendapatkan pengakuan dari para pengajar. Prestasi tersebut menjadi kebanggaan bagi keluarga dan istana.\"\nPilihan:\n199. Memberikan penghargaan kehormatan.\n Biaya/Syarat: 25 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Tidak memberikan jabatan otomatis.\n200. Menawarkan kesempatan mengabdi kepada kerajaan.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +6 poin.\n Efek langsung lain: Dapat dipertimbangkan dalam sistem kandidat pejabat yang berlaku.\n Efek per turn/durasi: Permanen sebagai tawaran.\n Konsekuensi/risiko: Penunjukan jabatan memerlukan keputusan terpisah.\n201. Mengadakan upacara penghargaan di istana.\n Biaya/Syarat: 40 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +7 poin.\n Efek langsung lain: Opinion Rakyat kota terkait +2 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Membutuhkan biaya lebih besar.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menambahkan bangunan atau sistem pendidikan baru."
 },
 {
  "id": "AR-045",
  "title": "Kesetiaan Adipati Selama Pemerintahan",
  "category": "aristokrat",
  "pages": [
   86
  ],
  "sourceText": "Prasyarat: Terdapat kota berstatus Kadipaten; Opinion Aristokrat keluarga Adipati minimal 70.\nPemicu: Adipati menjalankan kewajibannya dan tetap mendukung kebijakan raja.\nNarasi:\n\"Tuanku, laporan pemerintahan menunjukkan bahwa keluarga [X] telah menjalankan tanggung jawabnya dengan baik. Mereka\ntetap mendukung kebijakan kerajaan dan tidak menunjukkan tanda-tanda menentang pemerintahan.\"\nPilihan:\n202. Memberikan pujian resmi.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] +4 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Tidak ada hadiah materi.\n203. Memberikan penghargaan sebesar 40 koin emas.\n Biaya/Syarat: 40 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +6 poin.\n Efek langsung lain: Kas kerajaan −40.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Penghargaan diberikan satu kali.\n204. Memberikan anggota keluarga kesempatan mengikuti pendidikan di Akademia jika tersedia slot.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Satu anggota keluarga dapat mengisi slot Akademia yang tersedia.\n Efek per turn/durasi: Mengikuti sistem Akademia.\n Konsekuensi/risiko: Tidak menjamin prestasi atau jabatan.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menambahkan indikator loyalitas terpisah."
 },
 {
  "id": "AR-046",
  "title": "Reformasi Hubungan Istana dan Bangsawan",
  "category": "aristokrat",
  "pages": [
   86,
   87
  ],
  "sourceText": "Prasyarat: Turn ≥ 20; minimal tiga keluarga aristokrat aktif.\nPemicu: Penasihat Utama mengusulkan perubahan cara kerajaan berkomunikasi dengan keluarga aristokrat.\nNarasi:\n\"Tuanku, hubungan antara istana dan para bangsawan sering kali mengalami kesalahpahaman. Penasihat Utama menyarankan\nagar kerajaan memperbaiki tata cara komunikasi dan penyampaian tuntutan keluarga.\"\nPilihan:\n205. Mempertahankan sistem lama.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −2 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Tidak ada perubahan sistem komunikasi.\n206. Membentuk jadwal pertemuan berkala dengan keluarga aristokrat.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Seluruh keluarga aristokrat yang memenuhi syarat +4 poin.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: 5 turn.\n Konsekuensi/risiko: Membutuhkan waktu dan perhatian pemerintahan.\n207. Membentuk prosedur pengajuan tuntutan secara tertulis.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga yang menerima prosedur +5 poin.\n Efek langsung lain: Pengajuan tuntutan dicatat secara resmi.\n Efek per turn/durasi: Permanen sampai diubah.\n Konsekuensi/risiko: Tidak semua tuntutan akan disetujui.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Reformasi menggunakan sistem pengambilan keputusan yang sudah ada dan tidak menciptakan\nindikator baru."
 },
 {
  "id": "AR-047",
  "title": "Pemberian Kastil kepada Keluarga Berjasa",
  "category": "aristokrat",
  "pages": [
   87
  ],
  "sourceText": "Prasyarat: Kas kerajaan mencukupi; tersedia Kastil yang sah untuk diberikan; keluarga belum mencapai batas maksimal\nempat Kastil.\nPemicu: Penasihat Utama mengusulkan pemberian Kastil kepada keluarga [X] atas kontribusinya kepada kerajaan.\nNarasi:\n\"Tuanku, keluarga [X] telah memberikan kontribusi besar dalam menjaga kepentingan kerajaan. Penasihat Utama menyarankan\nagar raja memberikan sebuah Kastil sebagai penghargaan atas jasa mereka.\"\nPilihan:\n208. Tidak memberikan Kastil.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −2 poin.\n Efek langsung lain: Kepemilikan Kastil tetap.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga dapat merasa kurang dihargai.\n209. Memberikan satu Kastil kepada keluarga.\n Biaya/Syarat: 3 Poin Legitimasi dan Kastil tersedia.\n Efek Opinion Aristokrat: Bonus tindakan pemberian Kastil +4 poin.\n Efek langsung lain: Kepemilikan Kastil berpindah secara sah.\n Efek per turn/durasi: Bonus +4 bertahan selama kepemilikan sah.\n Konsekuensi/risiko: Kerajaan kehilangan kendali langsung atas Kastil tersebut.\n210. Memberikan penghargaan uang sebesar 40 koin emas.\n Biaya/Syarat: 40 koin emas.\n Efek Opinion Aristokrat: Keluarga [X] +5 poin.\n Efek langsung lain: Kas kerajaan −40.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Tidak memberikan kepemilikan Kastil.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Bonus +4 hanya berasal dari tindakan pemberian Kastil. Tidak ada bonus event tambahan untuk\ntindakan yang sama."
 },
 {
  "id": "AR-048",
  "title": "Pengangkatan Adipati yang Dihormati",
  "category": "aristokrat",
  "pages": [
   87,
   88
  ],
  "sourceText": "Prasyarat: Terdapat jabatan Adipati yang kosong; keluarga [X] memenuhi syarat; belum mencapai batas maksimal tiga\npengangkatan yang masih berlaku.\nPemicu: Seorang anggota keluarga [X] dikenal memiliki kemampuan dan dukungan yang baik dari para bangsawan.\nNarasi:\n\"Tuanku, beberapa bangsawan mengusulkan agar anggota keluarga [X] diangkat menjadi Adipati. Mereka menilai calon\ntersebut memiliki kemampuan yang diperlukan untuk menjalankan pemerintahan wilayah.\"\nPilihan:\n211. Menunda pengangkatan.\n Biaya/Syarat: Tidak ada.\n Efek Opinion Aristokrat: Keluarga [X] −2 poin.\n Efek langsung lain: Jabatan tetap kosong.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Keluarga dapat mengajukan tuntutan kembali.\n212. Mengangkat anggota keluarga menjadi Adipati.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Bonus tindakan pengangkatan +15 poin.\n Efek langsung lain: Anggota keluarga memperoleh jabatan Adipati.\n Efek per turn/durasi: Permanen selama jabatan berlaku.\n Konsekuensi/risiko: Harus memenuhi batas maksimal pengangkatan.\n213. Meminta penilaian tambahan dari Penasihat Utama.\n Biaya/Syarat: 2 Poin Legitimasi.\n Efek Opinion Aristokrat: Keluarga [X] +2 poin.\n Efek langsung lain: Evaluasi calon.\n Efek per turn/durasi: 1 turn.\n Konsekuensi/risiko: Pengangkatan belum dilakukan.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menggandakan bonus +15 dengan perubahan status kota menjadi Kadipaten."
 },
 {
  "id": "AR-049",
  "title": "Perdamaian Setelah Perselisihan Panjang",
  "category": "aristokrat",
  "pages": [
   88
  ],
  "sourceText": "Prasyarat: Terdapat dua keluarga aristokrat yang pernah terlibat konflik; kedua keluarga tidak sedang memberontak.\nPemicu: Kedua keluarga mengirim utusan untuk mengakhiri perselisihan mereka.\nNarasi:\n\"Tuanku, setelah melalui perselisihan yang panjang, keluarga [X] dan [Y] akhirnya bersedia mengakhiri pertikaian. Mereka\nmeminta kerajaan menjadi saksi kesepakatan damai agar hubungan kedua keluarga dapat kembali berjalan dengan baik.\"\nPilihan:\n214. Mengakui perdamaian tanpa perayaan.\n Biaya/Syarat: 1 Poin Legitimasi.\n Efek Opinion Aristokrat: Kedua keluarga +4 poin.\n Efek langsung lain: Flag konflik keluarga dihapus jika terkait dengan perkara tersebut.\n Efek per turn/durasi: Permanen untuk kesepakatan.\n Konsekuensi/risiko: Tidak ada jaminan perselisihan tidak muncul kembali.\n215. Mengadakan upacara perdamaian di istana.\n Biaya/Syarat: 40 koin emas.\n Efek Opinion Aristokrat: Kedua keluarga +7 poin.\n Efek langsung lain: Opinion Rakyat kota terkait +2 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Membutuhkan biaya lebih besar.\n216. Membuat perjanjian tertulis dengan saksi kerajaan.\n Biaya/Syarat: 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Kedua keluarga +6 poin.\n Efek langsung lain: Kesepakatan tercatat secara resmi.\n Efek per turn/durasi: Permanen.\n Konsekuensi/risiko: Pelanggaran kesepakatan dapat menjadi perkara baru.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Tidak menghapus kerugian atau hukuman dari perkara sebelumnya secara otomatis."
 },
 {
  "id": "AR-050",
  "title": "Dewan Keluarga Kerajaan",
  "category": "aristokrat",
  "pages": [
   88,
   89
  ],
  "sourceText": "Prasyarat: Turn ≥ 25; terdapat keluarga kerajaan, penerus, dan minimal dua keluarga aristokrat aktif.\nPemicu: Penasihat Utama menyarankan pertemuan besar untuk mempererat hubungan keluarga kerajaan dengan para\nbangsawan.\nNarasi:\n\"Tuanku, kerajaan telah melalui berbagai perselisihan internal. Penasihat Utama mengusulkan agar raja mengundang keluarga\nkerajaan dan para bangsawan ke dalam sebuah dewan khusus. Pertemuan ini dapat menjadi kesempatan untuk memperbaiki\nhubungan dan membicarakan masa depan kerajaan.\"\nPilihan:\n217. Mengadakan pertemuan terbatas.\n Biaya/Syarat: 30 koin emas.\n Efek Opinion Aristokrat: Dua keluarga yang hadir dan memenuhi syarat +3 poin masing-masing.\n Efek langsung lain: Tidak ada.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Hanya sebagian keluarga yang mendapatkan kesempatan menyampaikan pendapat.\n218. Mengadakan dewan besar keluarga kerajaan.\n Biaya/Syarat: 80 koin emas dan 3 Poin Legitimasi.\n Efek Opinion Aristokrat: Seluruh keluarga aristokrat yang hadir dan memenuhi syarat +6 poin.\n Efek langsung lain: Opinion Rakyat kota terkait +3 poin.\n Efek per turn/durasi: Tidak ada.\n Konsekuensi/risiko: Membutuhkan biaya dan persiapan lebih besar.\n219. Membahas reformasi hubungan aristokrat secara resmi.\n Biaya/Syarat: 4 Poin Legitimasi.\n Efek Opinion Aristokrat: Seluruh keluarga aristokrat yang menerima hasil pertemuan +5 poin.\n Efek langsung lain: Kebijakan hubungan istana ditetapkan secara resmi.\n Efek per turn/durasi: Permanen sampai kebijakan diubah.\n Konsekuensi/risiko: Kebijakan baru dapat memunculkan tuntutan tambahan dari keluarga yang tidak menyetujuinya.\nEvent lanjutan: Tidak ada.\nCatatan konsistensi: Event ini menjadi penutup kategori, bukan akhir permainan. Tidak memberikan kemenangan otomatis\natau mengakhiri sistem pemerintahan."
 },
 {
  "id": "WB-01",
  "title": "Event Barat WB-01",
  "category": "barat",
  "pages": [
   61
  ],
  "sourceText": "Utusan Inggris membawa kabar                 Terima: Kas −10, O +5, I +3.                Tolak: O −3, I +1.\n\n                pelayaran dan meminta audiensi di\n                istana."
 },
 {
  "id": "WB-02",
  "title": "Event Barat WB-02",
  "category": "barat",
  "pages": [
   61
  ],
  "sourceText": "Utusan Spanyol menawarkan                    Terima: Kas −10, O +5, I +3.                Tolak: O −3, I +1.\n\n                perkenalan resmi kepada raja."
 },
 {
  "id": "WB-03",
  "title": "Event Barat WB-03",
  "category": "barat",
  "pages": [
   61
  ],
  "sourceText": "Awak Portugal mengirim surat tentang         Terima: Kas −10, O +5, I +3.                Tolak: O −3, I +1.\n\n                kesempatan dagang."
 },
 {
  "id": "WB-04",
  "title": "Event Barat WB-04",
  "category": "barat",
  "pages": [
   61
  ],
  "sourceText": "Surat dari Belanda menjanjikan               Terima: Kas −10, O +5, I +3.                Tolak: O −3, I +1.\n\n                keuntungan dari perdagangan\n                Nusantara."
 },
 {
  "id": "WB-05",
  "title": "Event Barat WB-05",
  "category": "barat",
  "pages": [
   61
  ],
  "sourceText": "Kapal W terlihat di laut dekat pelabuhan.    Beri izin singgah: Kas +15, I +4, R +1.     Batasi singgah: O −2, I −1."
 },
 {
  "id": "WB-06",
  "title": "Event Barat WB-06",
  "category": "barat",
  "pages": [
   61
  ],
  "sourceText": "Saudagar W menawarkan pembelian              Jual: kurangi 100 Kayu dari stok            Pertahankan kayu: O −2, R +1.\n\n                muatan; pelabuhan memiliki ≥100 Kayu.        pelabuhan, Kas +20, I +3."
 },
 {
  "id": "WB-07",
  "title": "Event Barat WB-07",
  "category": "barat",
  "pages": [
   61
  ],
  "sourceText": "Diplomat W ingin membahas hubungan.          Terima audiensi: Kas −10, O +6, I +2.       Tolak: O −4, I −1."
 },
 {
  "id": "WB-08",
  "title": "Event Barat WB-08",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "W meminta hak dagang terbatas di                   Setujui 12 turn: Kas +20, I +5, O +4.             Tolak: O −4, R +2.\n\n                  pelabuhan."
 },
 {
  "id": "WB-09",
  "title": "Event Barat WB-09",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "Pedagang lokal mengeluh pada                       Bela pedagang: Kas −15, R +5, I −3.               Biarkan: R −4, O +3, I +2.\n\n                  persaingan W; I ≥20."
 },
 {
  "id": "WB-10",
  "title": "Event Barat WB-10",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "W ingin menyewa gudang milik                       Izinkan: Kas +25, I +5.                           Tolak: O −3, I −2.\n\n                  pedagang selama 12 turn; ini bukan\n                  bangunan baru."
 },
 {
  "id": "WB-11",
  "title": "Event Barat WB-11",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "Dua kekuatan W dan V bersaing atas                 Dukung W: Kas +20, I(W) +5,                       Tidak memihak: Kas −10, I(W) −2, I(V)\n\n                  akses pasar; keduanya aktif.                       O(V→pemain) −6.                                   −2."
 },
 {
  "id": "WB-12",
  "title": "Event Barat WB-12",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "W menawarkan hadiah kepada keluarga                Izinkan: A +5, I +5.                              Larang: A −3, I −2.\n\n                  aristokrat target."
 },
 {
  "id": "WB-13",
  "title": "Event Barat WB-13",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "W menawarkan bantuan makanan; satu                 Jual 100 beras dari stok kota: Kas +15, I         Simpan stok: R +2, O −2.\n\n                  kota memiliki stok beras ≥100.                     +3, R −2."
 },
 {
  "id": "WB-14",
  "title": "Event Barat WB-14",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "W meminta pengurangan pungutan                     Terima: Kas +10 sekarang, I +4; bea               Tolak: O −3, I −1.\n\n                  perdagangannya selama 12 turn.                     internasional transaksi W turun dari 5%\n                                                                     menjadi 3% selama 12 turn."
 },
 {
  "id": "WB-15",
  "title": "Event Barat WB-15",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "Seorang penerjemah menawarkan jasa                 Bayar: Kas −20, O +5, I −1.                       Abaikan: O −2, R −1 di kota target.\n\n                  bagi hubungan dengan W."
 },
 {
  "id": "WB-16",
  "title": "Event Barat WB-16",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "W mengusulkan perjanjian perdagangan               Setujui: O +5 sekali sesuai bonus                 Tolak: O −3, I −1.\n\n                  12 turn; I ≥20.                                    perjanjian sumber, Kas +20, I +4."
 },
 {
  "id": "WB-17",
  "title": "Event Barat WB-17",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "W menyebarkan desas-desus tentang                  Selidiki: Kas −20, J +3, I −3.                    Abaikan: J −5, I +3.\n\n                  kerajaan Jawa target; I ≥20."
 },
 {
  "id": "WB-18",
  "title": "Event Barat WB-18",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "W menawarkan hadiah kepada kerajaan                Kirim kontrautusan: Kas −25, J +4, I              Tidak membalas: J −6, I +4.\n\n                  Jawa target agar menjauh dari pemain; I            −2.\n                  ≥20."
 },
 {
  "id": "WB-19",
  "title": "Event Barat WB-19",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "W menjanjikan perlindungan terhadap                Terima: Kas −10, R +3, I +6.                      Patroli sendiri: Kas −30, R +3, I −2.\n\n                  bajak laut di pelabuhan; I ≥20."
 },
 {
  "id": "WB-20",
  "title": "Event Barat WB-20",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "W meminta monopoli perdagangan                     Terima 12 turn: Kas +40, I +8, R −5;              Tolak: O −5, R +2.\n\n                  komoditas di kota target; I ≥20.                   selama itu kota tidak menjual\n                                                                     komoditas utamanya ke kekuatan asing\n                                                                     lain."
 },
 {
  "id": "WB-21",
  "title": "Event Barat WB-21",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "Keluarga target mencurigai surat palsu             Buka pemeriksaan: Kas −15, A +4, I                Abaikan: A −6, I +3.\n\n                  W yang mengadu domba istana; I ≥20.                −3."
 },
 {
  "id": "WB-22",
  "title": "Event Barat WB-22",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "W meminta izin merekrut pemandu dari               Izinkan: Kas +15, I +5, R −2.                     Batasi: O −3, I −2.\n\n                  desa yang berinduk pada kota target; I\n                  ≥20."
 },
 {
  "id": "WB-23",
  "title": "Event Barat WB-23",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "Dua kekuatan meminta arbitrase                     Dukung W: Kas +20, O(W) +4,                       Mediasi netral: Kas −20, I(W) −2, I(V)\n\n                  persaingan dagang; I(W) ≥20.                       O(V→pemain) −6, I(W) +4.                          −2."
 },
 {
  "id": "WB-24",
  "title": "Event Barat WB-24",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "W menawarkan persenjataan; I ≥20.                  Beli: Kas −40, stok pusat +1.000                  Tolak: O −3, I −2.\n\n                                                                     Senjata T1, I +5."
 },
 {
  "id": "WB-25",
  "title": "Event Barat WB-25",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "Pengikut W membiayai tuntutan                      Mediasi keluarga: Kas −25, A +5, I −4.            Abaikan: A −8, I +4.\n\n                  keluarga target; I ≥40."
 },
 {
  "id": "WB-26",
  "title": "Event Barat WB-26",
  "category": "barat",
  "pages": [
   62
  ],
  "sourceText": "W menuntut keringanan bea secara                   Terima 12 turn: bea internasional W               Tolak: O −6, I −2.\n\n                  mendadak; I ≥40.                                   3%, I +6, O +3."
 },
 {
  "id": "WB-27",
  "title": "Event Barat WB-27",
  "category": "barat",
  "pages": [
   63
  ],
  "sourceText": "W menawarkan dukungan kepada                     Utus mediasi: Kas −30, J +5, I −4.              Abaikan: J −7, I +5.\n\n                 kerajaan Jawa target; I ≥40."
 },
 {
  "id": "WB-28",
  "title": "Event Barat WB-28",
  "category": "barat",
  "pages": [
   63
  ],
  "sourceText": "W menuduh pelabuhan melanggar                    Beri kompensasi: Kas −30, O +5, I +3.           Bantah: O −7, R +2.\n\n                 perjanjian; I ≥40."
 },
 {
  "id": "WB-29",
  "title": "Event Barat WB-29",
  "category": "barat",
  "pages": [
   63
  ],
  "sourceText": "W ingin menempatkan penasihat di                 Terima 12 turn: I +8, O +5, Legitimasi          Tolak: O −5, Legitimasi +2.\n\n                 istana; I ≥40.                                   −3."
 },
 {
  "id": "WB-30",
  "title": "Event Barat WB-30",
  "category": "barat",
  "pages": [
   63
  ],
  "sourceText": "W mendukung tuntutan pemimpin lokal              Bayar mediasi: Kas −30, R +4, I −4.             Abaikan: R −7, I +5.\n\n                 di kota target; I ≥40."
 },
 {
  "id": "WB-31",
  "title": "Event Barat WB-31",
  "category": "barat",
  "pages": [
   63
  ],
  "sourceText": "Armada W mengancam jalur pelabuhan;              Bayar pengawalan: Kas −40, I +5, O              Siapkan pertahanan: Kas −20, I −3, O\n\n                 I ≥60.                                           +3.                                             −5; tidak otomatis memulai perang."
 },
 {
  "id": "WB-32",
  "title": "Event Barat WB-32",
  "category": "barat",
  "pages": [
   63
  ],
  "sourceText": "W menawarkan aliansi politik terhadap            Terima perjanjian 12 turn: O(W) +6,             Tolak: O(W) −5, I(W) −2.\n\n                 pesaing V; I(W) ≥60.                             I(W) +8, O(V→pemain) −8; perjanjian\n                                                                  ini bukan aliansi militer otomatis."
 },
 {
  "id": "WB-33",
  "title": "Event Barat WB-33",
  "category": "barat",
  "pages": [
   63
  ],
  "sourceText": "W mengirim senjata kepada lawan                  Sita muatan: Kas −20, I −5, A −2, O             Biarkan: I +6, A −5.\n\n                 politik; I ≥60 dan keluarga target ada.          −6."
 },
 {
  "id": "WB-34",
  "title": "Event Barat WB-34",
  "category": "barat",
  "pages": [
   63
  ],
  "sourceText": "W menuntut garnisun asing di                     Tolak: I −5, O −8, R +3.                        Setujui hak singgah 12 turn: I +8, O +4,\n\n                 pelabuhan; I ≥80.                                                                                R −6; tidak ada pasukan atau\n                                                                                                                  kepemilikan yang muncul otomatis."
 },
 {
  "id": "WB-35",
  "title": "Event Barat WB-35",
  "category": "barat",
  "pages": [
   63
  ],
  "sourceText": "W mengancam penaklukan bila tidak                Bayar konsesi: Kas −50, I +5, O +3;             Nyatakan penolakan: I −3, O −8,\n\n                 diberi konsesi; I ≥80.                           tidak membatalkan ultimatum sistemik            Legitimasi +3; peperangan hanya\n                                                                  yang sudah jatuh tempo.                         melalui aturan ultimatum atau\n                                                                                                                  deklarasi perang yang sah."
 },
 {
  "id": "HARGA-01",
  "title": "Permintaan mendadak",
  "category": "harga",
  "pages": [
   139
  ],
  "sourceText": "Kebutuhan komoditas yang sama tidak terpenuhi selama 3 turn; harga naik 20–35% selama 2–3 turn. Opinion kota −5 jika kebutuhan tetap gagal dipenuhi.\nSumber menyatakan narasi dan tiga opsi masih perlu disusun; deskripsi ini ringkasan tabel §22.8, bukan pilihan operasional."
 },
 {
  "id": "HARGA-02",
  "title": "Pasokan membanjir",
  "category": "harga",
  "pages": [
   139
  ],
  "sourceText": "Panen raya atau impor besar; harga beras, jagung, tebu, atau daun herbal turun 15–30% selama 2 turn, tanpa melampaui harga minimum; stok bertambah.\nSumber menyatakan narasi dan tiga opsi masih perlu disusun; deskripsi ini ringkasan tabel §22.8, bukan pilihan operasional."
 },
 {
  "id": "HARGA-03",
  "title": "Rumor kelangkaan",
  "category": "harga",
  "pages": [
   139
  ],
  "sourceText": "Flag Rumor aktif di kota pelabuhan; komoditas yang dirumorkan naik 25%, lalu koreksi −10%, selama 3 turn.\nSumber menyatakan narasi dan tiga opsi masih perlu disusun; deskripsi ini ringkasan tabel §22.8, bukan pilihan operasional."
 },
 {
  "id": "HARGA-04",
  "title": "Jalur tertutup",
  "category": "harga",
  "pages": [
   139
  ],
  "sourceText": "Perang, banjir, atau kerusakan jalan menutup jalur dagang; komoditas yang biasa masuk naik 20% selama 2–4 turn. Bila pasokan turun, harga hanya boleh naik.\nSumber menyatakan narasi dan tiga opsi masih perlu disusun; deskripsi ini ringkasan tabel §22.8, bukan pilihan operasional."
 },
 {
  "id": "HARGA-05",
  "title": "Selera pasar berubah",
  "category": "harga",
  "pages": [
   139
  ],
  "sourceText": "Kota memiliki bangunan mewah dan transaksi barang mewah; harga perhiasan, kain sutera dan dupa naik 10–25% selama 3–5 turn, tanpa mengubah produksi.\nSumber menyatakan narasi dan tiga opsi masih perlu disusun; deskripsi ini ringkasan tabel §22.8, bukan pilihan operasional."
 },
 {
  "id": "HARGA-06",
  "title": "Penimbunan kembali",
  "category": "harga",
  "pages": [
   139
  ],
  "sourceText": "Harga di atas 125% harga dasar selama 2 turn dan opsi sita dipilih; harga komoditas turun 15% setelah stok dilepas selama 2 turn. Tanpa sita tidak turun otomatis.\nSumber menyatakan narasi dan tiga opsi masih perlu disusun; deskripsi ini ringkasan tabel §22.8, bukan pilihan operasional."
 },
 {
  "id": "HARGA-07",
  "title": "Perang besar",
  "category": "harga",
  "pages": [
   139
  ],
  "sourceText": "Perang aktif lebih dari 3 turn; harga besi, batu bara, senjata dan zirah naik 10–35% selama perang dan 2 turn berikutnya, tetap dibatasi minimum/maksimum.\nSumber menyatakan narasi dan tiga opsi masih perlu disusun; deskripsi ini ringkasan tabel §22.8, bukan pilihan operasional."
 },
 {
  "id": "HARGA-08",
  "title": "Pasar internasional sepi",
  "category": "harga",
  "pages": [
   139
  ],
  "sourceText": "Dua pelayaran berturut-turut gagal menjual mayoritas muatan; harga komoditas ekspor turun 10% selama 2 turn, hanya untuk barang yang diperdagangkan keluar.\nSumber menyatakan narasi dan tiga opsi masih perlu disusun; deskripsi ini ringkasan tabel §22.8, bukan pilihan operasional."
 }
].map(event=>Object.freeze({...event,pages:Object.freeze(event.pages)})));
