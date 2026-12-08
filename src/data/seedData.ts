import { SchoolDataState } from '../types/school';

export const DEFAULT_SCHOOL_DATA: SchoolDataState = {
  config: {
    schoolName: 'SMK Negeri Bakti Nusantara',
    tagline: 'Pendidikan Vokasi Berstandar Industri & Karakter Kebangsaan',
    heroTitle: 'Mencetak Talenta Teknologi & Rekayasa Siap Kerja',
    heroSubtitle:
      'Memadukan kurikulum berbasis proyek industri, laboratorium teknik modern, serta pembinaan karakter untuk mengantarkan lulusan berdaya saing global.',
    heroImageUrl: '/src/assets/images/hero_campus_architecture_1796741907123.jpg',
    npsn: '20219145',
    accreditation: 'Terakreditasi A (Unggul)',
    foundedYear: '1998',
    principalName: 'Drs. Hendra Wijaya, M.Pd.',
    principalMessageHtml:
      '<p>Selamat datang di portal resmi <strong>SMK Negeri Bakti Nusantara</strong>. Sejak didirikan pada tahun 1998, sekolah kami berkomitmen menghadirkan pendidikan vokasi yang selaras dengan kebutuhan nyata dunia usaha dan dunia industri (DUDI).</p><p>Melalui pembaruan fasilitas bengkel praktik, sertifikasi kompetensi berstandar nasional maupun internasional, serta kolaborasi riset terapan bersama lebih dari 65 mitra industri, kami memastikan setiap peserta didik siap berkarya, berwirausaha, maupun melanjutkan ke jenjang pendidikan tinggi.</p>',
    visionHtml:
      '<p>Menjadi pusat unggulan pendidikan menengah kejuruan yang menghasilkan lulusan <strong>kompeten, adaptif teknologi, berakhlak mulia, dan berwawasan lingkungan</strong> pada tahun 2030.</p>',
    missionHtml:
      '<ul><li>Menyelenggarakan pembelajaran berbasis proyek nyata (<em>Teaching Factory</em>) bersama mitra industri strategis.</li><li>Mengembangkan kompetensi keahlian teknik dan digital dengan sertifikasi BNSP serta sertifikasi vendor global.</li><li>Menanamkan budaya kerja profesional, disiplin keselamatan kerja (K3), dan integritas karakter.</li><li>Mendorong inovasi kewirausahaan siswa melalui inkubator bisnis sekolah.</li></ul>',
    address: 'Jl. Pendidikan Vokasi No. 48, Kec. Cibiru, Kota Bandung, Jawa Barat 40615',
    phone: '(022) 7804-1920',
    email: 'info@smkbaktinusantara.sch.id',
    operatingHours: 'Senin – Jumat · 07.00 – 16.00 WIB',
    ppdbStatus: 'Pendaftaran PPDB Gelombang 1 Dibuka · Tahun Ajaran 2026/2027',
    statStudents: '1.480',
    statEmployment: '94%',
    statPartners: '68 Mitra',
    statMajorsCount: '4 Program',
    themeConcept: 'parallax',
    layoutStyle: 'hero-featured',
  },
  sections: [
    {
      id: 'sec-hero',
      kind: 'hero',
      title: 'Beranda Utama',
      subtitle: 'Sorotan utama dan identitas sekolah',
      visible: true,
      order: 0,
    },
    {
      id: 'sec-profile',
      kind: 'profile',
      title: 'Profil & Visi Sekolah',
      subtitle: 'Sejarah singkat, akreditasi, sambutan kepala sekolah, dan capaian kinerja.',
      visible: true,
      order: 1,
    },
    {
      id: 'sec-majors',
      kind: 'majors',
      title: 'Program Kejuruan Unggulan',
      subtitle: 'Empat konsentrasi keahlian terakreditasi dengan fasilitas laboratorium standar industri.',
      visible: true,
      order: 2,
    },
    {
      id: 'sec-news',
      kind: 'news',
      title: 'Berita & Headline Kampus',
      subtitle: 'Kabar terkini prestasi siswa, kemitraan industri, dan pengumuman akademik.',
      visible: true,
      order: 3,
    },
    {
      id: 'sec-videos',
      kind: 'videos',
      title: 'Galeri Video & Dokumentasi',
      subtitle: 'Liputan aktivitas bengkel praktik, pameran karya siswa, dan profil fasilitas sekolah.',
      visible: true,
      order: 4,
    },
    {
      id: 'sec-activities',
      kind: 'activities',
      title: 'Kegiatan Siswa & Ekstrakurikuler',
      subtitle: 'Wadah pengembangan minat, kepemimpinan, riset teknologi, dan olahraga siswa.',
      visible: true,
      order: 5,
    },
    {
      id: 'sec-contact',
      kind: 'contact',
      title: 'Informasi PPDB & Kontak',
      subtitle: 'Hubungi tim panitia penerimaan siswa baru atau jadwalkan kunjungan kampus.',
      visible: true,
      order: 6,
    },
  ],
  majors: [
    {
      id: 'major-rpl',
      code: 'RPL',
      name: 'Rekayasa Perangkat Lunak',
      shortSummary:
        'Pengembangan aplikasi web modern, aplikasi mobile, arsitektur cloud, serta pengujian kualitas perangkat lunak.',
      descriptionHtml:
        '<h3>Fokus Kompetensi</h3><p>Program keahlian <strong>Rekayasa Perangkat Lunak (RPL)</strong> membekali siswa kemampuan merancang, membangun, dan memelihara sistem perangkat lunak berstandar industri.</p><ul><li>Pemrograman Web Full-Stack (TypeScript, React, Node.js, Basis Data SQL/NoSQL)</li><li>Pengembangan Aplikasi Mobile Android &amp; Lintas Platform</li><li>Rekayasa DevOps Dasar, Kontrol Versi Git, dan Pengujian Otomatis</li></ul><blockquote>Lulusan RPL berpeluang berkarir sebagai Junior Software Engineer, Frontend/Backend Developer, QA Engineer, maupun technopreneur di bidang digital.</blockquote>',
      imageUrl: '/src/assets/images/major_software_lab_1796741909052.jpg',
      headOfProgram: 'Rina Kusumawardani, S.Kom., M.T.',
      careerProspects: 'Software Developer, Web Engineer, Mobile Apps Developer, QA Specialist',
      quota: 108,
      order: 0,
    },
    {
      id: 'major-tei',
      code: 'TEI-ROBO',
      name: 'Teknik Elektronika Industri & Robotika',
      shortSummary:
        'Otomasi industri berbasis PLC, perancangan sistem mikrokontroler IoT, dan pemeliharaan lengan robotik.',
      descriptionHtml:
        '<h3>Fokus Kompetensi</h3><p>Menggabungkan penguasaan rangkaian elektronika daya, sistem kendali terprogram (PLC), dan mekanika lengan robot presisi untuk sektor manufaktur modern.</p><ul><li>Pemrograman PLC &amp; SCADA untuk lini produksi otomatis</li><li>Perancangan PCB, sensor industri, dan aktuator mekatronika</li><li>Kalibrasi instrumen elektronik serta Keselamatan Kerja Kelistrikan (K3)</li></ul>',
      imageUrl: '/src/assets/images/major_robotics_engineering_1796741907176.jpg',
      headOfProgram: 'Ir. Bagus Prasetyo, M.Pd.',
      careerProspects: 'Automation Technician, Robotics Maintenance, Embedded IoT Engineer',
      quota: 72,
      order: 1,
    },
    {
      id: 'major-dkv',
      code: 'DKV',
      name: 'Desain Komunikasi Visual',
      shortSummary:
        'Desain grafis editorial, ilustrasi digital, fotografi komersial, videografi, serta perancangan antarmuka UI/UX.',
      descriptionHtml:
        '<h3>Fokus Kompetensi</h3><p>Studio DKV membimbing siswa menguasai komunikasi visual strategis dari tahap riset konsep hingga produksi cetak maupun media interaktif digital.</p><ul><li>Tipografi, Sistem Identitas Merek, dan Desain Kemasan</li><li>Sinematografi, Penyuntingan Video, dan Motion Graphics</li><li>Desain Antarmuka Pengguna (UI/UX) &amp; Prototipe Interaktif</li></ul>',
      imageUrl: '/src/assets/images/major_visual_design_1796741908333.jpg',
      headOfProgram: 'Dian Pramesti, S.Sn., M.Ds.',
      careerProspects: 'Visual Designer, UI/UX Designer, Motion Artist, Creative Content Producer',
      quota: 72,
      order: 2,
    },
    {
      id: 'major-tkj',
      code: 'TKJ',
      name: 'Teknik Komputer & Jaringan',
      shortSummary:
        'Infrastruktur jaringan fiber optik, administrasi server Linux, virtualisasi cloud, dan keamanan siber dasar.',
      descriptionHtml:
        '<h3>Fokus Kompetensi</h3><p>Siswa mempelajari instalasi jaringan kabel dan nirkabel skala kampus maupun korporasi, manajemen router/switch enterprise, serta pertahanan jaringan.</p><ul><li>Routing &amp; Switching Berbasis Standar Cisco dan MikroTik</li><li>Administrasi Server Linux, Docker, dan Layanan Cloud</li><li>Audit Keamanan Jaringan &amp; Pemulihan Bencana Data</li></ul>',
      imageUrl: '/src/assets/images/major_software_lab_1796741909052.jpg',
      headOfProgram: 'Fajar Ramadhan, S.T., CCNA',
      careerProspects: 'Network Administrator, SysAdmin, NOC Engineer, Cyber Security Junior',
      quota: 108,
      order: 3,
    },
  ],
  news: [
    {
      id: 'news-expo-2026',
      title: 'Pameran Karya Inovasi Vokasi 2026 Hadirkan 42 Prototipe Industri Siswa',
      summary:
        'Sebanyak 42 tim lintas jurusan memamerkan solusi otomasi pertanian surya, aplikasi manajemen UMKM, hingga sistem kendali robotik di hadapan mitra industri.',
      contentHtml:
        '<p><strong>Bandung —</strong> Aula Utama SMK Negeri Bakti Nusantara dipadati perwakilan perusahaan teknologi, akademisi politeknik, dan orang tua siswa dalam gelaran tahunan <em>Pameran Karya Inovasi Vokasi 2026</em> pada awal Desember lalu.</p><h2>Kolaborasi Lintas Jurusan</h2><p>Berbeda dari tahun sebelumnya, proyek unggulan tahun ini memadukan keahlian beberapa program studi sekaligus. Tim gabungan TEI-Robotika dan RPL berhasil merancang sistem irigasi tetes otomatis bertenaga panel surya yang terpantau langsung melalui dasbor web waktu-nyata.</p><blockquote>"Kami menilai kesiapan teknis para siswa sudah mendekati standar pekerja pemula di lini produksi. Tiga tim bahkan langsung mendapat tawaran uji coba lapangan di fasilitas mitra kami," ujar Direktur Operasional PT Mitra Otomasi Nusantara.</blockquote><h3>Daftar Karya Terbaik</h3><ul><li><strong>Eco-Gro Solar Irrigation</strong> — Sistem penyiraman presisi bertenaga surya (Juara 1 Inovasi Terapan)</li><li><strong>BaktiPay Kasir Pintar</strong> — Aplikasi kasir luring-daring untuk koperasi sekolah dan UMKM binaan</li><li><strong>Lengan Sortir Optik v2</strong> — Pemilah komponen elektronik berbasis pengenalan warna</li></ul>',
      category: 'Prestasi',
      author: 'Tim Humas & Publikasi',
      publishedDate: '06 Des 2026',
      readTime: '4 menit baca',
      imageUrl: '/src/assets/images/news_innovation_expo_1796741910769.jpg',
      isHeadline: true,
      order: 0,
    },
    {
      id: 'news-mou-industri',
      title: 'Penandatanganan Kurikulum Sinkronisasi dengan 12 Perusahaan Teknologi Baru',
      summary:
        'Program praktik kerja lapangan (PKL) berdurasi enam bulan diperluas dengan jalur rekrutmen langsung bagi lulusan bersertifikat kompetensi.',
      contentHtml:
        '<p>Wakil Kepala Sekolah Bidang Hubungan Industri resmi menandatangani nota kesepahaman (MoU) bersama 12 perusahaan di sektor pengembangan perangkat lunak, manufaktur elektronik, dan studio kreatif digital.</p><p>Kesepakatan ini mencakup penyelarasan silabus semester genap, pengiriman guru tamu praktisi setiap dua pekan, serta jaminan kuota magang terstruktur bagi siswa kelas XI dan XII.</p>',
      category: 'Kemitraan',
      author: 'Bidang Hubungan Industri',
      publishedDate: '02 Des 2026',
      readTime: '3 menit baca',
      imageUrl: '/src/assets/images/hero_campus_architecture_1796741907123.jpg',
      isHeadline: false,
      order: 1,
    },
    {
      id: 'news-lks-robotika',
      title: 'Tim Robotika Raih Medali Emas Lomba Kompetensi Siswa Tingkat Provinsi',
      summary:
        'Delegasi SMK Negeri Bakti Nusantara unggul pada kategori Mobile Robotics dan Industrial Control serta berhak melaju ke tingkat nasional.',
      contentHtml:
        '<p>Persiapan intensif selama empat bulan di bengkel Mekatronika membuahkan hasil gemilang. Dua siswa kelas XII TEI berhasil menyelesaikan seluruh misi navigasi otonom dan pemrograman aktuator dalam waktu tercepat tanpa penalti.</p><p>Pembina klub robotika menyampaikan apresiasi atas dukungan penuh sekolah terhadap pengadaan komponen sensor terbaru.</p>',
      category: 'Prestasi',
      author: 'Redaksi Jurnalistik Siswa',
      publishedDate: '24 Nov 2026',
      readTime: '3 menit baca',
      imageUrl: '/src/assets/images/major_robotics_engineering_1796741907176.jpg',
      isHeadline: false,
      order: 2,
    },
    {
      id: 'news-ppdb-2026',
      title: 'Jadwal Resmi PPDB Jalur Prestasi & Afirmasi Tahun Ajaran 2026/2027',
      summary:
        'Calon peserta didik baru kini dapat berkonsultasi mengenai peminatan jurusan, verifikasi berkas rapor, dan jadwal tes minat bakat.',
      contentHtml:
        '<p>Panitia Penerimaan Peserta Didik Baru (PPDB) mengumumkan pembukaan tahap konsultasi dan pra-pendaftaran gelombang pertama. Calon siswa diharapkan menyiapkan fotokopi rapor semester 1–5, akta kelahiran, dan sertifikat prestasi non-akademik apabila mendaftar melalui jalur prestasi.</p>',
      category: 'Pengumuman',
      author: 'Panitia PPDB',
      publishedDate: '18 Nov 2026',
      readTime: '2 menit baca',
      imageUrl: '/src/assets/images/activity_campus_courtyard_1796741909641.jpg',
      isHeadline: false,
      order: 3,
    },
    {
      id: 'news-dkv-pameran',
      title: 'Studio DKV Gelar Pekan Tipografi Nusantara dan Workshop Antarmuka Digital',
      summary:
        'Ratusan karya poster aksara daerah modern dipamerkan bersama sesi bedah portofolio oleh desainer senior.',
      contentHtml:
        '<p>Jurusan Desain Komunikasi Visual menyelenggarakan pekan pameran karya bertajuk <em>Rupa Aksara</em> yang mengeksplorasi kekayaan tipografi lokal dalam format editorial modern dan desain antarmuka web.</p>',
      category: 'Akademik',
      author: 'Studio DKV',
      publishedDate: '10 Nov 2026',
      readTime: '3 menit baca',
      imageUrl: '/src/assets/images/major_visual_design_1796741908333.jpg',
      isHeadline: false,
      order: 4,
    },
  ],
  videos: [
    {
      id: 'vid-profil-kampus',
      title: 'Profil Lengkap Kampus & Fasilitas Teaching Factory',
      description:
        'Tur virtual gedung pembelajaran, ruang laboratorium komputer, bengkel robotika, dan area terbuka hijau SMK Negeri Bakti Nusantara.',
      videoUrl: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ',
      thumbnailUrl: '/src/assets/images/hero_campus_architecture_1796741907123.jpg',
      duration: '04:32',
      category: 'Profil Sekolah',
      order: 0,
    },
    {
      id: 'vid-demo-robotik',
      title: 'Demonstrasi Pemrograman Lengan Robotik Lini Produksi',
      description:
        'Cuplikan praktik siswa kelas XI Teknik Elektronika Industri saat melakukan kalibrasi gerak aktuator 6-axis.',
      videoUrl: 'https://www.youtube.com/watch?v=ScMzIvxBSi4',
      thumbnailUrl: '/src/assets/images/major_robotics_engineering_1796741907176.jpg',
      duration: '03:18',
      category: 'Kejuruan',
      order: 1,
    },
    {
      id: 'vid-expo-karya',
      title: 'Kilas Balik Pameran Inovasi Vokasi 2026',
      description:
        'Wawancara bersama para inovator muda dan mitra industri selama pameran teknologi tahunan sekolah.',
      videoUrl: 'https://www.youtube.com/watch?v=jNQXAC9IVRw',
      thumbnailUrl: '/src/assets/images/news_innovation_expo_1796741910769.jpg',
      duration: '05:10',
      category: 'Liputan Acara',
      order: 2,
    },
  ],
  activities: [
    {
      id: 'act-robotik',
      name: 'Klub Robotika & Riset IoT',
      category: 'Sains & Teknologi',
      schedule: 'Setiap Rabu & Jumat · 15.30 – 17.30 WIB',
      advisor: 'Ir. Bagus Prasetyo, M.Pd.',
      descriptionHtml:
        '<p>Mengembangkan kendaraan otonom, drone pemetaan ringan, dan perangkat rumah pintar untuk kejuaraan LKS serta kontes robotika nasional.</p>',
      imageUrl: '/src/assets/images/major_robotics_engineering_1796741907176.jpg',
      achievement: 'Juara 1 LKS Provinsi 2026',
      order: 0,
    },
    {
      id: 'act-basket',
      name: 'Basket & Atletik Kampus',
      category: 'Olahraga',
      schedule: 'Setiap Selasa & Sabtu · 15.30 – 17.30 WIB',
      advisor: 'Arif Nugroho, S.Pd.',
      descriptionHtml:
        '<p>Pembinaan kebugaran jasmani, sportivitas tim, dan persiapan turnamen bola basket antar-SMK tingkat kota maupun provinsi.</p>',
      imageUrl: '/src/assets/images/activity_campus_courtyard_1796741909641.jpg',
      achievement: 'Semifinalis DBL Regional 2026',
      order: 1,
    },
    {
      id: 'act-jurnalistik',
      name: 'Jurnalistik & Sinematografi Pelajar',
      category: 'Media & Seni',
      schedule: 'Setiap Kamis · 15.30 – 17.00 WIB',
      advisor: 'Dian Pramesti, S.Sn., M.Ds.',
      descriptionHtml:
        '<p>Produksi buletin berita sekolah, liputan foto dokumenter kegiatan kampus, dan film pendek dokumenter untuk festival pelajar.</p>',
      imageUrl: '/src/assets/images/major_visual_design_1796741908333.jpg',
      achievement: 'Film Dokumenter Pelajar Terbaik 2025',
      order: 2,
    },
    {
      id: 'act-coding',
      name: 'Komunitas Pemrograman Kompetitif',
      category: 'Sains & Teknologi',
      schedule: 'Setiap Senin & Rabu · 15.30 – 17.00 WIB',
      advisor: 'Rina Kusumawardani, S.Kom., M.T.',
      descriptionHtml:
        '<p>Latihan logika algoritma, keamanan siber Capture The Flag (CTF), dan Hackathon internal untuk mengasah daya cipta solusi digital.</p>',
      imageUrl: '/src/assets/images/major_software_lab_1796741909052.jpg',
      achievement: 'Finalis Olimpiade Informatika Vokasi',
      order: 3,
    },
  ],
};
