/* Bank soal — diekstrak dari Kompetensi_18_20_25_26_27 (teks: .txt; kunci: sorotan hijau pada dokumen Word).
   shuffleOptions:false  → opsi merujuk huruf lain ("Jawaban a, b dan c ..."), urutan opsi dikunci.
   pinLast               → opsi "Semua jawaban ..." selalu tetap di posisi terakhir. */
const UNIT_TITLES = {
  "Unit 18": "Melakukan Penghitungan Kerugian Suatu Kasus/Perkara",
  "Unit 20": "Menyusun Kertas Kerja Audit dalam Rangka Penghitungan Kerugian Keuangan",
  "Unit 25": "Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang",
  "Unit 26": "Menyusun dan Mereviu Kertas Kerja Penelusuran Aset",
  "Unit 27": "Menyusun Laporan Penelusuran Aset"
};

const QUESTIONS = [
 {
  "id": "U18-001",
  "unit": "Unit 18",
  "question": "Jika dalam sebuah organisasi mengalami kerugian akibat kecurangan dari pimpinan dan bawahannya sebesar Rp15juta, yaitu pimpinan mendapat bagian sebesar Rp10juta dan anak buahnya Rp5juta, maka yang bertanggungjawab adalah:",
  "options": [
   {
    "id": "A",
    "text": "Pimpinan organisasi sebesar Rp15juta"
   },
   {
    "id": "B",
    "text": "Anak buah semuanya sebesar Rp15juta"
   },
   {
    "id": "C",
    "text": "Pimpinan sebesar Rp10juta dan anak buahnya Rp5juta"
   },
   {
    "id": "D",
    "text": "Pimpinan dan anak buahnya tidak usah bertanggungjawab"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U18-002",
  "unit": "Unit 18",
  "question": "Dalam pengadaan komputer yang dilakukan tanpa melalui proses lelang dengan harga kontrak Rp120 juta, sedangkan harga pasar yang wajar Rp90 juta pada saat itu, kejadian tersebut merupakan:",
  "options": [
   {
    "id": "A",
    "text": "Peristiwa yang wajar saja"
   },
   {
    "id": "B",
    "text": "Kondisi bisnis yang biasa terjadi"
   },
   {
    "id": "C",
    "text": "Kontrak yang dibuat tidak benar"
   },
   {
    "id": "D",
    "text": "Kemahalan harga yang merugikan keuangan"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U18-003",
  "unit": "Unit 18",
  "question": "Untuk memperoleh keyakinan bahwa semua bukti-bukti yang diperoleh dari audit dalam rangka penghitungan kerugian keuangan negara telah cukup memadai dari segi akuntansi dan auditing serta keterkaitannya dengan aspek hukum, maka hasil audit tersebut harus dibahas/ekspose dengan Instansi Penyidik sehingga :",
  "options": [
   {
    "id": "A",
    "text": "Dalam hal hasil ekspose menyimpulkan bahwa hasil audit dalam rangka penghitungan kerugian keuangan negara telah memadai dan bukti- bukti telah memenuhi aspek akuntansi dan aspek hukum, maka LHPKKN dapat diterbitkan"
   },
   {
    "id": "B",
    "text": "Dalam hal hasil ekspose menyimpulkan bahwa hasil audit dalam rangka penghitungan kerugian keuangan negara masih memerlukan tambahan bukti-bukti, maka Tim Audit segera membuat daftar bukti yang diperlukan dan harus dipenuhi oleh Penyidik. Bila diperlukan, Tim Audit dapat mendampingi Penyidik dalam rangka memperoleh bukti-bukti yang diperlukan tersebut"
   },
   {
    "id": "C",
    "text": "Hasil ekspose harus dituangkan dalam Risalah Hasil Ekspose dan ditandatangani oleh pejabat yang berwenang dari instansi auditor dan InstansiPenyidik"
   },
   {
    "id": "D",
    "text": "Semua jawaban benar"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": [
   "D"
  ]
 },
 {
  "id": "U18-004",
  "unit": "Unit 18",
  "question": "Buku pedoman/petunjuk melaksanakan audit kasus/investigasi dan metoda penghitungan kerugian berisi:",
  "options": [
   {
    "id": "A",
    "text": "Metode/petunjuk secara khusus"
   },
   {
    "id": "B",
    "text": "Segala macam peraturan investigasi"
   },
   {
    "id": "C",
    "text": "Segala macam metode/petunjuk"
   },
   {
    "id": "D",
    "text": "Metode/petunjuk secara umum"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U18-005",
  "unit": "Unit 18",
  "question": "Sebagai pimpinan unit kerja audit, anda dilarang menerbitkan laporan hasil audit penghitungan kerugian keuangan, apabila :",
  "options": [
   {
    "id": "A",
    "text": "Bukti-bukti yang diperoleh belum cukup"
   },
   {
    "id": "B",
    "text": "Tidak diperoleh bukti yang cukup untuk memastikan adanya kerugian keuangan dan pihak yang bertanggung jawab"
   },
   {
    "id": "C",
    "text": "Tidak diperoleh bukti-bukti yang cukup kompeten dan relavan yang dapat memberikan keyakinan yang memadai sebagai dasar pertimbangan dan simpulan hasil audit"
   },
   {
    "id": "D",
    "text": "Jawaban yang benar adalah C"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U18-006",
  "unit": "Unit 18",
  "question": "Metode penghitungan kerugian negara net loss, yaitu :",
  "options": [
   {
    "id": "A",
    "text": "Menghitung selisih harga barang yang seharusnya diterima dengan barang yang dijumpai pada saat pemeriksaan fisik"
   },
   {
    "id": "B",
    "text": "Barang yang benar-benar diterima telah sesuai spesifikasi sesuai dengan kontrak"
   },
   {
    "id": "C",
    "text": "Barang yang diterima telah/dapat dimanfaatkan sesuai tujuan"
   },
   {
    "id": "D",
    "text": "Jawaban A, B dan C benar"
   }
  ],
  "correctAnswer": "A",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U18-007",
  "unit": "Unit 18",
  "question": "Bukti/data yang akan digunakan untuk menghitung kerugian harus dapat diklasifikasikan sebagai bukti:",
  "options": [
   {
    "id": "A",
    "text": "Lengkap"
   },
   {
    "id": "B",
    "text": "Lengkap dan cukup"
   },
   {
    "id": "C",
    "text": "Cukup dan baik"
   },
   {
    "id": "D",
    "text": "Kompeten dan relevan"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U18-008",
  "unit": "Unit 18",
  "question": "Pengendalian penugasan permintaan audit dalam rangka penghitungan kerugian keuangan negara dilakukan melalui :",
  "options": [
   {
    "id": "A",
    "text": "Reviu berjenjang, review meeting dan pembahasan/ekspose internal guna menjamin mutu, mempercepat proses dan mencari jalan keluar atas permasalahanpermasalahan yang timbul selama penugasan"
   },
   {
    "id": "B",
    "text": "Bukti-bukti yang cukup, kompeten, dan relevan dengan pengungkapan penyimpangan yang terjadi"
   },
   {
    "id": "C",
    "text": "Metode penghitungan kerugian keuangan negara yang dikembangkan oleh Auditor BPKP dalam lingkup profesi akunting dan auditing tersebut harus dapat diterima secara umum"
   },
   {
    "id": "D",
    "text": "Hasil klarifikasi atau konfirmasi dituangkan dalam Berita Acara Klarifikasi (BAK)"
   }
  ],
  "correctAnswer": "A",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U18-009",
  "unit": "Unit 18",
  "question": "Harga pengadaan komputer dalam kontrak Rp 120 juta berdasarkan hasil proses penetapan rekanan melalui pelelangan. Harga pasar yang wajar pada saat yang sama sebesar Rp 90 juta. Pada kejadian tersebut:",
  "options": [
   {
    "id": "A",
    "text": "Merupakan kemahalan harga yang menimbulkan kerugian keuangan"
   },
   {
    "id": "B",
    "text": "Perlu dilakukan negosiasi ulang terhadap harga kontrak"
   },
   {
    "id": "C",
    "text": "Bukan merupakan kemahalan harga yang menimbulkan kerugian keuangan"
   },
   {
    "id": "D",
    "text": "Merupakan kemahalan harga yang menimbulkan kerugian keuangan apabila melampaui HPS"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U18-010",
  "unit": "Unit 18",
  "question": "Dalam menghitung kerugian keuangan dikenal salah satu metode penghitungan kerugian total dengan penyesuaian, yaitu:",
  "options": [
   {
    "id": "A",
    "text": "Metode kerugian total dengan penyesuaian keatas atau kebawah tergantung pada keadaan yang menimbulkan kerugian."
   },
   {
    "id": "B",
    "text": "Metode perhitungan itu sebenarnya tidak ada."
   },
   {
    "id": "C",
    "text": "Metode kerugian total dengan penyesuaian keatas karena pemusnahan barang yang menyebabkan kerugian menimbulkan biaya besar"
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c tidak benar."
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U18-011",
  "unit": "Unit 18",
  "question": "Yang tidak termasuk dalam unjuk kerja pada elemen melaksanakan penghitungan kerugian keuangan adalah :",
  "options": [
   {
    "id": "A",
    "text": "Perbandingan/selisih fakta dengan yang seharusnya tersebut dihitung sebagai kerugian keuangan"
   },
   {
    "id": "B",
    "text": "Substansi kerugian dipastikan dan diyakini kebenarannya"
   },
   {
    "id": "C",
    "text": "Seluruh fakta melawan hukum/menyalah-gunakan wewenang diuraikan 5 W dan 1 H-nya"
   },
   {
    "id": "D",
    "text": "Proses kejadian diurutkan sesuai kronologis kejadian"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U18-012",
  "unit": "Unit 18",
  "question": "Nilai kerugian keuangan negara yang dinyatakan pada Laporan Hasil Audit Dalam Rangka Penghitungan Kerugian Keuangan Negara (LHPKKN) merupakan pendapat Auditor yang didasarkan pada:",
  "options": [
   {
    "id": "A",
    "text": "Metode penghitungan kerugian keuangan negara yang dikembangkan oleh Auditor dalam lingkup profesi akunting dan auditing tersebut harus dapat diterima secara umum"
   },
   {
    "id": "B",
    "text": "Hasil klarifikasi atau konfirmasi dituangkan dalam Berita Acara Klarifikasi (BAK)"
   },
   {
    "id": "C",
    "text": "Bukti-bukti yang cukup, kompeten, dan relevan dengan pengungkapan penyimpangan yang terjadi"
   },
   {
    "id": "D",
    "text": "Hasil review meeting atau pembahasan/ekspose internal didokumentasikan dalam Risalah Review Meeting atau Risalah Hasil Ekspose"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U18-013",
  "unit": "Unit 18",
  "question": "Dalam menghitung kerugian keuangan dikenal adanya metode penghitungan total dengan penyesuaian, yaitu :",
  "options": [
   {
    "id": "A",
    "text": "Metode penyesuaian keatas"
   },
   {
    "id": "B",
    "text": "Metode penyesuaian keatas dan kebawah tergantung keadaan"
   },
   {
    "id": "C",
    "text": "Disesuaikan dengan biaya untuk pemusnahan barang yang menyebabkan timbulnya kerugian"
   },
   {
    "id": "D",
    "text": "Jawaban A, B dan C tidak benar"
   }
  ],
  "correctAnswer": "A",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U18-014",
  "unit": "Unit 18",
  "question": "Pengklasifikasian dan pengidentifikasian bukti-bukti/data yang akan digunakan dalam penghitungan kerugian keuangan merupakan unjuk kerja pada elemen :",
  "options": [
   {
    "id": "A",
    "text": "Melaksanakan penghitungan kerugian keuangan"
   },
   {
    "id": "B",
    "text": "Merencanakan dan mempersiapkan penghitungan"
   },
   {
    "id": "C",
    "text": "Mengevaluasi hasil penghitungan kerugian keuangan"
   },
   {
    "id": "D",
    "text": "a, b dan c salah"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U18-015",
  "unit": "Unit 18",
  "question": "Definisi kerugian keuangan negara menurut UU No.1 Tahun 2004 tentang Perbendaharaan Negara, mencakup unsur-unsur sebagai berikut :",
  "options": [
   {
    "id": "A",
    "text": "Berkurangnya asset negara baik berupa uang, barang atau surat berharga"
   },
   {
    "id": "B",
    "text": "Berkurangnya asset negara tersebut dapat dihitung dan pasti jumlahnya \\"
   },
   {
    "id": "C",
    "text": "Adanya unsur melawan hukum"
   },
   {
    "id": "D",
    "text": "Jawaban A, B dan C benar"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U18-016",
  "unit": "Unit 18",
  "question": "Sebelum dilakukan audit investigatif biasanya auditor akan melakukan telaah awal dengan menggunakan metode 5W dan 1H, hal ini dilakukan untuk menentukan kejelasan kasus tersebut, tapi dalam keadaan tertentu minimal harus memenuhi 3W yaitu:",
  "options": [
   {
    "id": "A",
    "text": "What, Who, When"
   },
   {
    "id": "B",
    "text": "Who, When, Why"
   },
   {
    "id": "C",
    "text": "What, When, Where"
   },
   {
    "id": "D",
    "text": "What, Why, When"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U20-001",
  "unit": "Unit 20",
  "question": "Reviu berjenjang terhadap kertas kerja audit merupakan langkah penting dalam pelaksanaan audit antara lain menyangkut :",
  "options": [
   {
    "id": "A",
    "text": "Kecermatan profesi"
   },
   {
    "id": "B",
    "text": "Kendali mutu"
   },
   {
    "id": "C",
    "text": "Perencanaan dan supervisi"
   },
   {
    "id": "D",
    "text": "Semua jawaban benar"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": [
   "D"
  ]
 },
 {
  "id": "U20-002",
  "unit": "Unit 20",
  "question": "Kertas kerja penugasan bidang investigasi harus memuat ikhtisar yang mendukung substansi materi dan angka- angka yang ada dalam laporan penugasan bidang investigasi. Kertas kerja penugasan bidang investigasi dikelompokkan dalam:",
  "options": [
   {
    "id": "A",
    "text": "top schedule"
   },
   {
    "id": "B",
    "text": "lead schedule"
   },
   {
    "id": "C",
    "text": "supporting schedule"
   },
   {
    "id": "D",
    "text": "semua jawaban benar"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": [
   "D"
  ]
 },
 {
  "id": "U20-003",
  "unit": "Unit 20",
  "question": "Pemberian nomor pada setiap kertas kerja sesuai pedoman yang berlaku merupakan unjuk kerja pada elemen:",
  "options": [
   {
    "id": "A",
    "text": "Menyusun kertas kerja"
   },
   {
    "id": "B",
    "text": "Mereviu kertas kerja"
   },
   {
    "id": "C",
    "text": "Merencanakan dan Mempersiapkan"
   },
   {
    "id": "D",
    "text": "a, b dan c salah"
   }
  ],
  "correctAnswer": "A",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U20-004",
  "unit": "Unit 20",
  "question": "Kertas kerja penugasan audit forensik adalah milik:",
  "options": [
   {
    "id": "A",
    "text": "Penyidik"
   },
   {
    "id": "B",
    "text": "Instansi auditor"
   },
   {
    "id": "C",
    "text": "Hakim"
   },
   {
    "id": "D",
    "text": "Semua jawaban benar"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": [
   "D"
  ]
 },
 {
  "id": "U20-005",
  "unit": "Unit 20",
  "question": "Teknik mengadministrasikan kertas kerja audit dengan baik adalah :",
  "options": [
   {
    "id": "A",
    "text": "Memberikan penomoran sesuai pedoman yang berlaku"
   },
   {
    "id": "B",
    "text": "Pembuat kertas kerja dan pimpinan menandatangani kertas kerja sesuai pedoman yang berlaku"
   },
   {
    "id": "C",
    "text": "A dan B Benar"
   },
   {
    "id": "D",
    "text": "A dan B salah"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U20-006",
  "unit": "Unit 20",
  "question": "Siapa yang bertanggung jawab melakukan Reviu akhir kertas kerja?",
  "options": [
   {
    "id": "A",
    "text": "Ketua Tim"
   },
   {
    "id": "B",
    "text": "Ketua Sub Tim"
   },
   {
    "id": "C",
    "text": "Penanggung jawab audit"
   },
   {
    "id": "D",
    "text": "Pengendali Teknis"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U20-007",
  "unit": "Unit 20",
  "question": "Dalam hal pihak-pihak yang mempunyai kepentingan dengan pelaksanaan penugasan audit forensik memerlukan kertas kerja penugasan audit forensik, maka:",
  "options": [
   {
    "id": "A",
    "text": "Pimpinan Unit Kerja harus menetapkan prosedur yang layak untuk menjaga keamanan kertas kerja dan menyimpan dalam periode waktu yang cukup sesuai dengan kebutuhan penugasan dan memenuhi ketentuan kearsipan serta dapat memenuhi persyaratan pada saat dilakukan reviu sejawat"
   },
   {
    "id": "B",
    "text": "Kertas kerja harus dilakukan reviu secara berjenjang untuk memastikan bahwa kertas kerja telah disusun dan memuat semua materi yang berkaitan dengan pelaksanaan program audit"
   },
   {
    "id": "C",
    "text": "Kertas kerja tersebut dapat diberikan setelah mendapatkan ijin tertulis dari pimpinan isntansi auditor"
   },
   {
    "id": "D",
    "text": "Auditor harus mendokumentasikan setiap hasil pengamatan, pertimbangan atau kesimpulan akhir dalam kertas kerja, termasuk pertimbangan profesional atas hal tersebut"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U20-008",
  "unit": "Unit 20",
  "question": "Pengklasifikasian dan penyusunan kertas kerja sesuai permasalahan yang ada merupakan unjuk kerja pada elemen :",
  "options": [
   {
    "id": "A",
    "text": "Mereviu kertas kerja"
   },
   {
    "id": "B",
    "text": "Menyusun kertas kerja"
   },
   {
    "id": "C",
    "text": "Merencanakan dan Mempersiapkan"
   },
   {
    "id": "D",
    "text": "a, b dan c salah"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U20-009",
  "unit": "Unit 20",
  "question": "Teknik meneliti sistematika kertas kerja audit adalah :",
  "options": [
   {
    "id": "A",
    "text": "Mengevaluasi sistematika penomoran dibandingkan dengan pedoman yang berlaku"
   },
   {
    "id": "B",
    "text": "Dengan melihat setiap lembar kertas kerja apakah sudah diberi nomor sesuai pedoman yang ada"
   },
   {
    "id": "C",
    "text": "A dan B salah"
   },
   {
    "id": "D",
    "text": "A dan B Benar"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U20-010",
  "unit": "Unit 20",
  "question": "Dalam melaksanakan reviu atas kertas kerja audit, diperlukan media / sarana antara lain, kecuali :",
  "options": [
   {
    "id": "A",
    "text": "Program kerja audit"
   },
   {
    "id": "B",
    "text": "Audit Tick Marks"
   },
   {
    "id": "C",
    "text": "Format kertas kerja audit & lembar review"
   },
   {
    "id": "D",
    "text": "Komunikasi yang positif dan kondusif"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U20-011",
  "unit": "Unit 20",
  "question": "Menyusun dengan ordner yang bagus. Siapa yang bertanggung jawab melakukan Reviu akhir kertas kerja?",
  "options": [
   {
    "id": "A",
    "text": "Ketua Tim"
   },
   {
    "id": "B",
    "text": "Ketua Sub Tim"
   },
   {
    "id": "C",
    "text": "Penanggung jawab audit"
   },
   {
    "id": "D",
    "text": "Pengendali Teknis"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U20-012",
  "unit": "Unit 20",
  "question": "Teknik mempelajari penyusunan kertas kerja audit penghitungan kerugian keuangan adalah:",
  "options": [
   {
    "id": "A",
    "text": "Melihat kertas kerja sebelumnya"
   },
   {
    "id": "B",
    "text": "Bertanya kepada auditor sebelumnya"
   },
   {
    "id": "C",
    "text": "Mengacu kepada Pedoman Penyusunan Kertas Kerja"
   },
   {
    "id": "D",
    "text": "Menyusun dengan ordner yang bagus"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U20-013",
  "unit": "Unit 20",
  "question": "Persiapan peralatan dan bahan pembuatan kertas kerja merupakan unjuk kerja pada elemen :",
  "options": [
   {
    "id": "A",
    "text": "Mereviu kertas kerja"
   },
   {
    "id": "B",
    "text": "Menyusun kertas kerja"
   },
   {
    "id": "C",
    "text": "Merencanakan dan Mempersiapkan"
   },
   {
    "id": "D",
    "text": "a, b dan c salah"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U20-014",
  "unit": "Unit 20",
  "question": "Reviu atas materi kertas kerja auidit adalah sebagai berikut :",
  "options": [
   {
    "id": "A",
    "text": "Kelengkapan bukti audit dalam kertas kerja audit"
   },
   {
    "id": "B",
    "text": "Atas temuan audit"
   },
   {
    "id": "C",
    "text": "Substansi kertas kerja audit"
   },
   {
    "id": "D",
    "text": "Semua jawaban benar"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": [
   "D"
  ]
 },
 {
  "id": "U20-015",
  "unit": "Unit 20",
  "question": "Bahan/peralatan yang harus disiapkan dalam penyusunan kertas kerja adalah :",
  "options": [
   {
    "id": "A",
    "text": "Kertas, komputer, printer, Ordner, dan tempat penyimpan"
   },
   {
    "id": "B",
    "text": "Kertas, komputer, printer, alat tulis, dan Ordner"
   },
   {
    "id": "C",
    "text": "Kertas, komputer, printer, alat tulis, Ordner, dan tempat penyimpan"
   },
   {
    "id": "D",
    "text": "Kertas, komputer, alat tulis, Ordner, dan tempat penyimpan"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U20-016",
  "unit": "Unit 20",
  "question": "Didalam pemberian keterangan ahli sehubungan dengan penugasan penghitungan kerugian keuangan, maka curriculum vitae pemberi keterangan ahli dan Laporan Hasil Pemberian Keterangan Ahli (LHPKA):",
  "options": [
   {
    "id": "A",
    "text": "Dimasukkan sebagai bagian dari kertas kerja penugasan audit dalam rangka penghitungan kerugian keuangan."
   },
   {
    "id": "B",
    "text": "Disimpan dalam berkas tersendiri tentang pemberian keterangan ahli."
   },
   {
    "id": "C",
    "text": "Disimpan sebagai file khusus pemberi keterangan ahli yangbersangkutan."
   },
   {
    "id": "D",
    "text": "Diserahkan sebagai bagian laporan kepada pimpinan instansi auditor."
   }
  ],
  "correctAnswer": "A",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U25-001",
  "unit": "Unit 25",
  "question": "Terhadap harta benda Terpidana yang diduga atau patut diduga berasal dari Tindak Pidana Korupsi yang disembunyikan atau tersembunyi dan baru diketahui setelah adanya putusan pengadilan yang memperoleh kekuatan hukum tetap, maka:",
  "options": [
   {
    "id": "A",
    "text": "Atas harta benda yang disembunyikan atau tersembunyi tersebut, secara mutlak tidak boleh diganggu- gugat, karena sudah mempunyai kekuatan hukum yang tetap dan mengikat berdasarkan putusan pengadilan."
   },
   {
    "id": "B",
    "text": "Atas harta benda yang disembunyikan atau tersembunyi tersebut, dengan sendirinya langsung dirampas oleh negara melalui Penyidik atau Jaksa Penuntut Umum yang bersangkutan."
   },
   {
    "id": "C",
    "text": "Atas harta benda yang disembunyikan atau tersembunyi tersebut, harus dilakukan Penyidikan dengan pemisahan berkas perkara dari perkara sebelumnya (splitsing)."
   },
   {
    "id": "D",
    "text": "Atas harta benda yang disembunyikan atau tersembunyi tersebut, dilakukan gugatan perdata terhadap terpidana atau ahli warisnya dan negara dapat menunjuk kuasanya untuk mewakili negara."
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U25-002",
  "unit": "Unit 25",
  "question": "Sumber informasi penyembunyian aset yang dapat digunakan oleh penegak hukum antara lain:",
  "options": [
   {
    "id": "A",
    "text": "Pusat pelaporan dan Analisa Transaksi Keuangan (PPATK)."
   },
   {
    "id": "B",
    "text": "Penyedia Jasa Keuangan"
   },
   {
    "id": "C",
    "text": "PPAT / Notaris"
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c benar"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U25-003",
  "unit": "Unit 25",
  "question": "Pada dasarnya perjanjian internasional antar negara yang berkomitmen untuk menangani masalah illegal assets dan pencucian uang oleh kejahatan kriminal terorganisasi mencakup:",
  "options": [
   {
    "id": "A",
    "text": "Prinsip pengusutan dan penyitaan aset"
   },
   {
    "id": "B",
    "text": "Prinsip pengusutan, penyitaan aset dan pembekuan aset"
   },
   {
    "id": "C",
    "text": "Prinsip umum, prinsip pengusutan, prinsip pembekuan dan prinsip penyitaan."
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c benar."
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U25-004",
  "unit": "Unit 25",
  "question": "Inventarisasi dan verifikasi aset yang telah disita dilaksanakan dengan cara:",
  "options": [
   {
    "id": "A",
    "text": "Aset yang telah diinventarisir, dihitung menurut jenis dan jumlahnya"
   },
   {
    "id": "B",
    "text": "Aset yang telah diinventarisir, dibuatkan label untuk memudahkan pengecekan"
   },
   {
    "id": "C",
    "text": "Proses inventarisasi dan verifikasi dilakukan sesuai SOP yang berlaku."
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c benar"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U25-005",
  "unit": "Unit 25",
  "question": "Pada dasarnya kerjasama internasional untuk memerangi dan menekan atau menghambat bertumbuhnya praktek-praktek korupsi adalah :",
  "options": [
   {
    "id": "A",
    "text": "Extradisi"
   },
   {
    "id": "B",
    "text": "Mutual Legal Assistance"
   },
   {
    "id": "C",
    "text": "a dan b salah"
   },
   {
    "id": "D",
    "text": "a dan b benar"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U25-006",
  "unit": "Unit 25",
  "question": "Pelaku penyebab kerugian keuangan negara dapat pidana maupun perdata melalui tuntutan ganti rugi, hal tersebut dengan tegaskan dinyatakan dalam:",
  "options": [
   {
    "id": "A",
    "text": "Pasal 4 Undang-Undang tentang Pemberantasan Tindak Pidana Korupsi yang menyebutkan bahwa Putusan pidana tidak membebaskan dari tuntutan ganti rugi."
   },
   {
    "id": "B",
    "text": "Pasal 64 Ayat (2) Undang-Undang tentang Perbendaharaan Negara, antara lain menyebutkan bahwa Pengembalian kerugian keuangan negara tidak menghapus pidananya."
   },
   {
    "id": "C",
    "text": "Jawaban a dan b salah."
   },
   {
    "id": "D",
    "text": "Jawaban a dan b benar."
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U25-007",
  "unit": "Unit 25",
  "question": "Peralatan dan bahan untuk membantu inventarisasi dan verifikasi antara lain adalah:",
  "options": [
   {
    "id": "A",
    "text": "Komputer dan printer"
   },
   {
    "id": "B",
    "text": "Lemari besi untuk pengamanan dokumen rahasia"
   },
   {
    "id": "C",
    "text": "Lemari arsip"
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c benar"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U25-008",
  "unit": "Unit 25",
  "question": "Kerugian Keuangan Negara merupakan salah satu unsur terpenting dari:",
  "options": [
   {
    "id": "A",
    "text": "Pasal 2 dan Pasal 3 UU No. 20 Tahun 2001 Jo. UU No. 8 Tahun 2010."
   },
   {
    "id": "B",
    "text": "Pasal 2 dan Pasal 3 UU No. 31 Tahun 1999 Jo. UU No. 30 Tahun 2002."
   },
   {
    "id": "C",
    "text": "Pasal 2 dan Pasal 3 UU No. 30 Tahun 2002 Jo. UU No. 8 Tahun 2010."
   },
   {
    "id": "D",
    "text": "Pasal 2 dan pasal 3 UU No. 31 Tahun 1999 Jo. UU No. 20 Tahun 2001."
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U25-009",
  "unit": "Unit 25",
  "question": "Penelusuran aset dilakukan oleh:",
  "options": [
   {
    "id": "A",
    "text": "Penyelidik/Penyidik dibantu Auditor Forensik"
   },
   {
    "id": "B",
    "text": "Auditor Forensik dengan cara mengumpulkan dan mengevaluasi bukti-bukti transaksi keuangan dan non keuangan yang berkaitan dengan asset hasil perbuatan pidana."
   },
   {
    "id": "C",
    "text": "POLRI dan Jaksa Penuntut Umum (JPU) dengan dibantu oleh Auditor Forensik."
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c benar."
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U25-010",
  "unit": "Unit 25",
  "question": "Melakukan Inventarisasi dan Verifikasi Aset yang Telah Disita Sesuai Permintaan Pihak Yang Berwenang dengan Pihak Terkait termasuk dalam elemen:",
  "options": [
   {
    "id": "A",
    "text": "Merencanakan inventarisasi dan verifikasi aset yang telah disita sesuai permintaan pihak yang berwenang"
   },
   {
    "id": "B",
    "text": "Melaporkan kegiatan inventarisasi dan verifikasi aset sesuai permintaan pihak yang berwenang."
   },
   {
    "id": "C",
    "text": "Mengevaluasi pelaksanaan inventarisasi dan verifikasi aset yang telah disita sesuai permintaan pihak yang berwenang"
   },
   {
    "id": "D",
    "text": "Melaksanakan inventarisasi dan verifikasi aset yang telah disita sesuai permintaan pihak yang berwenang"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U25-011",
  "unit": "Unit 25",
  "question": "Informasi penyembunyian aset dapat diperoleh dari persengketaan di pengadilan, dengan ketentuan :",
  "options": [
   {
    "id": "A",
    "text": "Kemungkinan besar harta yang dipersengketakan diduga berasal dari tindak pidana."
   },
   {
    "id": "B",
    "text": "Sengketa aset antara yayasan dengan anggota pengurus"
   },
   {
    "id": "C",
    "text": "Sengketa pengasuhan anak dalam perceraian."
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c benar"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U25-012",
  "unit": "Unit 25",
  "question": "Kecukupan informasi mengenai pelaksanaan inventarisasi dan verifikasi aset dikomunikasikan kepada penanggung jawab termasuk dalam elemen:",
  "options": [
   {
    "id": "A",
    "text": "Melaksanakan inventarisasi dan verifikasi aset yang telah disita sesuai permintaan pihak yang berwenang"
   },
   {
    "id": "B",
    "text": "Melaporkan kegiatan inventarisasi dan verifikasi aset sesuai permintaan pihak yang berwenang"
   },
   {
    "id": "C",
    "text": "Mengevaluasi pelaksanaan inventarisasi dan verifikasi aset yang telah disita sesuai permintaan pihak yang berwenang"
   },
   {
    "id": "D",
    "text": "Merencanakan inventarisasi dan verifikasi aset yang telah disita sesuai permintaan pihak yang berwenang"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U25-013",
  "unit": "Unit 25",
  "question": "Proses inventarisasi dan verifikasi aset yang telah disita dilakukan pada saat :",
  "options": [
   {
    "id": "A",
    "text": "Merencanakan inventarisasi dan verifikasi aset yang telah disita sesuai permintaan pihak yang berwenang"
   },
   {
    "id": "B",
    "text": "Melaksanakan inventarisasi dan verifikasi aset yang telah disita sesuai permintaan pihak yang berwenang"
   },
   {
    "id": "C",
    "text": "Melaporkan kegiatan inventarisasi dan verifikasi aset sesuai permintaan pihak yang berwenang"
   },
   {
    "id": "D",
    "text": "Mengevaluasi pelaksanaan inventarisasi dan verifikasi aset yang telah disita sesuai permintaan pihak yang berwenang"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U25-014",
  "unit": "Unit 25",
  "question": "Berdasarkan prosedur yang berlaku isi laporan yang seharusnya dimuat dalam laporan pelaksanaan inventarisasi dan verifikasi aset adalah :",
  "options": [
   {
    "id": "A",
    "text": "Nama aset, Jumlah aset, Nilai Aset dan kondisi aset."
   },
   {
    "id": "B",
    "text": "Bukti kepemilikan, spesifikasi aset, lokasi aset, pengklasifikasian aset dan jenis aset apakah termasuk cepat rusak atau berbahaya."
   },
   {
    "id": "C",
    "text": "Jawaban a dan b benar semua"
   },
   {
    "id": "D",
    "text": "Jawaban a dan b salah semua"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U25-015",
  "unit": "Unit 25",
  "question": "Menurut Undang-Undang tentang Keuangan Negara, bahwa yang dimaksud dengan Keuangan Negara adalah:",
  "options": [
   {
    "id": "A",
    "text": "Semua wewenang dan tanggungjawab negara yang dapat dinilai dengan uang, serta segala sesuatu baik berupa uang maupun berupa barang yang dapat dijadikan milik negara berhubung dengan pelaksanaan wewenang dan tanggungjawab tersebut."
   },
   {
    "id": "B",
    "text": "Semua wewenang dan tanggungjawab negara yang dapat dinilai dengan uang maupun barang yang dapat dijadikan milik negara berhubung dengan pelaksanaan wewenang dan tanggungjawab tersebut."
   },
   {
    "id": "C",
    "text": "Semua hak dan kewajiban negara yang dapat dinilai dengan uang, serta segala sesuatu baik berupa uang maupun berupa barang yang dapat dijadikan milik negara berhubung dengan pelaksanaan hak dan kewajiban tersebut."
   },
   {
    "id": "D",
    "text": "Semua hak dan kewajiban negara yang dapat dinilai dengan uang maupun barang yang dapat dijadikan milik negara berhubung dengan pelaksanaan hak dan kewajiban tersebut."
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U25-016",
  "unit": "Unit 25",
  "question": "Di bawah ini yang tidak termasuk dalam unjuk kerja pada elemen merencanakan inventarisasi dan verifikasi aset yang telah disita sesuai permintaan pihak yang berwenang adalah :",
  "options": [
   {
    "id": "A",
    "text": "Peralatan dan bahan untuk membantu melakukan inventarisasi dan verifikasi telah dipersiapkan"
   },
   {
    "id": "B",
    "text": "Aset yang telah disita diinventarisir"
   },
   {
    "id": "C",
    "text": "SOP inventarisasi dan verifikasi aset yang telah disita telah dipersiapkan"
   },
   {
    "id": "D",
    "text": "Aset yang telah diinventarisir dilakukan verifikasi"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U26-001",
  "unit": "Unit 26",
  "question": "Mempelajari pedoman pembuatan kertas kerja penelusuran aset dilakukan pada saat:",
  "options": [
   {
    "id": "A",
    "text": "Menyusun kertas kerja"
   },
   {
    "id": "B",
    "text": "Mereviu kertas kerja"
   },
   {
    "id": "C",
    "text": "Jawaban a dan b salah"
   },
   {
    "id": "D",
    "text": "Jawaban a dan b benar"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U26-002",
  "unit": "Unit 26",
  "question": "Hasil penelusuran aset oleh auditor dengan teknik Net Worth Method ataupun Expenditure Method harus dituangkan dalam kertas kerja, karena kertas kerja bermanfaat untuk :",
  "options": [
   {
    "id": "A",
    "text": "Pendukung pribadi auditor forensic"
   },
   {
    "id": "B",
    "text": "Pendukung laporan penelusuran aset"
   },
   {
    "id": "C",
    "text": "Pedoman auditor forensic untuk menyusun langkah audit"
   },
   {
    "id": "D",
    "text": "Pedoman bertindak cepat"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U26-003",
  "unit": "Unit 26",
  "question": "Meneliti kelengkapan kertas kerja sesuai jenjang tim hingga ke penanggung jawab, merupakan bagian dari pekerjaan:",
  "options": [
   {
    "id": "A",
    "text": "Merencanakan dan mempersiapkan kertas kerja."
   },
   {
    "id": "B",
    "text": "Mempersiapkan dan menyusun kertas kerja."
   },
   {
    "id": "C",
    "text": "Penyusunan sistematika kertas kerja."
   },
   {
    "id": "D",
    "text": "Mereviu kertas kerja."
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U26-004",
  "unit": "Unit 26",
  "question": "Memperbaiki sistimatika penyusunan kertas kerja dilakukan pada saat:",
  "options": [
   {
    "id": "A",
    "text": "Merencanakan danmempersiapkan kertas kerja"
   },
   {
    "id": "B",
    "text": "Menyusun kertas kerja"
   },
   {
    "id": "C",
    "text": "Mereviu kertas kerja"
   },
   {
    "id": "D",
    "text": "Jawaban a,. b dan c benar."
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U26-005",
  "unit": "Unit 26",
  "question": "Kertas Kerja Penelusuran Aset merupakan dokumentasi:",
  "options": [
   {
    "id": "A",
    "text": "Berfungsi membantu dalam merencanakan, melaksanakan dan mereviu proses penelusuran aset."
   },
   {
    "id": "B",
    "text": "Disusun dalam suatu proses, terdiri dari prosedur, pengujian yang dilakukan, sumber informasi/bukti yang diperoleh dan kesimpulan."
   },
   {
    "id": "C",
    "text": "Berisi cacatan yang menghubungkan antara pemberi keterangan/obyek pemeriksaan dengan reviu/laporan penelusuran aset."
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c benar."
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U26-006",
  "unit": "Unit 26",
  "question": "Kerangka hukum yang umum digunakan dalam memenuhi kebutuhan akan ekstradisi dan MLA yang efektif dalam menangani kasus-kasus korupsi adalah:",
  "options": [
   {
    "id": "A",
    "text": "Perjanjian atau traktat bilateral"
   },
   {
    "id": "B",
    "text": "Traktat multilateral"
   },
   {
    "id": "C",
    "text": "Ketentuan perudang-undangan"
   },
   {
    "id": "D",
    "text": "a, b dan c benar"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U26-007",
  "unit": "Unit 26",
  "question": "Kebutuhan materi pembuatan kertas kerja diidentifkasi dilakukan pada saat :",
  "options": [
   {
    "id": "A",
    "text": "Merencanakan dan Mempersiapkan"
   },
   {
    "id": "B",
    "text": "Mereviu kertas kerja"
   },
   {
    "id": "C",
    "text": "Menyusun kertas kerja"
   },
   {
    "id": "D",
    "text": "a, b dan c salah"
   }
  ],
  "correctAnswer": "A",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U26-008",
  "unit": "Unit 26",
  "question": "Untuk ketertiban dan memudahkan penggunaan kertas kerja penelusuran aset, serta memudahkan reviu, maka kertas kerja harus diberikan :",
  "options": [
   {
    "id": "A",
    "text": "Nomor halaman sesuai keinginan auditor forensik"
   },
   {
    "id": "B",
    "text": "Nomor urut sesuai dengan pedoman yang berlaku"
   },
   {
    "id": "C",
    "text": "Nomor urut sesuai dengan keinginan auditor forensik"
   },
   {
    "id": "D",
    "text": "Nomor urut sesuai petunjuk pimpinan"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U26-009",
  "unit": "Unit 26",
  "question": "Commonwealth of Independent States menyetujui konvensi antara lain :",
  "options": [
   {
    "id": "A",
    "text": "Convention on Legal Assitance"
   },
   {
    "id": "B",
    "text": "Convention on Legal Relationship in Civil, Family and Criminal Matters"
   },
   {
    "id": "C",
    "text": "a dan b benar"
   },
   {
    "id": "D",
    "text": "a dan b salah"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U26-010",
  "unit": "Unit 26",
  "question": "Sesuai dengan sifat informasinya, kertas kerja penelusuran aset dapat dikelompokkan menjadi:",
  "options": [
   {
    "id": "A",
    "text": "Kertas kerja utama dan pendukung."
   },
   {
    "id": "B",
    "text": "Kertas kerja perencanaan dan pelaksanaan"
   },
   {
    "id": "C",
    "text": "Kertas kerja permanen dan aktual"
   },
   {
    "id": "D",
    "text": "Jawaban a, b danj c benar"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U26-011",
  "unit": "Unit 26",
  "question": "Salah satu bahan untuk pembuatan kertas kerja penelusuran aset oleh auditor forensik dapat diperoleh dari:",
  "options": [
   {
    "id": "A",
    "text": "Petunjuk pejabat yang memberi penugasan"
   },
   {
    "id": "B",
    "text": "Berita sengketa asets di mass media."
   },
   {
    "id": "C",
    "text": "Persengketaan di pengadilan"
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c salah."
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U26-012",
  "unit": "Unit 26",
  "question": "Reviu secara berjenjang atas kertas kerja penelusuran aset dapat diperlukan antara lain untuk:",
  "options": [
   {
    "id": "A",
    "text": "Meneliti dan memperbaiki sistimatika pedoman penelusuran aset"
   },
   {
    "id": "B",
    "text": "Meneliti dan memperbaiki sistimatika penyusunan kertas kerja"
   },
   {
    "id": "C",
    "text": "Membantu auditor dalam menjelaskan hasil audit kepada auditan"
   },
   {
    "id": "D",
    "text": "Membantu auditan dalam memperbaiki kinerjanya"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U26-013",
  "unit": "Unit 26",
  "question": "Back up dengan penyimpan data elektronik dilakukan pada saat :",
  "options": [
   {
    "id": "A",
    "text": "Mereviu kertas kerja"
   },
   {
    "id": "B",
    "text": "Merencanakan dan Mempersiapkan"
   },
   {
    "id": "C",
    "text": "Menyusun kertas kerja"
   },
   {
    "id": "D",
    "text": "a, b dan c salah"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U26-014",
  "unit": "Unit 26",
  "question": "Mempelajari Pedoman Pembuatan Kertas Kerja Penghitungan Kerugian Keuangan, merupakan bagian dari Kegiatan:",
  "options": [
   {
    "id": "A",
    "text": "Menyusun kertas kerja."
   },
   {
    "id": "B",
    "text": "Mempersiapkan dan menyusun kertas kerja."
   },
   {
    "id": "C",
    "text": "Merencanakan dan mempersiapkan kertas kerja."
   },
   {
    "id": "D",
    "text": "Mereviu kertas kerja."
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U26-015",
  "unit": "Unit 26",
  "question": "Tugas pekerjaan menyusun dan mereviu kertas kerja penelusuran aset meliputi :",
  "options": [
   {
    "id": "A",
    "text": "Mempersiapkan, menyusun dan mereviu kertas kerja."
   },
   {
    "id": "B",
    "text": "Merencanakan, melaksanakan dan mereviu kertas kerja."
   },
   {
    "id": "C",
    "text": "Merencanakan, mempersiapkan, melaksanakan serta mereviu kertas kerja."
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c benar"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U26-016",
  "unit": "Unit 26",
  "question": "Mengklasifikasikan permasalahan yang ada dilakukan pada saat:",
  "options": [
   {
    "id": "A",
    "text": "Merencanakan dan mempersiapkan kertas kerja"
   },
   {
    "id": "B",
    "text": "Menyusun kertas kerja"
   },
   {
    "id": "C",
    "text": "Mereviu kertas kerja"
   },
   {
    "id": "D",
    "text": "Jawan a, b dan c betul."
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U27-001",
  "unit": "Unit 27",
  "question": "Konvensi yang memberikan landasan hukum untuk MLA pada saat dua negara tidak terikat traktat atau konvensi, maka konvensi tersebut akan berfungsi seperti traktat merupakan konvensi:",
  "options": [
   {
    "id": "A",
    "text": "United Nations Convention Againts Transnational Organized Crime (UNTOC)"
   },
   {
    "id": "B",
    "text": "United Nations Convention Againts Corruption (UNCAC)"
   },
   {
    "id": "C",
    "text": "ASEAN Mutual Legal Assistance in Criminal Matters Treaty (disingkat Asean MLAT)"
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c benar"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U27-002",
  "unit": "Unit 27",
  "question": "Mendiskusikan redaksi dan substansi laporan, termasuk dalam elemen:",
  "options": [
   {
    "id": "A",
    "text": "Menangani dokumen laporan"
   },
   {
    "id": "B",
    "text": "Melaksanakan penyusunan dan reviu laporan"
   },
   {
    "id": "C",
    "text": "Mempersiapkan penyusunan dan reviu laporan"
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c benar"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U27-003",
  "unit": "Unit 27",
  "question": "Simpulan-simpulan audit, data umum dan data pendukung dimasukkan dalam draft laporan merupakan unjuk kerja dalam elemen:",
  "options": [
   {
    "id": "A",
    "text": "Menangani dokumen laporan"
   },
   {
    "id": "B",
    "text": "Melaksanakan penyusunan dan reviu laporan"
   },
   {
    "id": "C",
    "text": "Mempersiapkan penyusunan dan reviu laporan"
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c benar"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U27-004",
  "unit": "Unit 27",
  "question": "Unjuk kerja dalam elemen menangani dokumen laporan mencakup:",
  "options": [
   {
    "id": "A",
    "text": "Tempat pencetakan dipersiapkan dan dibebaskan dari kebocoran informasi substansi laporan"
   },
   {
    "id": "B",
    "text": "Pembuatan/pencetakan laporan dilakukan sesuai standar yang berlaku"
   },
   {
    "id": "C",
    "text": "Laporan disimpan dan disampaikan kepada yang berhak sesuai dengan prosedur yang berlaku"
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c benar"
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U27-005",
  "unit": "Unit 27",
  "question": "MLA (Mutual Legal Assistance) merupakan payung hukum untuk membuat perjanjian bantuan hukum timbal- balik, umumnya terkait dengan masalah:",
  "options": [
   {
    "id": "A",
    "text": "Pidana."
   },
   {
    "id": "B",
    "text": "Korupsi."
   },
   {
    "id": "C",
    "text": "Penyuapan."
   },
   {
    "id": "D",
    "text": "Penelusuran Aset."
   }
  ],
  "correctAnswer": "A",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U27-006",
  "unit": "Unit 27",
  "question": "Apabila hasil penelusuran aset menunjukkan adanya kerugian keuangan karena suatu penyimpangan, maka laporan tersebut disampaikan kepada:",
  "options": [
   {
    "id": "A",
    "text": "Panitera Pengadilan yang mengadili perkara tersebut."
   },
   {
    "id": "B",
    "text": "Ketua Pengadilan Negeri setempat"
   },
   {
    "id": "C",
    "text": "Pimpinan instansi yang dirugikan"
   },
   {
    "id": "D",
    "text": "Instansi penyidik yang menangani perkara tersebut."
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U27-007",
  "unit": "Unit 27",
  "question": "Di bawah ini yang tidak termasuk dalam unjuk kerja pada elemen melaksanakan penyusunan dan reviu laporan adalah:",
  "options": [
   {
    "id": "A",
    "text": "Redaksi dan substansi laporan didiskusikan dengan pihak-pihak yang berwenang"
   },
   {
    "id": "B",
    "text": "Redaksi dan substansi laporan diperbaiki sesuai arahan pimpinan/penanggung jawab penugasan"
   },
   {
    "id": "C",
    "text": "Tempat pencetakan dipersiapkan dan dibebaskan dari kebocoran informasi substansi laporan"
   },
   {
    "id": "D",
    "text": "Tujuan pendistribusian laporan ditentukan sesuai pedoman yang berlaku"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U27-008",
  "unit": "Unit 27",
  "question": "Tujuan dibuatnya suatu laporan adalah:",
  "options": [
   {
    "id": "A",
    "text": "Sebagai bentuk pertanggungjawaban atas pelaksanaan tugas."
   },
   {
    "id": "B",
    "text": "Memberikan gambaran tentang tugas yang telah dilaksanakan berikut hasil-hasil yang dicapai."
   },
   {
    "id": "C",
    "text": "Memberikan bahan masukan kepada Pimpinan/yang berhak tentang suatu kejadian yang mencakup 5W+1H"
   },
   {
    "id": "D",
    "text": "Sebagai bahan masukan bagi Pimpinan/yang berhak, guna menentukan langkah/kebijakan selanjutnya."
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U27-009",
  "unit": "Unit 27",
  "question": "Menentukan bentuk atau kerangka laporan sesuai pedoman yang berlaku, merupakan bagian dari elemen:",
  "options": [
   {
    "id": "A",
    "text": "Mempersiapkan penyusunan dan reviu laporan."
   },
   {
    "id": "B",
    "text": "Melaksanakan penyusunan dan reviu laporan."
   },
   {
    "id": "C",
    "text": "Mengevaluasi dan reviu laporan."
   },
   {
    "id": "D",
    "text": "Menangani dokumen laporan."
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U27-010",
  "unit": "Unit 27",
  "question": "Konvensi yang mewajibkan negara-negara untuk mempidanakan penyuapan kepada pejabatnya jika perbuatan itu bersifat lintas negara dan melibatkan kelompok-kelompok kejahatan yang terorganisasi (organized criminal group) adalah:",
  "options": [
   {
    "id": "A",
    "text": "United Nations Convention Againts Transnational Organized Crime (UNTOC)"
   },
   {
    "id": "B",
    "text": "United Nations Convention Againts Corruption (UNCAC)"
   },
   {
    "id": "C",
    "text": "ASEAN Mutual Legal Assistance in Criminal Matters Treaty (disingkat Asean MLAT)"
   },
   {
    "id": "D",
    "text": "Jawaban a, b dan c salah"
   }
  ],
  "correctAnswer": "A",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 },
 {
  "id": "U27-011",
  "unit": "Unit 27",
  "question": "Laporan yang telah mendapatkan arahan perbaikan redaksi maupun substansi oleh penanggung jawab penugasan, biasanya akan diperbaiki oleh:",
  "options": [
   {
    "id": "A",
    "text": "Pimpinan kantor dan seluruh tim audit"
   },
   {
    "id": "B",
    "text": "Ketua tim audit"
   },
   {
    "id": "C",
    "text": "Ketua tim audit bersama dengan penyidik"
   },
   {
    "id": "D",
    "text": "Anggota tim"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U27-012",
  "unit": "Unit 27",
  "question": "Laporan penelusuran aset yang disusun setidak-tidaknya dapat mengidentifikasi:",
  "options": [
   {
    "id": "A",
    "text": "Penghasilan tetap tahunan"
   },
   {
    "id": "B",
    "text": "Penghasilan istri"
   },
   {
    "id": "C",
    "text": "Penghasilan yang tidak sah"
   },
   {
    "id": "D",
    "text": "Penghasilan lain-lain"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U27-013",
  "unit": "Unit 27",
  "question": "Mempersiapkan dan membebaskan tempat pencetakan dari kebocoran informasi substansi laporan, merupakan unjuk kerja dari elemen:",
  "options": [
   {
    "id": "A",
    "text": "Mempersiapkan penyusunan dan reviu laporan."
   },
   {
    "id": "B",
    "text": "Melaksanakan penyusunan dan reviu laporan."
   },
   {
    "id": "C",
    "text": "Mengevaluasi dan reviu laporan."
   },
   {
    "id": "D",
    "text": "Menangani dokumen laporan."
   }
  ],
  "correctAnswer": "D",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U27-014",
  "unit": "Unit 27",
  "question": "Malaysia, Singapore, Vietnam, Combodia, Indonesia, Filipina, dan Thailand menandatangani konvensi:",
  "options": [
   {
    "id": "A",
    "text": "United Nations Convention Againts Transnational Organized Crime (UNTOC)"
   },
   {
    "id": "B",
    "text": "ASEAN Mutual Legal Assistance in Criminal Matters Treaty (disingkat Asean MLAT)"
   },
   {
    "id": "C",
    "text": "OECD Convention on Combating Bribery of Foreign Public Officilas in International Business Transactions"
   },
   {
    "id": "D",
    "text": "United Nations Convention Againts Corruption (UNCAC)"
   }
  ],
  "correctAnswer": "B",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U27-015",
  "unit": "Unit 27",
  "question": "Konvensi yang mewajibkan negara-negara mempidanakan penyuapan kepada pejabat Negara lain dalam transaksi-transaksi bisnis internasional adalah:",
  "options": [
   {
    "id": "A",
    "text": "ASEAN Mutual Legal Assistance in Criminal Matters Treaty (disingkat Asean MLAT)"
   },
   {
    "id": "B",
    "text": "United Nations Convention Againts Corruption (UNCAC)"
   },
   {
    "id": "C",
    "text": "OECD Convention on Combating Bribery of Foreign Public Officilas in International Business Transactions"
   },
   {
    "id": "D",
    "text": "United Nations Convention Againts Transnational Organized Crime (UNTOC)"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": true,
  "pinLast": []
 },
 {
  "id": "U27-016",
  "unit": "Unit 27",
  "question": "Laporan hasil penelusuran aset merupakan dokumen rahasia, sehingga:",
  "options": [
   {
    "id": "A",
    "text": "Hanya dapat diakses oleh instansi auditor saja"
   },
   {
    "id": "B",
    "text": "Dapat diakses oleh siapapun yang memerlukan"
   },
   {
    "id": "C",
    "text": "Hanya disampaikan kepada pihak yang menugaskan"
   },
   {
    "id": "D",
    "text": "Jawaban ab dan c salah"
   }
  ],
  "correctAnswer": "C",
  "explanation": "",
  "shuffleOptions": false,
  "pinLast": []
 }
];
