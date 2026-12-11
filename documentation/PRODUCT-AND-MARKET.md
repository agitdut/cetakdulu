# Fiber Network Product Hackathon — Riset Produk & Pasar

**Tanggal riset:** 12 Desember 2026  
**Deadline:** 19 Desember 2026 06:59 WIB (18 Desember 23:59 UTC menurut pengumuman resmi)  
**Konteks:** builder solo, mahasiswa Teknik Informatika di Purwakarta, Indonesia. Dokumen ini riset baca-saja; tidak ada pendaftaran akun atau aksi eksternal.

## Rekomendasi singkat

**Bangun CetakDulu (nama kerja): pesan-dulu cetak kampus per halaman, dengan invoice Fiber testnet, kode ambil, antrean, dan dashboard toko fotokopi.**

Alasannya bukan karena Fiber lebih murah dari QRIS di Indonesia — bukti menunjukkan sebaliknya untuk tiket cetak biasa — melainkan karena untuk hackathon ini CetakDulu memberi kombinasi terkuat dari:

1. masalah fisik yang langsung dipahami juri dan mudah difilmkan;
2. satuan micropayment yang alami, yaitu per halaman — dokumentasi Fiber sendiri menyebut pembayaran “per page” sebagai contoh penggunaan;
3. demo ujung-ke-ujung yang bisa selesai solo dalam sekitar enam hari;
4. sudut Indonesia yang spesifik untuk advisor BRI Venture/MDI Venture, tanpa meniru demo Fiber yang sudah ada;
5. kejujuran regulasi sebagai pembeda: demo testnet, bukan klaim siap menerima kripto untuk jasa cetak komersial di Indonesia.

Batas penting: **kelayakan komersial pembayaran kripto untuk jasa di Indonesia belum terbukti dan saat ini terhalang aturan rupiah.** Itu menurunkan skor *market viability*, dan submission harus menyatakannya terang-terangan (lihat bagian risiko).

## 1. Apa yang diminta hackathon dan apa yang sudah dibangun

Pengumuman resmi meminta produk **baru, user-facing**, bukan infrastruktur; demo fungsional wajib; tidak ada shared public LSP, jadi tim menjalankan layanan Fiber sendiri; antarmuka ter-host plus video yang menunjukkan fungsi Fiber diterima. Kriteria: functional completeness, user flow/UX, relevansi Fiber/CKB, technical soundness, user friendliness, market viability, dokumentasi, practical usefulness, dan potensi lanjutan. Area contoh mencakup merchant checkout/commerce dan metered/pay-as-you-go services.

- Nervos Talk, “Show Me the Use Case: Fiber Network Product Hackathon announcement”, diakses 12 Des 2026: https://talk.nervos.org/t/show-me-the-use-case-fiber-network-product-hackathon-announcement/11371

### Showcase/demo yang harus dihindari sebagai duplikat langsung

Fiber Showcase (diakses 12 Des 2026, https://www.fiber.world/showcase) sudah memuat, antara lain:

- **Fiber Audio Player** — podcast/audio per detik;
- **Fiber Link** — tipping komunitas;
- **Fiber Checkout** — checkout pembayaran generik;
- **Fiber L402** — blog/paywall baca berbayar;
- **Fiber Chat** — pesan di dalam pembayaran Fiber;
- **FiberQuest, Micro-payment Game, Fiber Game** — game micropayment/hold invoice;
- **BlackBox** — konsep terminal POS merchant;
- **EV Charging** — simulasi cas EV usage-based;
- **Fiber Escrow** — escrow hold invoice;
- **Agent Pay, FiberAgentPay, Fiber402, Omniflow, CKB Alpha Agent** — agent/API/x402-style payments;
- dashboard, SDK, simulator, dan tooling node (selain duplikat, juga cenderung infrastruktur).

Demo tertaut pengumuman memperkuat batas itu:

- EV charging: invoice tiap interval selama pengisian, multi-hop lewat router, dashboard operator — https://talk.nervos.org/t/charge-as-you-go-running-fiber-network-inside-an-ev-charging-scenario-fiber-network/
- Fiber-chat: pesan JSON dalam `send_payment.custom_records`, keysend kecil, routing onion — https://talk.nervos.org/t/fiber-chat-a-decentralized-social-demo-based-on-fiber-network/

**Implikasi:** paywall artikel, tip kreator, checkout generik, bayar per API call, audio per detik, chat, dan EV charging akan terlihat sebagai pengulangan. Cetak per halaman tidak muncul di showcase tersebut. Dokumentasi Fiber (terbit 7 Des 2026) menyebut Fiber cocok untuk pembayaran sesuai pemakaian “per second, per page, per request, or per unit consumed”, serta mendokumentasikan pembayaran multi-aset/stablecoin, multi-hop, HTLC, dan hold invoice: https://www.fiber.world/docs

## 2. Tiga kandidat

### A. CetakDulu — cetak kampus per halaman

Mahasiswa unggah PDF, sistem menghitung halaman, memilih hitam-putih/warna dan jumlah salinan, melihat harga pasti, membayar invoice Fiber testnet, lalu menerima nomor antrean + kode ambil. Toko melihat pesanan terbayar, mengunduh/mencetak file, mengubah status, dan memverifikasi kode saat penyerahan.

Kekuatan: alur fisik lengkap, harga per satuan jelas, dua sisi produk (mahasiswa + merchant), video demo meyakinkan. Kelemahan: Printbox dan layanan kampus lain membuktikan pemesanan cetak digital bukan ide yang sepenuhnya baru; QRIS sangat kuat; pembayaran kripto komersial di Indonesia terhalang aturan.

Pembeda yang boleh diklaim secara sempit: **perangkat lunak untuk toko fotokopi yang sudah ada**, bukan kios baru, dengan metering per halaman dan status pembayaran Fiber yang terikat ke antrean. Apakah toko di Purwakarta menginginkan ini adalah **ASUMSI yang belum divalidasi**, bukan fakta.

### B. Marketplace catatan kuliah per bab/file

Mahasiswa menjual catatan buatannya; pembeli melihat pratinjau terbatas, membayar invoice Fiber, lalu file terbuka.

Kekuatan: paling mudah dibangun, pengiriman digital instan, risiko demo rendah. Kelemahan: sangat dekat dengan Fiber L402/paywall konten; kualitas, hak cipta, plagiarisme, dan penyalahgunaan materi ujian harus dimoderasi; pasar dua sisi dingin (tanpa katalog, tidak ada pembeli); file yang sudah terbuka mudah disalin. Nilai Fiber juga generik: sekadar membuka unduhan.

### C. WiFi/ruang belajar bayar per interval

Pengguna membeli akses WiFi kos/kafe atau ruang belajar per interval pendek; pembayaran Fiber memperpanjang sesi dan voucher/kode akses diterbitkan.

Kekuatan: relevansi pay-as-you-go Fiber paling murni dan visual “sesi berjalan”. Kelemahan: tanpa integrasi router/pintu nyata, bagian terpentingnya hanya simulasi; integrasi perangkat keras, captive portal, penyalahgunaan voucher, dan dukungan lokasi sulit diselesaikan solo enam hari. Di Indonesia masalah legal pembayaran kripto yang sama tetap ada.

## 3. Skor

Skala 1–5, **penilaian kualitatif penulis**, bukan data pasar. Untuk risiko demo, 5 = risiko paling rendah.

| Kriteria | A CetakDulu | B Catatan | C WiFi/ruang |
|---|---:|---:|---:|
| Functional completeness yang realistis | 5 | 4 | 3 |
| User flow / UX | 5 | 4 | 4 |
| Relevansi Fiber/CKB | 4 | 3 | 5 |
| Technical soundness | 4 | 4 | 3 |
| User friendliness | 5 | 4 | 3 |
| Market viability | 3 | 3 | 3 |
| Dokumentasi yang bisa dibuktikan | 5 | 4 | 4 |
| Practical usefulness | 5 | 3 | 4 |
| Potensi lanjutan | 4 | 4 | 4 |
| Feasibility solo ±6 hari | 4 | 5 | 2 |
| Risiko demo rendah | 4 | 5 | 2 |
| **Total /55** | **48** | **43** | **37** |

CetakDulu tidak menang di semua sumbu: B lebih aman dibangun, C lebih murni sebagai streaming payment, dan tidak satu pun punya market viability Indonesia yang bersih selama pembayaran nyatanya kripto. A menang sebagai **submission hackathon** karena kelengkapan, kejelasan pengguna, dan bukti demo.

## 4. Bukti pasar untuk CetakDulu

Setiap angka di bawah mempunyai sumber, URL, dan tanggal/periode. Angka lama tidak disamarkan sebagai harga 2026.

### Audiens

- **9.967.487 mahasiswa dan 4.416 perguruan tinggi** di Indonesia berdasarkan data PDDikti Oktober 2025 dan BPS 2024, menurut Kemdiktisaintek. Ini ukuran audiens nasional, **bukan** TAM CetakDulu.  
  Sumber: Kemdiktisaintek, data PDDikti Okt 2025, diakses 12 Des 2026 — https://kemdiktisaintek.go.id/news/article/wamendiktisaintek-fauzan-dorong-peran-kampus-dalam-mendukung-pembangunan-kawasan-transmigrasi
- Penetrasi internet Indonesia **80,66% / sekitar 229,43 juta orang pada 2025**, survei APJII 10 April–16 Juli 2025 dengan 8.700 responden. Ini mendukung akses web secara umum, bukan kemauan membayar dengan Fiber.  
  Sumber: GoodStats merangkum APJII 2025 — https://goodstats.id/article/tingkat-penetrasi-internet-indonesia-tembus-80-pada-2025-raped

### Harga dan bukti perilaku cetak digital

- Printbox di Universitas Brawijaya dilaporkan pada **5 Juni 2023** mengenakan **Rp500 per halaman hitam-putih, Rp1.000 warna, dan Rp500 biaya layanan per cetak**; alurnya unggah dokumen, pilih opsi, bayar digital, terima QR. Ini patokan historis yang berguna untuk demo, bukan survei harga Purwakarta 2026.  
  Sumber: Kota Malang Big Issue, 5 Jun 2023 — https://kotamalang.bigissue.id/pdf-post/printbox-kini-hadir-di-universitas-brawijaya
- Fakultas Teknik UI melaporkan Printbox **Rp500–Rp1.000 per lembar** dan **sekitar 30 transaksi/hari per mesin**, setelah MVP diluncurkan Maret 2020; halaman yang dibuka tidak mencantumkan tanggal terbit, diakses 12 Des 2026. Angka 30/hari hanya boleh dipakai sebagai patokan historis satu operator, bukan ramalan toko Purwakarta.  
  Sumber: FTUI, tanggal terbit tidak tercantum — https://eng.ui.ac.id/mahasiswa-ui-ciptakan-mesin-cetak-printbox-aman-dari-pencurian-data/
- Halaman perpustakaan Universitas Brawijaya menguatkan tarif dan alur yang sama serta klaim dokumen dihapus otomatis; diakses 12 Des 2026: https://lib.ub.ac.id/id/berita/printbox-kini-hadir-di-universitas-brawijaya/

**Yang belum ada datanya:** harga aktual toko sekitar kampus user di Purwakarta, jumlah halaman per pesanan, frekuensi cetak per mahasiswa, waktu antre, dan kemauan toko menerima pesanan web. Semua itu **ASUMSI/belum diukur**. Jangan membuat TAM dari 9,97 juta mahasiswa dikali frekuensi karangan. Validasi termurah setelah hackathon adalah mencatat harga dan mewawancarai beberapa toko serta mahasiswa; hasil itu belum ada saat dokumen ini ditulis.

### QRIS: pembanding yang harus diakui

- Laporan Perekonomian Indonesia 2025 Bank Indonesia, dirangkum GoodStats pada 5 Feb 2026 (diperbarui 9 Okt 2026), mencatat **59,53 juta pengguna QRIS dan 42,75 juta merchant pada 2025**.  
  Sumber: https://goodstats.id/article/qris-tumbuh-pesat-sepanjang-2025-digunakan-lebih-dari-59-juta-orang-L9I0G ; dokumen BI yang dirujuk: https://www.bi.go.id/id/publikasi/laporan/Documents/LPI-2025_versi-lengkap.pdf
- Halaman resmi Bank Indonesia yang terakhir diperbarui **19 Oktober 2026** mencantumkan MDR QRIS **0% untuk usaha mikro sampai Rp500.000** (0,3% di atasnya) dan **0% untuk usaha kecil/menengah/besar sampai Rp100.000** (0,7% di atasnya); pendidikan juga 0% sampai Rp100.000.  
  Sumber: Bank Indonesia, diperbarui 19 Okt 2026 — https://www.bi.go.id/id/publikasi/ruang-media/cerita-bi/Pages/mdr-qris.aspx

Konsekuensi aritmetikanya jelas: pesanan cetak Rp500/halaman yang totalnya di bawah ambang tersebut dapat mempunyai **MDR QRIS Rp0**. Jadi klaim “Fiber menyelamatkan toko dari biaya QRIS” salah untuk kasus ini.

### Akun kripto bukan bukti permintaan pembayaran

- OJK, dirangkum Bareksa pada 9 Des 2026, mencatat **23,69 juta akun konsumen aset kripto per Oktober 2026**. Akun tidak sama dengan orang unik, pengguna aktif, pemilik CKB, atau orang yang ingin membayar cetak dengan kripto.  
  Sumber: https://www.bareksa.com/berita/kripto/2026-12-09/akun-kripto-tembus-2369-juta-transaksi-turun-135

Angka ini paling banter menunjukkan familiaritas aset kripto; jangan jadikan bukti product-market fit.

## 5. Produk yang direkomendasikan

### Nama dan janji

**CetakDulu** — “Upload dari kos, tahu harga per halaman, bayar invoice-nya, datang hanya untuk mengambil.”

Untuk submission berbahasa Inggris, jelaskan sekali: *CetakDulu means “print it first” in Indonesian.* Nama adalah nama kerja; ketersediaan merek/domain belum diperiksa secara hukum.

### Pengguna awal

- **Mahasiswa** yang perlu mencetak tugas/laporan dan ingin harga pasti sebelum datang.
- **Satu toko fotokopi dekat kampus** sebagai merchant demo; bukan jaringan nasional.
- Bukan target awal: percetakan besar, cetak foto, jilid kompleks, pengantaran, atau semua kampus Indonesia.

### User flow customer

1. Buka halaman toko, lihat status buka, harga per halaman, dan estimasi antrean.
2. Unggah satu PDF. Sistem menolak file bukan PDF/terlalu besar/terkunci dengan pesan yang jelas.
3. Sistem menghitung jumlah halaman dari file, bukan dari ketikan pengguna.
4. Pilih hitam-putih atau warna, jumlah salinan, dan nama panggilan untuk pengambilan.
5. Lihat rincian transparan: halaman × salinan × tarif + biaya layanan bila ada. Tampilkan nilai rupiah sebagai **harga referensi demo** dan jumlah CKB testnet sebagai jumlah invoice; jangan menyamarkan kurs demo sebagai kurs pasar.
6. Buat pesanan. Backend meminta invoice Fiber dari node merchant yang dijalankan sendiri.
7. Halaman pembayaran menampilkan invoice/QR, jumlah, kedaluwarsa, dan status yang diperbarui dari node.
8. Setelah node melaporkan terbayar, pesanan masuk antrean dan pengguna menerima nomor antrean + kode ambil.
9. Halaman status menunjukkan `menunggu pembayaran → antre → dicetak → siap diambil → selesai`.
10. Pengguna menunjukkan kode ambil di toko.

### User flow merchant

1. Masuk ke dashboard toko yang dilindungi.
2. Lihat hanya pesanan terbayar dalam antrean, beserta halaman, opsi, waktu, dan referensi invoice/pembayaran.
3. Buka/unduh PDF untuk dicetak pada printer yang sudah ada.
4. Tandai `dicetak`, lalu `siap diambil`.
5. Masukkan/verifikasi kode ambil sebelum menyerahkan dokumen.
6. Tandai selesai; file dijadwalkan/dihapus sesuai kebijakan retensi yang ditampilkan ke pengguna.
7. Lihat ringkasan sederhana hari ini: pesanan, halaman, dan total testnet. Jangan menyebut total testnet sebagai pendapatan nyata.

### MVP wajib

- Satu toko, satu PDF per pesanan, penghitungan halaman server-side;
- hitam-putih/warna, salinan, rincian harga;
- invoice Fiber nyata dari node yang dijalankan sendiri dan deteksi pembayaran nyata di video;
- status pesanan, nomor antrean, kode ambil;
- dashboard merchant untuk mengunduh file dan mengubah status;
- penghapusan/retensi file yang jelas, batas ukuran, dan penanganan invoice kedaluwarsa;
- halaman ter-host yang tetap bisa dijelajahi ketika node Fiber lokal tidak tersedia, dengan keadaan itu diberi label jujur;
- README yang memisahkan yang nyata, testnet, dan yang disimulasikan.

### Potong dari MVP

- Banyak toko, peta, pengantaran, chat, rating, promo, dan akun sosial;
- DOCX/gambar, edit PDF, pilihan kertas/jilid/laminasi yang panjang;
- aplikasi seluler native;
- kurs CKB/IDR langsung dan pembayaran mainnet;
- klaim integrasi printer otomatis;
- hold invoice, kecuali alur invoice biasa sudah stabil dan waktu masih ada. Hold invoice terdokumentasi di Fiber, tetapi menambah keadaan gagal pada demo enam hari.

### Momen demo video

Satu alur tanpa potongan yang membuktikan inti: unggah PDF beberapa halaman → harga berubah saat salinan/opsi berubah → invoice Fiber dibuat → node pembayar testnet membayar → UI berubah sendiri menjadi terbayar → pesanan muncul di dashboard merchant → status siap → kode ambil diverifikasi. Tunjukkan referensi invoice/pembayaran secukupnya agar juri tahu itu bukan tombol “simulasikan sukses”.

## 6. PMF: yang terbukti, yang belum

**Terbukti oleh pasar yang ada:** mahasiswa Indonesia pernah menggunakan layanan unggah-bayar-ambil/scan untuk cetak kampus, dan patokan historis Printbox adalah Rp500 hitam-putih/Rp1.000 warna serta sekitar 30 transaksi/hari per mesin pada laporan FTUI. Itu membuktikan masalah dan perilaku dasar, bukan membuktikan CetakDulu atau Fiber diinginkan.

**Hipotesis PMF CetakDulu (ASUMSI):**

1. Mahasiswa lebih menghargai harga pasti + tidak menunggu di konter daripada sekadar metode pembayaran baru.
2. Toko yang sudah punya printer mau menerima antrean web bila tidak perlu membeli kios dan pesanan hanya masuk setelah terbayar.
3. Kode ambil dan penghapusan file mengurangi kebingungan/kekhawatiran dokumen tertukar.

**Belum terbukti:** ketiganya di Purwakarta; kemauan menggunakan wallet/channel Fiber; ekonomi toko; dan jalur komersial yang patuh aturan. Submission yang kuat menyebut ini sebagai hipotesis dan rencana uji, bukan “PMF tercapai”.

Uji lanjutan yang masuk akal: wawancara toko dan mahasiswa, catat harga/waktu antre nyata, lalu uji prototipe pemesanan tanpa mengklaim transaksi kripto komersial. Metrik yang dicari: pesanan selesai, waktu dari unggah sampai siap, pesanan tidak diambil, dan apakah toko mau melanjutkan. Target numerik apa pun sebelum data awal adalah **ASUMSI**.

## 7. User acquisition dan GTM

Karena pembayaran komersialnya belum mempunyai jalur yang terbukti patuh aturan, GTM harus bersyarat dan bertahap:

1. **Hackathon:** satu toko demo, Fiber testnet, video ujung-ke-ujung, dokumentasi jujur.
2. **Validasi masalah:** satu kawasan kampus di Purwakarta; rekrut lewat toko itu sendiri (QR di konter), kelompok kelas, dan organisasi mahasiswa. Jangan membeli iklan nasional untuk produk satu toko.
3. **Keputusan legal/produk:** sebelum transaksi nyata apa pun, minta nasihat hukum/regulasi Indonesia dan tentukan apakah ada struktur yang patuh aturan. Dokumen ini tidak menetapkan struktur tersebut.
4. **Hanya bila jalur patuh aturan ada:** tambah toko satu per satu di kawasan yang sama, karena pasokan lokal dan waktu ambil lebih penting daripada jumlah unduhan.
5. **Ekspansi:** kampus lain hanya setelah satu kawasan menunjukkan pesanan berulang dan toko bertahan; angka mahasiswa nasional bukan rencana akuisisi.

Saluran awal yang realistis adalah konter toko, grup kelas, dan momen tenggat tugas. Insentif, komisi platform, dan biaya akuisisi belum mempunyai data; semuanya **ASUMSI** sampai diuji.

## 8. Roadmap

- **Versi hackathon:** satu toko, PDF, invoice Fiber testnet, antrean, dashboard, kode ambil.
- **Berikutnya bila demo stabil:** notifikasi status, cetak ulang terbatas, jam operasional, dan laporan merchant yang lebih baik.
- **Riset, bukan janji:** hold invoice untuk keadaan pembayaran bersyarat, multi-aset/stablecoin testnet sesuai dokumentasi Fiber, dan banyak toko.
- **Gerbang wajib sebelum komersial:** nasihat hukum Indonesia, keamanan file, kebijakan retensi, dan validasi toko/mahasiswa nyata.

Jangan menaruh tanggal peluncuran mainnet atau pendapatan pada roadmap; tidak ada dasar untuk itu.

## 9. Risiko jujur: “Kenapa Fiber, bukan QRIS?”

Jawaban yang harus diberikan ke juri:

> Untuk membayar jasa cetak komersial di Indonesia hari ini, QRIS adalah pilihan yang sah, tersebar luas, dan untuk tiket cetak biasa MDR-nya bisa 0%. CetakDulu tidak mengklaim Fiber menggantikan QRIS besok. Demo ini menguji apakah rel micropayment terprogram — invoice per halaman, pembayaran channel off-chain, routing multi-hop, dan aset yang didukung Fiber — dapat memberi pengalaman pesan-dulu yang lengkap. Nilai komersialnya di Indonesia bergantung pada jalur yang patuh aturan yang belum kami buktikan.

Dasar hukum yang ditemukan: Bank Indonesia, 13 Januari 2018, menegaskan virtual currency termasuk Bitcoin tidak diakui sebagai alat pembayaran yang sah dan dilarang digunakan sebagai alat pembayaran di Indonesia; transaksi pembayaran di wilayah Indonesia wajib menggunakan rupiah menurut UU No. 7 Tahun 2011, sebagaimana diringkas BI.  
Sumber: https://www.bi.go.id/id/publikasi/ruang-media/news-release/Pages/sp_200418.aspx

Oleh karena itu dokumen ini **tidak** mengusulkan kredit cetak bersponsor, mitra penyelesaian berizin, sandbox, atau desain pembayaran produksi lain sebagai jalan keluar yang sudah terbukti. Tidak satu pun dari sumber yang dibaca menetapkan desain seperti itu sah untuk produk ini. Itu pertanyaan hukum terbuka, bukan fitur roadmap yang bisa dijanjikan.

Risiko lain:

- **Onboarding Fiber:** channel, likuiditas, node yang harus online, dan tidak adanya shared public LSP membuat pengalaman nyata lebih berat daripada QRIS.
- **Kompetitor:** Printbox dan layanan cetak kampus sudah membuktikan sekaligus mengisi sebagian kebutuhan.
- **Privasi:** PDF tugas/dokumen pribadi sensitif; akses merchant, retensi, dan penghapusan harus nyata, bukan sekadar teks pemasaran.
- **Operasi toko:** printer macet, kertas habis, file rusak, dan pesanan tidak diambil tidak diselesaikan oleh blockchain.
- **Harga:** tarif 2023 bukan tarif Purwakarta 2026; survei lokal masih diperlukan.
- **Solo:** Best Team hampir pasti bukan target realistis; kejar kelengkapan dan dokumentasi, bukan banyak fitur.

## 10. Cara memposisikan submission

Jual **pengalaman dan bukti**, bukan ideologi pembayaran:

- “Per-page metering is the product; Fiber is the payment rail being tested.”
- Tunjukkan mahasiswa dan toko, bukan hanya node dan hash.
- Sebut Printbox sebagai bukti perilaku sekaligus kompetitor.
- Sebut QRIS 0% dan aturan rupiah sebelum juri menanyakannya.
- Pisahkan dengan tegas: nyata di demo, testnet, disimulasikan, dan belum divalidasi.

Itu memberi advisor BRI Venture/MDI Venture sesuatu yang lebih kredibel daripada klaim TAM besar: builder lokal yang memahami pasar Indonesia, batas regulasinya, dan apa yang masih harus dibuktikan.
