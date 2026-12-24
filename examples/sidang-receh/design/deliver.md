# Deliver: Sidang Receh (create, standard effort, autopilot gates, 2026-12-24)

## Yang dibangun
Landing page statis berbahasa Inggris: `examples/sidang-receh/index.html` + `styles.css` + `app.js` (5,5 KB), font self-hosted (Anton + Archivo, OFL) di `fonts/`, 6 foto WebP di `img/`. Buka `index.html` langsung di browser; semua interaksi jalan tanpa server.
Tujuh section: kasus terbuka (hero, voting + notify) → cara kasus berjalan (4 langkah, persetujuan dulu) → demo docket (3 kasus) → vonis kemarin (tekan stempel) → menu hukuman → aturan pengadilan + FAQ → ajukan kasus (form summons + share).
Screenshot: `.design/snapshots/2026-12-24-v1/` (desktop-fold, mobile-fold, sheet-desktop, sheet-mobile, d-hero-voted, d-verdict-open, d-form-sent, m-hero-voted).

## Arah dan ide
Arah C "the page is the object" + B "one motif" (deal di `.design/directions/deal.json`, pilihan dan alasannya di `choice.md`).
Ide: **kertas pembungkus gorengan (koran bekas, formulir lama) menjadi alat tulis pengadilan**: setiap kasus ditulis di lembar kertas sobek, vonis jatuh sebagai stempel merah.
Dial: warna berani, huruf ekspresif, foto, motion cerita, layout bebas (wild), brand kuat.

## Riset (ringkas; lengkap di `.design/research.md`)
- Kategori ramai dengan aplikasi "AI judge" (SettleThis, Who is Right, Wrongr); pembeda kita: **orang** yang menghakimi, dan **hukuman** yang benar-benar dijalani (#1, roast #9).
- AITA memberi kosakata vonis tetap dan mengunci vonis setelah ~18–24 jam; orang kembali untuk melihat hasil (komunitas "updates") → jam vonis dan "notify me" (#2, #3).
- Klise kategori: mockup HP, maskot hakim AI, judul "Who's right?" → semua dihindari (#4).
- Gorengan sekitar Rp1.500/buah (Mojok 2025) → "Rp4.500 on trial" (#5).
- Belum ada pengguna, angka atau ulasan → semua kasus dan hitungan ditandai demo/sample (#7).
- Keterbatasan: halaman App Store dibaca dari hasil pencarian, ulasan pengguna tidak dibaca, sebagian kata pelanggan masih asumsi.

## Alasan desain
| Keputusan | Alasan UX | Trade-off | Sumber |
| --- | --- | --- | --- |
| Aksi pertama = voting di kasus terbuka, "File a case" kedua | Pengunjung datang dari link teman untuk menilai, belum punya kasus sendiri; voting juga mengisi juri (Produk) | Lebih sedikit kasus yang diajukan dari kunjungan pertama; kapan tidak: halaman untuk orang yang sudah punya kasus (iklan berbayar) | roast #3; riset #1 |
| Kasus di hero dibiarkan terbuka, vonis contoh ada di kasus kemarin | Rasa penasaran ("bikin balik") tidak dihabiskan di halaman; vonis tetap terlihat lewat kasus lain (Produk) | Pengunjung yang ingin tahu hasil sekarang harus scroll; kapan tidak: kalau backend vonis sungguhan belum siap dalam 24 jam, janji kembali jadi kosong | roast #1; riset #3 |
| Persetujuan terdakwa sebelum kasus publik, nickname saja, "Not a real court" di hero dan footer | Mengurangi risiko mempermalukan orang dan kesan pengadilan sungguhan (Bisnis) | Satu langkah lagi sebelum kasus tayang, sebagian kasus tidak akan pernah diterima; kapan tidak: tidak ada | roast #4, #5 |
| Kertas pembungkus + stempel sebagai sistem visual, bukan mockup HP | Hanya dunia gorengan-receh yang punya ini; lolos uji pesaing (Kreatif) | Butuh foto barang bukti yang bagus; tanpa foto lembar kertas terasa polos | strategi §5; roast #6; juri visual-motion |
| Suara dari tautan teman masuk "friends' gallery", tidak dihitung | Keadilan terlihat: yang memutus orang asing; menjawab kontradiksi pertumbuhan vs adil (Produk) | Teman merasa suaranya "tidak berarti", bisa menurunkan keterlibatan awal | roast #8; juri bisnis |
| Inggris campur kata Indonesia tanpa glosarium di hero | Lelucon tetap hidup ("He ate 5. Ngaku 3."); pengunjung luar Indonesia dapat kasus charger yang universal (Desain) | Pengunjung non-Indonesia mungkin tidak paham "ngaku"/"gorengan" | roast #7 |

## Review engineering
Verdict **fix**, 0 blocking (`.design/review/engineering.json`). 9 dari 11 temuan diperbaiki (token warna, live region counter, aria-invalid, reduced motion, form method, tombol "File a case" di header HP). Terbuka dengan alasan: ENG9 (belum ada srcset; tiap gambar satu WebP 900px 47–127 KB, di dalam budget), ENG10 (satu reset `!important` untuk grid di HP).
Budget terukur: total semua file ≈ 748 KB, first load ≈ 280 KB (5 dari 6 foto lazy), gambar terbesar 124 KB (batas 130), JS 5,5 KB (batas 12). Target ≤ 1.000 KB: lolos.

## Penilaian
| Kriteria | Ronde 1 (2 juri AI) | Ronde 2 (verifier) |
| --- | --- | --- |
| Business | 7 | 7 |
| Customer | 7 | 7 |
| Story | 8 | - |
| Clarity | 8 | - |
| Distinctiveness | 7 | 8 |
| Craft | 6 | 6 |
Gabungan ronde 1: 7,2. Ronde 3 (perbaikan stempel, notify di layar pertama, lingkaran krem dibuang, share disembunyikan sampai terkirim) **hanya dicek oleh saya, bukan juri independen**. Catatan kalibrasi: juri AI di proyek ini biasanya 2–3 poin di bawah penilaian pemilik untuk situs yang pemilik sukai; skor di atas bukan penilaian manusia.
Floor: 8 dari 8. Inspector: 0 FAIL, 2 WARN. Lint: bersih. Lima pertanyaan pelanggan: semua dijawab sebelum layar ke-6 (visitor walk di `.design/copy.md`).
WARN yang dipertahankan: shadow-on-everything (8 kotak): bayangan tinta 4px hanya ada di tombol utama yang bisa ditekan dan hilang saat ditekan; itu feedback tekan, bukan kedalaman kartu.
Fit: warna 2 keluarga kromatik (target 4+) dipertahankan: merah = stempel dan aksi, kuning = bukti, sisanya kertas dan tinta; menambah warna akan merebut peran merah. Rasio huruf terukur ×7,2 karena fit memakai kalimat lead 23px sebagai body; H1 166px dibanding teks 17px = ×9,8.

## Yang masih kurang
- Tidak ada backend: voting, notify, summons, share dan jam vonis adalah demo. Metrik produk (kembali dalam 24 jam) tidak bisa diukur halaman statis.
- Tidak ada uji dengan pengguna atau penilaian manusia. Risiko hukum (UU ITE, simbol negara) hanya dinalar oleh roast, belum dicek ahli hukum.
- Pengunjung non-Indonesia belum diuji.

## Hipotesis setelah peluncuran
- Jam vonis + notify menaikkan kunjungan ulang 24 jam (metrik: % pengunjung yang membuka vonis sehari kemudian).
- Menampilkan pembelaan terdakwa menaikkan jumlah suara per kasus (metrik: suara per kasus).
- "Friends' gallery" tidak menurunkan suara dari tautan bersama (metrik: suara per kunjungan dari link vs organik).

## Konten contoh dan pengganti
- **Wordmark sementara**: "SIDANG RECEH" + segel spatula dan cabai (`data-placeholder-logo`): placeholder, ganti dengan logo dari desainer.
- **[SAMPLE] / data-sample**: kasus 0412, 0409, 0410, 0411, 0398 dengan nickname, kutipan, hitungan suara, jam vonis; email clerk@sidangreceh.example; harga "gratis" (belum diputuskan); aturan 24 jam / 15 suara / 48 jam / Rp100.000. Semua mock UI (kartu kasus, voting, form notify, form summons, tautan WhatsApp demo) ditandai `data-sample`. Untuk menggantinya kirim: aturan produk final, contoh kasus nyata (dengan izin), alamat kontak.

## Gambar pengganti
Semua 6 foto di halaman adalah **gambar AI-generated (Higgsfield, model nano_banana_3)**, ditandai `data-generated`, dan harus diganti sebelum tayang (atau diputuskan tetap dipakai sebagai ilustrasi dengan lisensinya dicek): `exhibit-gorengan`, `gavel-spatula`, `exhibit-charger`, `exhibit-esteh`, `exhibit-martabak` (dibuat ulang karena versi pertama terbaca seperti pizza), `sentence-bag`. Kredit terpakai: 3,5 dari 30 yang diizinkan (saldo 466 → 462,5).
Shot list untuk pengganti: foto barang bukti nyata dari pengguna (dengan izin), atau pemotretan bergaya dari enam objek yang sama dengan flash keras, meja kayu warung, dan penanda bukti kuning.

## Supaya lebih bagus
1. **Putuskan aturan produk** (gratis atau berbayar, 24 jam / 15 suara, hukuman apa yang boleh): semua angka [SAMPLE] bisa jadi fakta, dan halaman bisa menjanjikan hal yang benar-benar terjadi.
2. **Kirim 3–5 kasus nyata dari grup chat** (dengan izin, nickname saja): docket akan terasa hidup dan lucunya lebih spesifik daripada contoh saya.
3. **Sambungkan backend minimal** (voting dan notify): tanpa itu, kail "kembali untuk vonis" hanya janji; dengan itu metrik 24 jam bisa diukur.
4. **Nilai secara buta** halaman ini dibanding versi tanpa skill (atau taste-skill) oleh tim: skor juri AI di sini belum dikalibrasi ke selera pemilik.
5. **Logo dan foto final** dari desainer/fotografer: wordmark dan foto AI saat ini menahan rasa "produk jadi".

## Biaya run (terukur dari subagent)
Subagent: roast 89k, reason 125k, engineering 113k, juri visual-motion 97k, juri bisnis 94k, verifier 92k, baca web 16k = **sekitar 626k token** (di atas perkiraan standard 320–430k karena reason roast 125k dan satu ronde verifier). Sesi utama di luar angka ini, tidak terukur.
