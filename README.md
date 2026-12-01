# Competency Test Simulator

Buka `index.html` langsung di browser (tanpa server, tanpa internet).

- `index.html`, `style.css`, `script.js` — aplikasi
- `questions.js` — bank soal (80 soal aktif)

## Pengaturan (script.js → Config)
- `SECONDS_PER_QUESTION` = 60 (durasi = jumlah soal × 60 detik)
- `PASS_SCORE` = 70

## Catatan bank soal
- Teks soal & opsi dari `Kompetensi_18_20_25_26_27.txt`; kunci dari sorotan hijau di dokumen Word.
- `shuffleOptions:false` → opsi merujuk huruf lain ("Jawaban a, b dan c benar"), urutannya dikunci agar tetap bermakna.
- `pinLast` → opsi "Semua jawaban ..." selalu di posisi terakhir.
- Isi kolom `explanation` untuk menampilkan pembahasan di halaman review.
