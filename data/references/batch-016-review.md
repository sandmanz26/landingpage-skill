# Review batch-016: 16 situs pemenang penghargaan, dua per sektor (riset tambahan)

Tanggal: 2026-12-20. Batch ini bukan kiriman Anda. Saya menyusunnya karena Anda meminta riset lebih dalam dan lebih banyak situs.

**Cara memilih situs.** Agen riset memilih dari Awwwards Site of the Day dan Honorable Mention 2025-2026. Penghargaan setiap situs dicek di halaman Awwwards-nya. Ada 8 sektor, masing-masing 2 situs:
- spa/yoga
- skincare
- fashion
- brand makanan
- toko roti/kafe
- hotel/apartemen
- klinik gigi
- jasa lokal/kursus

Tiga situs dari Bali (Goldust, Taru, Tandjung Sari). Dua lagi berkaitan dengan Indonesia: salah satu pengembang TrueKind bernama Indonesia, dan Surfing Academy menjual trip ke Mentawai dan G-Land.

**Cara membaca dan menilai.** Setiap situs dibaca dengan pembaca cepat (`read.mjs`). Kecepatannya diukur dengan `speed.mjs`, yaitu simulasi HP di jaringan Slow 4G dengan CPU 4x lebih lambat. Penilaian dilakukan satu juri, saya sendiri sebagai koordinator. Data ada di `batch-016.json`, dan berkas juri di `jury/batch-016/`.

Yang belum terverifikasi:
- Inspector tidak dijalankan, jadi kontras, layout shift, dan target ketuk tidak diukur. Style card juga belum dibuat.
- Tampilan ponsel Taru Bali, TrueKind, Tandjung Sari, dan Aventura hanya memperlihatkan loader. Tandjung Sari sebagian besar terbaca di balik pop-up, jadi skornya paling tidak pasti.
- Angka kecepatan adalah estimasi lab di mesin ini, bukan data pengunjung nyata.
- Anda belum menilai batch ini. Skor Anda biasanya 2-3 poin di atas skor juri.

## Skor juri dan kecepatan

| Situs | Sektor | Skor | LCP lab | Muatan awal | Catatan |
| --- | --- | --- | --- | --- | --- |
| Nettie's Bees | madu, usaha keluarga | **8,0** | 2,5 s | **549 KB** | cerita terbaik, sekaligus paling ringan |
| Surfing Academy | kursus/trip selancar | 7,5 | 5,8 s | 1,4 MB | ilustrasi tangan, jadwal trip yang jelas |
| Casa Momo | apartemen, Graz | 7,3 | 1,5 s* | 8,0 MB | tuan rumah memperkenalkan diri |
| CRISP | barbershop | 7,2 | 7,0 s | 7,8 MB | daftar harga sebagai tabel tipografi |
| Yogamaya | studio yoga | 7,0 | 2,5 s | 5,3 MB | menu sebagai huruf raksasa |
| TrueKind | skincare | 7,0 | 1,1 s* | 6,3 MB | judul tertutup loader >30 s |
| Bernice Bakery | toko roti | 7,0 | 15,8 s | 2,3 MB | pita miring "BESTSELLERS", stiker bulat |
| Aventura Dental Arts | klinik gigi | 7,0 | 2,1 s | 5,8 MB | potret hitam-putih + judul serif miring |
| Deadly Ponies | tas kulit | 6,9 | 18,8 s | 4,7 MB | gambar utama di-lazy-load (FAIL) |
| Taru Bali | body care, Bali | 6,7 | 23,6 s | 5,5 MB | layar kosong saat loading |
| LAVA dental | klinik gigi | 6,7 | 8,4 s | 1,4 MB | halaman 32.800px |
| Krem & Kanel | toko roti | 6,6 | - | 1,7 MB | bentuk produk jadi elemen brand |
| Agrumea Farm | selai, Sisilia | 6,4 | 9,3 s | 1,9 MB | WebGL, scroll dibajak |
| Almada | fashion | 6,3 | 9,4 s | 9,5 MB | 6,8 MB video di muatan awal |
| Goldust Spa | spa, Bali | 6,1 | 14,2 s | 16,2 MB | gerbang "Enter with music", video 14 MB |
| Tandjung Sari | hotel, Bali | 5,8 | 7,0 s | 11,7 MB | pop-up menutupi, trailer 24 MB |

\* Angka LCP yang cepat ini menipu: yang terukur adalah teks loader, bukan isi halaman. Lihat temuan 2.

## Lima temuan yang mengubah skill

**1. Situs yang dipuji ternyata berat.** Median muatan awal sekitar 5,3 MB di HP. Pembandingnya: median beranda web di HP 2,6 MB, dan target Lighthouse di bawah 1,6 MB. Dari 16 situs, hanya 3 yang benar-benar menampilkan isi dalam 2,5 detik.

Jadi kita ambil *tampilannya*, bukan bobotnya. Skor tertinggi justru diraih situs paling ringan: Nettie's Bees, 549 KB. Kesannya datang dari komposisi, tipografi, dan foto, bukan dari megabyte.

Yang ditambahkan ke skill:
- Pemeriksaan kecepatan di setiap inspeksi, dengan budget dari spec.
- `photos.mjs fit` untuk mengecilkan foto ke WebP.
- Kit dibuat ringan sejak awal: muatan awal 314 → 162 KB.

**2. Loader membuat angka LCP menipu.** 7 dari 16 situs dibuka dengan loader, penghitung 00-99, atau layar "enter". Di 4 di antaranya, ponsel hanya menampilkan loader. LCP tidak peduli apakah elemennya tertutup, jadi TrueKind tercatat 0,9 detik padahal judulnya masih tertutup penghitung setelah 30 detik.

Ukuran baru, `speed-title-late`, mengecek kapan h1 benar-benar terlihat tanpa tertutup. Aturan "tanpa layar loading" sebenarnya sudah ada di `motion/functions.md` tetapi belum pernah ditegakkan. Sekarang ditegakkan.

**3. Usaha kecil menang lewat cerita yang spesifik, bukan efek.** Ini yang dilakukan Nettie's Bees:
- Bab bernomor dari sarang ke meja (01-04).
- Skala warna madu dari terang ke gelap sebagai pemilih produk.
- Kalender panen setahun.
- Pendirinya tampil sebagai tokoh ("Nettie, the Queen Bee").

Casa Momo melakukan hal serupa dengan "Hi, I'm Moritz", dan Surfing Academy dengan foto sang pelatih yang dicoret-coret tangan. Pola ini cocok untuk klien UMKM Anda, dan bisa dibuat tanpa WebGL.

**4. Kekhasan lewat tipografi lebih murah daripada lewat video.**
- Menu Yogamaya adalah hero itu sendiri: kata-kata raksasa dengan ilustrasi menembus huruf.
- CRISP menyajikan daftar harga sebagai tabel tipografi.
- TrueKind memakai pita pernyataan "RADICAL TRANSPARENCY. HIDE NOTHING."

Ketiganya ringan dan sudah tercakup di komposisi `index-in-type` dan `statement-band`.

**5. Pop-up di layar pertama merusak kesan pertama.** Ini terjadi di 4 situs: Yogamaya (promo), Deadly Ponies (negara), Tandjung Sari (newsletter), dan Almada (cookie). Inspector sudah memotret dan menutupnya. Ini dicatat sebagai pola yang dihindari, bukan aturan baru.

## Kandidat untuk library

| Pola | Dari | Status |
| --- | --- | --- |
| Bab bernomor proses, gambar berganti saat bab menempel | Nettie's Bees | dicatat di resep `build-on-scroll` (seen_in) |
| Skala warna varian produk sebagai pemilih | Nettie's Bees | kandidat komposisi baru, belum dibuat |
| Kata menyala satu per satu saat dibaca | Casa Momo, LAVA, Goldust | kandidat resep motion baru, belum dibuat (perlu penilaian Anda) |
| Judul melebar keluar layar, bergeser saat scroll | Aventura | dicatat di resep `type-as-image` |
| Ganti warna dasar per bab (krem → hijau hutan) | Taru Bali | dicatat di resep `chapter-ground` |
| Tuan rumah/pendiri sebagai tokoh bernama | Casa Momo, Nettie's Bees | usulan untuk `copy/method.md`, menunggu persetujuan Anda |
| Daftar harga sebagai tabel tipografi per tingkat | CRISP | kandidat komposisi |
| Coretan tangan di atas foto | Surfing Academy | kandidat untuk `rules/illustration.md` |

## Pertanyaan untuk Anda

1. Mohon skor visual dan ship (1-10) untuk situs yang menarik bagi Anda. Tidak perlu semuanya.
2. Apakah "kata menyala saat dibaca" dan "pendiri sebagai tokoh" boleh saya jadikan resep dan aturan copy?
