// data/karakter.js
//
// ┌──────────────────────────────────────────────────────────────────────┐
// │  FILE INI SATU-SATUNYA TEMPAT YANG PERLU ANDA EDIT UNTUK KARAKTER.   │
// │  Tambah karakter  = salin satu blok { ... } lalu ubah isinya.        │
// │  Hapus karakter   = hapus blok-nya.                                  │
// │  Urutan di sini   = urutan tampil di katalog (nomor rekaman).        │
// └──────────────────────────────────────────────────────────────────────┘
//
// Field WAJIB : id, nama, faksi, gambar, ringkasan, deskripsi
// Field opsional: namaKode, peran, tingkat (1-6), profil, sorotan
//
//   id         huruf kecil, angka, tanda minus. Jadi alamat URL (/karakter/<id>)
//              dan tidak boleh kembar. Contoh: 'nama-karakter'
//   gambar     path dari folder public/. Contoh: '/karakter/nama-karakter.png'
//              Rasio terbaik 3:4 (potret), mis. 900 x 1200 px.
//   ringkasan  1-2 kalimat untuk kartu di katalog.
//   deskripsi  teks lengkap di halaman detail. Pakai baris kosong untuk
//              memisah paragraf (tulis di dalam tanda ` ` agar bisa multi-baris).
//   profil     pasangan "label: isi" bebas, tampil sebagai tabel data.
//   sorotan    true  -> karakter ini tampil besar di hero Beranda.
//
// Kesalahan pengisian akan dilaporkan jelas oleh lib/karakter.js saat
// `npm run dev` / `npm run build` berjalan.

export const daftarKarakter = [
  {
    id: "sr-01",
    nama: "Lappland",
    namaKode: "Lappland",
    faksi: "Rhodes Island",
    peran: "Guard",
    tingkat: 5,
    gambar: "/karakter/Lappland.png",
    sorotan: true,
    ringkasan:
      "Lappland tidak sabar untuk mengiris musuh di depannya. Berdoalah. Berdoalah agar dia mendengarkan perintahmu.",
    deskripsi: `Kami telah berupaya keras untuk memahami kepribadian Lappland. Sebagian orang menganggapnya sekadar gila, terlepas dari betapa sopan dan ramahnya dia dalam kehidupan sehari-hari. Dia secara aktif mencari orang untuk diajak berbincang, memuaskan seleranya akan humor gelap, dan sangat ingin melihat bagaimana lawan bicaranya akan bereaksi. Namun, kami tahu bahwa Lappland adalah sosok yang berbahaya, dan bahkan saat dia bersikap paling baik sekalipun, dia tetap menakutkan.

    Lappland telah ditetapkan untuk menjalani pengawasan medis ketat akibat gejala Oripathy yang parah.
    Menurut laporan yang belum terkonfirmasi, Lappland mungkin berasal dari sebuah keluarga di Siracusa yang dikenal bergaul dalam lingkaran berbahaya tertentu, namun setelah menelusuri semua daftar aktif dan tidak aktif yang berkaitan dengan Siracusa, tidak ditemukan hubungan antara Lappland dengan keluarga mana pun. Karena risiko ekstrem yang terlibat dalam menyelidiki keluarga-keluarga di Siracusa, penyelidikan tersebut telah dihentikan.`,
    profil: {
      Nama: "Lappland Saluzzo",
      Gender: "Perempuan",
      Pengalaman: "5 tahun",
      Asal: "Siracusa",
      Tanggal: "11 November",
      Ras: "Lupo",
      Tinggi: "162 cm",
    },
  },
  {
    id: "pl-02",
    nama: "Texas The Omertosa",
    namaKode: "Texas",
    faksi: "Penguin Logistics",
    peran: "Vanguard",
    tingkat: 5,
    gambar: "/karakter/Texas.png",
    ringkasan:
      "Texas, seorang karyawan Penguin Logistics, akan memberikan keunggulan taktis bagi regu ini berkat Originium Arts-nya di awal setiap pertempuran. Kamu bisa mempercayakan kargo kamu kepadanya.",
    deskripsi: `Seorang kurir yang pendiam.
Menurut pengakuannya sendiri, dia tidak menyembunyikan apa pun, tetapi memang tidak punya apa-apa untuk dikatakan.
Meskipun dia memberi kesan lebih suka menyendiri, dia sering terlihat bersama rekan-rekan sesama anggota Penguin Logistics.
Meskipun Texas mungkin pendiam, gaya bertarungnya justru sebaliknya. Gaya bertarungnya paling tepat digambarkan sebagai penuh amarah.

Di Rhodes Island, Operator tanpa pelatihan formal sebenarnya merupakan mayoritas, tetapi dalam hal penggunaan senjata, kebanyakan dari mereka akan mengikuti protokol yang telah ditetapkan. Namun, Texas tidak demikian.
Meskipun kini dia sedikit lebih pendiam, masih terlihat sisa-sisa pemikiran yang mungkin tidak disadarinya sendiri—keyakinannya bahwa tujuan tunggal dari semua senjata adalah untuk membunuh.`,
    profil: {
      Nama: "Cellinia Texas",
      Gender: "Perempuan",
      Pengalaman: "3 tahun",
      Asal: "Columbia",
      Tanggal: "1 Juni",
      Ras: "Lupo",
      Tinggi: "162 cm",
    },
  },
  {
    id: "rb-04",
    nama: "Ayerscarpe",
    namaKode: "Ayers",
    faksi: "Rim Billiton Inc",
    peran: "Guard",
    tingkat: 5,
    gambar: "/karakter/ayerscape.png",
    ringkasan:
      "Ayerscarpe, Pengawal Pribadi Messenger, akan memberikan dukungan sesuai dengan ketentuan kontraknya. Kinerja yang sebenarnya jauh melampaui apa yang ditetapkan dalam kontrak tersebut.",
    deskripsi: `Sebelum bergabung dengan Rhodes Island, Ayerscarpe adalah pengawal Leonhardt, seorang Utusan Bencana. Tugas utamanya adalah melindungi Leonhardt dari bahaya selama penyelidikan dan penilaiannya terhadap Bencana. Berkat kecerdikan Leonhardt, keduanya jarang terjebak dalam situasi sulit. Sebagian besar waktu, Ayerscarpe hanya perlu menemani Leonhardt berjalan-jalan, membantu membawa peralatan, atau mendengarkan omongan tak henti-hentinya temannya tentang hal-hal yang menurutnya keren — setidaknya hingga saat krisis datang dan ia diharuskan menjalankan tugasnya.

Ada banyak cara bagi seorang pengawal untuk melindungi targetnya. Beberapa orang lebih suka menggunakan langkah-langkah defensif untuk meminimalkan kerusakan, sementara yang lain mahir dalam memasang jebakan untuk menggagalkan serangan musuh. Namun, metode pertahanan yang disukai Ayerscarpe adalah memusnahkan musuh-musuhnya. Meskipun ia adalah orang yang pendiam, serangan-serangannya yang ganas memang menegaskan statusnya sebagai seorang operator yang percaya bahwa pertahanan terbaik adalah serangan yang baik
`,
    profil: {
      nama: "Ayers",
      Gender: "Laki Laki",
      Pengalaman: "1 tahun",
      Asal: "RIM Billiton",
      Tanggal: "25 Oktober",
      Ras: "Cautus",
      Tinggi: "173 cm",
    },
  },
  {
    id: "rl-08",
    nama: "Astgenne",
    namaKode: "Elena Urbica",
    faksi: "Rhine Lab",
    peran: "Caster",
    tingkat: 5,
    gambar: "/karakter/astgenne.png",
    ringkasan:
      "Elena, peneliti di Rhine Lab. Di Rhodes Island, kamu bisa memanggilnya Astgenne. Dia bagaikan kilatan petir sekaligus terompet yang selalu mendampingimu.",
    deskripsi: `Peneliti Bagian Energi Rhine Lab, Dr. Elena Urbica. Selama berada di Rhodes Island, ia akan menggunakan nama aslinya sebagai nama sandinya. Meskipun ia lebih dari mampu menahan serangan musuh dengan tongkat buatan tangannya sendiri dan Originium Arts yang unik, alih-alih bertempur di garis depan, ia lebih memilih memberikan dukungan dari belakang dengan melakukan penelitian dan pemeliharaan mesin.

Ini bukanlah kali pertama Astgenne berada di Rhodes Island. Ia terjangkit Oripathy saat terjebak dalam kecelakaan selama salah satu eksperimen Rhine Lab. Ia kemudian datang ke Rhodes Island bersama saudarinya dan mereka menjadi operator bersama. Setelah masa istirahat, diketahui kondisinya sudah stabil, sehingga ia kembali bekerja di Bagian Energi Rhine Lab. Secara sepintas, Astgenne-lah yang meminta untuk dikirim kembali ke Rhodes Island, namun tampaknya hal itu terkait dengan kecelakaan lain di Rhine Lab, serta pergantian staf di Bagian Energi. Ia tidak akan kembali ke Rhine Lab untuk sementara waktu, dan sebagai gantinya akan bekerja serta tinggal di Rhodes Island. Dengan gelar PhD di bidang teknik elektro dan teknik, ia telah bekerja sama dengan bengkel Rhodes Island dan operator Logistik kami selama masa tugas terakhirnya, sehingga ia hampir tidak membutuhkan waktu untuk menyesuaikan diri kembali dengan kehidupan di sini. Dari hal ini, jelaslah bahwa kekhawatiran HR mengenai kondisi mentalnya sama sekali tidak beralasan.

`,
    profil: {
      Nama: "Elena Urbica",
      Gender: "Perempuan",
      Pengalaman: "Tidak ada",
      Asal: "Columbia",
      Tanggal: "10 Juli",
      Ras: "Liberi",
      Tinggi: "166 cm",
    },
  },
  {
    id: "r-128",
    nama: "Glaucus",
    namaKode: "Glaucus",
    faksi: "Raythean Industries",
    peran: "Caster",
    tingkat: 5,
    gambar: "/karakter/glaucus.png",
    ringkasan:
      "Glaucus, penguji senjata dari Raythean, siap menghabisi mesin-mesin musuh dengan teknologi terkini. Mohon simpan struk pembelian perangkat komunikasi portabel tersebut.",
    deskripsi: `Glaucus lahir di Wilayah Ægir, tetapi meninggalkan tempat itu sejak usia dini untuk berkelana. Secara kebetulan, ia akhirnya tiba di Rhodes Island dan kini menjadi penguji senjata mutakhir bagi Raythean. Selain melakukan penelitian mengenai modifikasi senjata mutakhir, Glaucus juga turut serta dalam misi serangan udara bila diperlukan.

Penilaian internal terhadap Glaucus sangat menarik. Belum diketahui apakah ini sekadar sifat alaminya atau ia hanya terbiasa mengikuti arus, namun sebagai pendatang baru, Glaucus tidak banyak bicara. Meskipun ia dengan cepat berbaur dengan operator lain, dalam sebagian besar situasi, ia lebih memilih mendengarkan daripada berbicara. Ketika diminta berbicara, ia bersikap halus dan mengelak, serta sangat jarang mengungkapkan pemikirannya yang sebenarnya. Dia juga pernah ditegur karena berulang kali melamun selama rapat. Berdasarkan hasil pengamatan terkini, Glaucus hanya menunjukkan antusiasme saat mendiskusikan teknologi dan mesin bersama Vulcan, Mayer, dan Closure. Berkat rekomendasi Closure, Glaucus menjadi penguji senjata Raythean. Dia telah menunjukkan bakat luar biasa di bidang aplikasi kelistrikan dan elektromagnetisme.

Gaya bertarung Glaucus sangat tidak biasa. Hal ini mungkin disebabkan oleh senjatanya. Dia sendiri tampaknya tidak melakukan banyak hal. Sebaliknya, drone-drone musuh yang menyebalkan itu tiba-tiba jatuh ke tanah di mana pun dia pergi; tidak jelas bagaimana hal ini bisa terjadi. Meskipun dia cukup andal dalam mengendalikan drone-drone tersebut, saya pribadi berharap dia lebih memperhatikan lingkungan sekitarnya. Lagi pula, jika dia terus-menerus harus merogoh koceknya sendiri untuk membantu rekan-rekan operatornya memperbaiki fasilitas setelah pertempuran, dia akan menghadapi masalah keuangan jangka panjang...
— Operator Anonim`,

    profil: {
      nama: "Glaucus",
      Gender: "Perempuan",
      Pengalaman: "4 tahun",
      Asal: "Aegir",
      Tanggal: "27 Juli",
      Ras: "[CONFIDENTIAL]",
      Tinggi: "159 cm",
    },
  },
  {
    id: "aa-06",
    nama: "Blue Poison",
    namaKode: "Blue Poison",
    faksi: "Rhodes Island",
    peran: "Marksman",
    tingkat: 5,
    gambar: "/karakter/Blue-poison.png",
    ringkasan:
      "Blue Poison, Operator Penembak Jitu dari Rhodes Island, akan menyerang musuh dengan racunnya. Pegang tangannya, dan berikan dia kepercayaan diri",
    deskripsi: `Identitas asli Blue Poison masih belum diketahui dan latar belakangnya tetap menjadi misteri. Ia sangat ahli dalam melumpuhkan target menggunakan racun.

Kini, sebagai penembak jitu di Rhodes Island, ia secara rutin menyumbangkan keahliannya dalam penelitian toksikologi.
Meskipun kepribadiannya cukup menawan, kemampuan Blue Poison sebenarnya sama menakutkannya seperti yang dikabarkan, yang tak diragukan lagi menjadi hambatan baginya saat berinteraksi dengan operator lain. Namun, ketika ia menyelesaikan tugas tempurnya dan diam-diam menjalankan tugas medis untuk menyembuhkan keracunan, sosok gadis yang tulus dan damai di balik kemampuannya yang mematikan pun terlihat.

Panah kecil yang ia gunakan telah terbukti sebagai senjata jarak jauh yang ampuh, dan ujung panah yang dilapisi serum beracunnya membuat setiap tembakan menjadi semakin mematikan. Namun, Blue Poison tidak pernah membiarkan musuhnya mati dalam penderitaan. Ia bukanlah monster.

`,
    profil: {
      Nama: "Blue Poison",
      Gender: "Perempuan",
      Pengalaman: "1 tahun",
      Asal: "Tidak diketahui",
      Tanggal: "18 Januari",
      Ras: "Anura",
      Tinggi: "157 cm",
    },
  },
  {
    id: "jc-06",
    nama: "Cliffheart",
    namaKode: "Ensia Silverash",
    faksi: "Karlan Trade",
    peran: "Specialist",
    tingkat: 5,
    gambar: "/karakter/Cliffheart.png",
    ringkasan:
      "Cliffheart, Operator Spesialis dari Rhodes Island, memiliki ketangguhan seorang pendaki sekaligus kepekaan seorang pejuang. Rasanya benar-benar sakit kalau terkena pukulan kapak panjat.",
    deskripsi: `Cliffheart adalah seorang Operator Rhodes Island yang lahir di Kjerag. Ia merupakan ahli dalam bidang panjat tebing dan pendakian gunung serta mahir menggunakan segala jenis peralatan panjat. Saat ini, ia sedang menjalani perawatan untuk Oripathy di Rhodes Island.
    
Cliffheart adalah seorang penjelajah dan pendaki ulung. Refleks dan daya tahannya jauh melampaui apa yang dianggap mungkin oleh orang biasa. Bahkan dengan benda yang paling sederhana sekalipun, Cliffheart mampu melewati rintangan yang akan menghentikan langkah kebanyakan orang. Cliffheart lebih nyaman menggunakan peralatan panjatnya daripada senjata jarak dekat konvensional. Bahkan di medan perang, ia menggunakan peralatan tersebut sebagai senjata. Jangan meragukan kekuatan sekop salju atau pemecah es miliknya——di tangan orang yang tepat, bahkan alat-alat seperti ini pun bisa menjadi mematikan.
`,
    profil: {
      Nama: "Ensia Silverash",
      Gender: "Perempuan",
      Pengalaman: "6 bulan",
      Asal: "Kjerag",
      Tanggal: "28 November",
      Ras: "Feline",
      Tinggi: "163 cm",
    },
  },
  {
    id: "nm-02",
    nama: "Dusk",
    namaKode: "Dusk",
    faksi: "Sui",
    peran: "Caster",
    tingkat: 6,
    gambar: "/karakter/Dusk.png",
    ringkasan:
      "Datang tanpa rencana, pelukis hebat bernama Dusk hanya memberikan sentuhan akhir pada semua karyanya. Kumpulkan keberanianmu untuk berbicara dengannya sebelum dia kehilangan minat!",
    deskripsi: `Dusk tertarik pada segala jenis karya seni kontemporer. Jika kamu ingin mendekatinya, memberinya buku dan kolase foto adalah cara yang bagus untuk mencairkan suasana!
    
Namun, bagaimana kelanjutannya nanti sepenuhnya bergantung pada selera kamu, dan seberapa tepat kamu memilihnya.
Dusk membagikan karya-karya favoritnya kepada segelintir operator terpilih, tetapi di antaranya terdapat cukup banyak film-film sangat lawas dari Ursus, Columbia, dan sejenisnya.
Sangat jarang ada orang yang bisa ‘berteman’ dengan Dusk. Dia memiliki temperamen yang, jujur saja, tidak sehangat Nian.
Segelintir orang yang memiliki hubungan dengan Dusk menceritakan kisah-kisah aneh tentang sebuah hutan di kamarnya, di mana mereka bisa menemukannya sedang duduk di sebuah paviliun kecil, atau seolah-olah mereka mendorong pintu dan mendapati diri mereka berada di puncak gunung, dengan Dusk duduk tanpa celana panjang di tebing, menatap awan...
Apakah dia benar-benar berada di Rhodes Island? Mungkin pintunya adalah semacam portal?

Pada saat-saat langka ketika aku melihat Dusk di koridor, kadang-kadang aku merasa seolah-olah dia berada di dunia yang sangat jauh. Belum lagi semua rumor aneh tentang dirinya. Maksudku, aku juga belum pernah masuk ke kamarnya...
Mungkin dia salah satu makhluk abadi legendaris? Seorang shen-hsien? Kurasa begitulah sebutannya di Yan.
Jadi, sudahlah, jangan minta dia mengerjakan tugas serius lagi. Sudah lebih dari satu atau dua operator usil yang menghilang selama beberapa hari, lalu menolak untuk mencari Dusk lagi.
Oh, iya, satu hal lagi. Saat Dusk dan Nian saling bertengkar, itu benar-benar luar biasa. Dusk berbicara dengan nada yang begitu tajam hingga membuatku merinding.

"Andai saja kedua saudari itu bisa akur. *huff* Mereka harusnya belajar dari kita. Kan, Lava?"
— Operator Medis Hibiscus`,

    profil: {
      Nama: "Dusk",
      Gender: "Perempuan",
      Pengalaman: "[CONFIDENTIAL]",
      Asal: "Yan",
      Tanggal: "11 November",
      Ras: "[CONFIDENTIAL]",
      Tinggi: "162 cm",
    },
  },
  {
    id: "pl-03",
    nama: "Exusiai",
    namaKode: "Lemuel",
    faksi: "Penguin Logistics",
    peran: "Marksman",
    tingkat: 6,
    gambar: "/karakter/Exusiai.png",
    ringkasan:
      "Exusiai, seorang karyawan Penguin Logistics, akan menyingkirkan segala hal yang menghalangi jalannya dengan senjatanya. Apakah benar-benar aman mempercayakan kargo apa pun kepadanya?",
    deskripsi: `Exusiai adalah warga negara Laterano dan, sebagai warga negara, berhak atas hak-hak istimewa yang tercantum dalam Pasal 1–13 Konstitusi Laterano. Ia adalah anggota Penguin Logistics yang berspesialisasi dalam komunikasi rahasia, pengawalan bersenjata, dan kegiatan penyamaran lainnya. Identitas publiknya adalah sebagai kurir. Selama terikat kontrak dengan Penguin Logistics, ia bertugas sebagai penghubung ke Rhodes Island, membantu mereka dalam operasi-operasi mereka.

Ia berbeda dari kebanyakan warga Laterano karena ia adalah seorang optimis sejati. Mahir dalam berbagai bentuk hiburan, ia adalah anggota tim yang selalu berhasil menjaga semangatnya tetap tinggi, apa pun situasinya. Kedermawanannya justru menjadi alasan utama mengapa ia selalu kehabisan uang.

Senjata ini adalah senjata jarak menengah dan jauh yang unik, yang dikabarkan ditemukan oleh Laterano, sehingga menjadi salah satu simbolnya. Daya bunuhnya memang tidak luar biasa, tetapi senjata ini lebih sesuai dengan temperamen warga Laterano pada umumnya daripada senjata tajam, sehingga menjadi senjata pilihan di Laterano. Kini, setiap orang membawa setidaknya satu senjata ini untuk perlindungan diri.

Exusiai mungkin terlihat santai, tetapi keahlian menembaknya termasuk yang terbaik di Rhodes Island. Di satu sisi, ia kurang memiliki konsentrasi untuk hal-hal selain merawat dan mengoperasikan senjatanya. Di sisi lain, bakat alami menembaknya, termasuk kemampuan melacak target secara visual dan pengaturan waktu, membuat iri semua penembak jitu.
`,
    profil: {
      Gender: "Perempuan",
      Pengalaman: "2 tahun",
      Asal: "Laterano",
      Tanggal: "24 Desember",
      Ras: "Sankta",
      Tinggi: "159 cm",
    },
  },
  {
    id: "nm-01",
    nama: "Nian",
    namaKode: "Nian",
    faksi: "Sui",
    peran: "Defender",
    tingkat: 6,
    gambar: "/karakter/Nian.png",
    ringkasan:
      "Nian, seorang tamu misterius dari negeri Yan yang jauh, bersedia memberikan sedikit bantuan. Selalu berada di tengah-tengah keramaian.",
    deskripsi: `Nian, yang saat ini menganggur, menguasai berbagai macam kerajinan logam dan menunjukkan pengetahuan mendalam di bidang metalurgi yang tidak sesuai dengan latar belakangnya. Saat ini ia tinggal di Rhodes Island sebagai tamu, sesekali memberikan saran terkait proyek-proyek pengerjaan logam di Rhodes Island. Ia mengaku mahir dalam bidang hiburan audio-visual, dan sering kali menghadirkan produk-produk yang tidak terlalu disukai oleh para Operator.

Sebagian besar Operator tidak dapat mengingat dengan pasti kapan Nian tiba di Rhodes Island.
Anehnya, Dr. Kal'tsit tidak mengusirnya, seperti yang biasanya dilakukannya terhadap kebanyakan calon pengunjung.
Dengan ucapan singkat, “biarkan saja dia melakukan apa pun,” Dr. Kal'tsit bergegas kembali ke ruang operasi.
Amiya memiliki hubungan yang ramah dengan Nian, tetapi sebagian besar waktu, keduanya jarang bertemu.

Hal ini mungkin disebabkan oleh jadwal kerja Amiya yang padat, sementara Nian hanya beristirahat, berlibur, atau... tidak melakukan apa-apa sepanjang hari.
Karena Nian bukanlah karyawan Rhodes Island, perilakunya telah membuat banyak Operator Rhodes Island kesal.
Untungnya, Nian tidak memiliki kebiasaan mengganggu pekerjaan orang lain dan sebagian besar hanya mengejar kepuasan pribadinya sendiri, sehingga para Operator umumnya bisa memalingkan muka dari tingkah lakunya.

"Tidak memiliki kebiasaan mengganggu pekerjaan orang lain...?" Dia mencoba mengajak orang bermain mahjong bersamanya di tengah jam kerja. Tidak ada yang mau menghentikannya?!
— Yato, Operator Rhodes Island

`,
    profil: {
      Nama: "Nian",
      Gender: "Perempuan",
      Pengalaman: "Tidak ada",
      Asal: "Yan",
      Tanggal: "9 September",
      Ras: "[CONFIDENTIAL]",
      Tinggi: "165 cm",
    },
  },
  {
    id: "vc-17",
    nama: "Stainless",
    namaKode: "Feist",
    faksi: "Rhodes Island",
    peran: "Specialist",
    tingkat: 6,
    gambar: "/karakter/Stainless.png",
    ringkasan:
      "Seorang anggota Korps Penyelamatan Mandiri Warga Londinium, siap bergerak bersamamu kapan saja. Aroma samar oli mesin menyelimuti dirinya, namun senyum dan tangannya sama sekali tak bernoda.",
    deskripsi: `Stainless, seorang insinyur mesin sekaligus pemimpin Skuad 11 dari Korps Penyelamatan Mandiri Warga Londinium. Setelah berjuang bersama Rhodes Island selama insiden Londinium, ia menandatangani perjanjian kerja sama jangka panjang dengan Rhodes Island dan saat ini turut serta sebagai insinyur dalam berbagai operasi di seluruh wilayah Victoria.

Kurang dari setengah hari setelah naik ke kapal darat Rhodes Island, Stainless sudah menjalin persaudaraan dengan Departemen Teknik. Setelah bangun pada hari kedua, saat berjalan dari asrama ke kantin, lalu melewati tiga lantai dalam perjalanan menuju bengkel, ia menyapa tak kurang dari 15 operator yang berasal dari seluruh penjuru Terra. Ia tidak hanya mengingat nama semua orang dengan benar, tetapi bahkan menggunakan nama asli yang jarang diketahui dari beberapa di antaranya.

Catatan pertempuran menunjukkan bahwa selama operasi khusus di Londinium, ia adalah anggota Korps Penyelamatan Diri pertama yang mengulurkan tangan persahabatan kepada Rhodes Island. Hal ini jelas disebabkan oleh kepribadiannya. Seorang operator Teknik yang dengan cepat berteman dengannya mengungkapkan bahwa Stainless tidak menggunakan teknik sosial tertentu. “Yah, hanya saja ketika seseorang menatapmu dengan begitu tulus dan antusias, serta mengambil inisiatif untuk berbicara denganmu, kamu tidak bisa tidak mengikuti alurnya dan memperlakukannya seperti teman lama.” Demikian kata operator yang relatif introvert itu.

Meskipun ceria dan bersemangat, Stainless tidak sembarangan mengabaikan perasaan orang lain atau memaksakan persahabatannya kepada mereka. Sebaliknya, ia selalu peka terhadap kondisi emosional teman-temannya. Banyak operator sering menerima hadiah kecil buatan tangan darinya saat sedang sedih, dan pernak-pernik rumit ini tak pernah gagal membuat mereka tersenyum.

"Popularitasku di departemen ini terus merosot sejak Feist datang!" keluh Closure dengan suara keras. “Aku selalu curiga dia mencoba merebut bawahan-bawahan ku, tapi untungnya kami berhasil membawanya ke pihak kami lebih dulu... Tunggu sebentar, jangan-jangan dia sedang merencanakan untuk menggulingkan ku sebagai Kepala Insinyur?!”
- Kepala Insinyur Closure
`,
    profil: {
      Nama: "Feist",
      Gender: "Laki Laki",
      Pengalaman: "1 tahun",
      Asal: "Victoria",
      Tanggal: "11 April",
      Ras: "Feline",
      Tinggi: "178 cm",
    },
  },
  {
    id: "rl-10",
    nama: "Silence The Pragmatic",
    namaKode: "Olivia Silence",
    faksi: "Rhine Lab",
    peran: "Supporter",
    tingkat: 6,
    gambar: "/karakter/Silence.png",
    ringkasan:
      "Dukung Operator Silence, dia akan melindungi semua orang. Dulu, dia selalu berada di belakang semua orang, kini dia yang berada di depan.",
    deskripsi: `Inisiator “Deklarasi Bersama Etika Ilmiah Trimounts” dan konsultan eksekutif Bagian Struktural Rhine Lab, saat ini sangat menantikan untuk menjalin kemitraan yang mendalam dengan Rhodes Island di sektor kedokteran. Ia memiliki banyak pengalaman di bidang kedokteran dan saat ini memberikan dukungan medis di Rhodes Island serta menjalani perawatan Oripathy.

Ketenangan tidak kembali ke Rhodes Island bersama Dokter dan Kal’tsit. Ia tinggal di Trimounts selama hampir sebulan sebelum kembali. Segera setelah kembali, ia berbincang dengan Kal'tsit sepanjang sore. Ia kemudian melakukan serah terima tugas yang cukup sederhana dari jabatannya di Departemen Kedokteran kepada orang lain. Alasannya sederhana. Fokus kerjanya saat ini berada di Trimounts dan ia tidak dapat tinggal di Rhodes Island selama dulu.

Sejak Silence membawa Ifrit ke Rhodes Island, ia telah menjadi bagian penting dari Departemen Medis dalam berbagai misi sebagai salah satu anggota intinya. Ia juga menjalin persahabatan dengan banyak operator, dan para pasien yang dirawatnya sangat mempercayainya. Saat ia sedang membereskan kantornya, para pasien dan operator yang mendengar kabar kepergiannya tiba-tiba berkumpul, dan tanpa disengaja acara itu berubah menjadi pesta perpisahan dadakan.

Tentu saja ini tidak berarti Silence akan meninggalkan Rhodes Island selamanya, dan ia telah menyatakan kesediaannya untuk terus bekerja bersama kami. Namun, situasinya saat ini tidak memungkinkannya untuk bergabung dengan Rhodes Island secara pribadi sebagai penggagas “Deklarasi Bersama Etika Ilmiah Trimounts” dan konsultan eksekutif Bagian Pengendalian Komponen Rhine Lab dengan dukungan komunitas ilmiah Columbia di belakangnya. Bekerja sama dengannya saat ini berarti memiliki hubungan yang lebih rumit dengan Columbia, sesuatu yang berusaha dihindari oleh Rhodes Island.

Silence sendiri tampaknya memahami betapa rumitnya hal ini dan mengusulkan sebuah solusi. Ia ingin terus menerima perawatan dari Rhodes Island sebagai pasien. Pendekatan ini tidak hanya menjamin tempatnya, tetapi juga memberinya cara untuk menghubungi Rhodes Island secara pribadi serta memberikan keleluasaan yang lebih besar dalam kolaborasi di masa depan.
Tidak diragukan lagi bahwa ini merupakan niat baiknya terhadap Rhodes Island, dan kami bersedia untuk terus bekerja sama dengannya. Namun, selama proses ini, kami juga dapat memastikan satu hal lagi. Dia bukan lagi Silence yang sama seperti dulu, yang pernah mengabdikan dirinya untuk mempelajari kedokteran.

`,
    profil: {
      Nama: "Olivia Silence",
      Gender: "Perempuan",
      Pengalaman: "Tidak ada",
      Asal: "Columbia",
      Tanggal: "18 Mei",
      Ras: "Liberi",
      Tinggi: "154 cm",
    },
  },
];
