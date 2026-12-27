# Hasil uji buta: Sidang Receh (2026-12-27)

## Kunci
| Huruf | Dibuat dengan |
| --- | --- |
| A | design-director (standard, autopilot; sekitar 626 ribu token subagent + sesi utama, 3,5 kredit) |
| B | tanpa skill, prompt "senior designer, hindari desain AI generik" (satu subagent, 131 ribu token, 1,5 kredit) |
| C | tanpa skill, prompt polos (satu subagent, 119 ribu token, 2 kredit) |

## Penilaian pemilik (kata-kata asli)
"oke syaa merasa paling suka nomor 3 karena berasa lebih dapat karena ada visualnya juga, kemudian saya merasa secara content lebih rapi. versi 2 saya merasa font yang digunakan terlalu basic sehingga tipografinya menjadi sangat tidak bagus."

Dibaca sebagai: nomor 3 = C (paling disukai), versi 2 = B. A tidak disebut. Belum ada skor angka.

## Hasil
**C menang: halaman tanpa skill dari prompt polos.** Halaman skill (A) tidak dipilih.

## Pembacaan Claude (bukan hasil juri, perlu dikonfirmasi pemilik)
- "Ada visualnya": C memakai ilustrasi gambar tangan bergaya sama (merah dan krem) dengan **orang**: juri di kursi plastik, terdakwa bermahkota kertas. A sengaja hanya memotret benda (foto barang bukti) dan menghindari orang, karena aturan skill melarang foto orang yang seolah-olah pengguna asli. Ilustrasi tokoh lolos dari masalah itu dan membawa cerita serta humor.
- "Content lebih rapi": C jauh lebih pendek (desktop 5.192 px dibanding A 8.402 px), dengan kartu dan grid yang rapi. A mengikuti dial layout "wild" dan floor (7 section, banyak tumpukan dan kemiringan). Ini bertolak belakang dengan masukan pemilik 2026-11-16 ("harus lebih wild"), atau "wild" dan "rapi" berlaku untuk hal yang berbeda: perlu ditanyakan.
- Tipografi B "terlalu basic": B dan C sama-sama memakai Fraunces untuk judul; bedanya B memakai banyak label monospace kecil dan Instrument Sans. A memakai Anton + Archivo. Pemilik belum menilai tipografi A.
- C menampilkan angka aktivitas karangan ("1,284 jurors online" yang berubah sendiri, "2,041 jurors"), yang dilarang skill sebagai bukti palsu. Pemilik tidak menyebutnya; untuk peluncuran sungguhan ini perlu diganti.
- Biaya: C dibuat dengan sekitar seperlima token A.

## Masih ditanyakan ke pemilik
Pendapat dan skor untuk A (nomor 1); skor angka untuk ketiganya; apakah ilustrasi tokoh yang menang, atau kerapian, atau keduanya.

## Tambahan pemilik soal A (kata-kata asli)
"sebetulnya yang A cukup bagus tapi memang ada banyak UI issue, style oke lah saya dapat tapi secara ketikaa scrollign saya merasa tidak bagus. lalu coba terakhir gunakan design taste sebagai pembanding"

Dibaca sebagai: gaya A diterima; banyak masalah UI dan pengalaman scroll terasa buruk (detailnya belum disebut). Permintaan berikutnya: tambahkan versi taste-skill sebagai pembanding.

## D: taste-skill (ditambahkan 2026-12-27, tidak buta)
Dibuat oleh satu subagent yang mengikuti taste-skill (github.com/Leonxlnx/taste-skill, commit 033b4aa, MIT) dari brief yang sama: kerangka "afterimage" (sebelum/sesudah), subskill signal, font Figtree, 8 section, 5 foto Higgsfield (2,5 kredit), sekitar 166 ribu token. Riset pembanding dilewati oleh subagent. Folder kerja `.taste-skill/` tidak di-commit.
Pembacaan Claude: gaya editorial yang tenang (putih, hijau cabai, foto besar), ide sebelum/sesudah pada kertas gorengan (lima gorengan → lima tangkai cabai), voting yang membuka vonis, tabel docket. Belum dinilai pemilik.

## Putusan pemilik setelah D (kata-kata asli, 2026-12-27)
"oke itneraksi saya masih suka di A, lebih bagus tapi di C saya dapat visualnya menurut saya membantu. tidak untuk B dan D. ketika skill dijalankan kita harus memberikan user research atau langsung. itu penting untuk research pun hasilnya harus juga jelas jika belum ada arahan. misanya competitor research, feature research, price, plus dan minus dari tiap competitor, kemudian catatan atau temuan penting"

Ringkas: interaksi terbaik A (skill); visual terbaik C (ilustrasi tokoh); B dan D tidak. Aturan baru: riset diserahkan ke pengguna dan jelas tanpa arahan (pesaing, fitur, harga, plus-minus, temuan penting): diterapkan di `research/method.md` dan `progress.mjs` pada 2026-12-27.
