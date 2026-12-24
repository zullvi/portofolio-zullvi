import type { PortfolioData } from "@/types/portfolio";

/**
 * Konfigurasi terpusat data Personal Portfolio.
 * Ubah bagian ini untuk menyesuaikan identitas, tautan kontak, CV, foto profil,
 * serta pengalaman kerja atau magang Anda yang sebenarnya.
 */
export const portfolioData: PortfolioData = {
  profile: {
    fullName: "Zullvi Indra Pradana",
    initials: "ZIP",
    greeting: "Halo, Saya",
    role: "Teknik Informatika • Solusi Digital & Manajemen Sistem",
    availabilityLabel: "Terbuka untuk Peluang Karier",
    heroDescription:
      "Lulusan Teknik Informatika dari Universitas Wahid Hasyim yang memiliki ketelitian tinggi, pola pikir analitis, dan adaptif terhadap perkembangan teknologi untuk mendukung operasional, pengelolaan data, serta kolaborasi tim.",
    profileImage: "/images/profile-casual.jpg",
    profileImageAlt: "Foto profil kasual Zullvi Indra Pradana",
    aboutImage: "/images/profile-formal.jpg",
    aboutImageAlt: "Foto profil formal Zullvi Indra Pradana",
    educationBadge: "Teknik Informatika • Universitas Wahid Hasyim",
    cvUrl: "/cv/CV-Portfolio.pdf",
    cvFileName: "CV-Zullvi-Indra-Pradana.pdf",
    emailUrl: "mailto:zullvi.indra@email.com",
    githubUrl: "https://github.com/username-anda",
    linkedinUrl: "https://linkedin.com/in/username-anda",
  },

  navigation: [
    { id: "home", label: "Beranda", href: "#home" },
    { id: "about", label: "Tentang Saya", href: "#about" },
    { id: "portfolio", label: "Portfolio", href: "#portfolio" },
    { id: "pendidikan", label: "Pendidikan", href: "#pendidikan" },
    { id: "pengalaman", label: "Pengalaman", href: "#pengalaman" },
    { id: "skills", label: "Keahlian", href: "#skills" },
    { id: "contact", label: "Kontak", href: "#contact" },
  ],

  about: {
    eyebrow: "Tentang Saya",
    heading: "Mengenal Saya Lebih Dekat",
    paragraphs: [
      "Halo, saya Zullvi Indra Pradana, lulusan Teknik Informatika dari Universitas Wahid Hasyim. Saya memiliki pribadi yang teliti, terstruktur, dan senang mempelajari hal-hal baru yang berkaitan dengan dunia kerja maupun teknologi.",
      "Ketertarikan saya terhadap teknologi informasi berawal dari rasa ingin tahu tentang bagaimana sebuah sistem digital dapat mempermudah pekerjaan sehari-hari, membantu pengelolaan data, serta meningkatkan kerapian alur kerja di dalam suatu tim atau organisasi.",
      "Selama masa studi, saya memiliki pengalaman mengerjakan proyek-proyek sistem informasi dan tugas kolaboratif—mulai dari merapikan kebutuhan, menyusun alur kerja, hingga memastikan hasil akhir dapat digunakan dengan baik. Pengalaman tersebut melatih saya untuk berkomunikasi dengan jelas dan bertanggung jawab terhadap setiap tugas.",
      "Ke depan, saya berharap dapat bergabung di lingkungan profesional untuk memberikan kontribusi nyata, mengasah kemampuan analisis serta pemecahan masalah, dan terus berkembang bersama perusahaan.",
    ],
    highlights: [
      {
        key: "education",
        title: "Latar Belakang Pendidikan",
        description: "Lulusan Teknik Informatika, Universitas Wahid Hasyim.",
      },
      {
        key: "interest",
        title: "Minat Teknologi Informasi",
        description: "Tertarik pada pemanfaatan sistem digital dan pengelolaan data yang rapi.",
      },
      {
        key: "project",
        title: "Pengalaman Proyek",
        description: "Terbiasa mengerjakan proyek sistem informasi dan kolaborasi tim selama kuliah.",
      },
      {
        key: "goal",
        title: "Tujuan & Pengembangan Karier",
        description: "Siap berkontribusi secara profesional dan terus belajar di dunia kerja.",
      },
    ],
  },

  skills: [
    {
      key: "programming",
      title: "Programming",
      subtitle: "Bahasa pemrograman dasar untuk struktur halaman, tampilan, dan logika aplikasi.",
      items: [
        { name: "HTML", note: "Struktur halaman terstandar" },
        { name: "CSS", note: "Tata letak & tampilan responsif" },
        { name: "JavaScript", note: "Interaktivitas & logika sisi klien" },
        { name: "PHP", note: "Pemrosesan sisi server" },
      ],
    },
    {
      key: "framework",
      title: "Framework",
      subtitle: "Kerangka kerja yang digunakan dalam pengembangan sistem informasi dan aplikasi web.",
      items: [
        { name: "Next.js", note: "Aplikasi web modern berbasis React" },
        { name: "CodeIgniter", note: "Arsitektur MVC untuk sistem informasi" },
      ],
    },
    {
      key: "database",
      title: "Database",
      subtitle: "Pengelolaan basis data relasional serta layanan penyimpanan data terstruktur.",
      items: [
        { name: "MySQL", note: "Basis data relasional" },
        { name: "Supabase", note: "Basis data PostgreSQL & autentikasi" },
      ],
    },
    {
      key: "tools",
      title: "Tools",
      subtitle: "Perangkat pendukung pengelolaan kode, kolaborasi tim, dan perancangan desain.",
      items: [
        { name: "GitHub", note: "Kontrol versi & kolaborasi" },
        { name: "Visual Studio Code", note: "Editor pengembangan utama" },
        { name: "Figma", note: "Perancangan antarmuka & wireframe" },
      ],
    },
    {
      key: "general",
      title: "General Skills",
      subtitle: "Keterampilan non-teknis untuk mendukung komunikasi, kolaborasi, dan penyelesaian masalah di dunia kerja.",
      items: [
        { name: "Problem Solving", note: "Analisis masalah & pencarian solusi" },
        { name: "Teamwork", note: "Kolaborasi efektif lintas peran" },
        { name: "Communication", note: "Penyampaian ide & koordinasi jelas" },
        { name: "Project Management", note: "Perencanaan tugas & ketepatan waktu" },
      ],
    },
  ],

  projects: [
    {
      id: "gadai-in",
      index: "01",
      title: "Gadai.in",
      category: "Sistem Informasi",
      shortDescription:
        "Sistem Informasi Monitoring Pegadaian Kendaraan dengan Fitur Early Warning Jatuh Tempo.",
      purpose:
        "Membantu pengelola usaha pegadaian kendaraan memantau masa aktif transaksi secara terpusat serta meminimalkan keterlambatan tindak lanjut kontrak yang mendekati jatuh tempo.",
      fullDescription:
        "Gadai.in merupakan sistem informasi berbasis web untuk pencatatan dan pemantauan data pegadaian kendaraan. Dilengkapi fitur Early Warning Jatuh Tempo agar pengelola dapat memantau kontrak yang hampir berakhir dengan lebih tertib dan akurat.",
      technologies: ["Next.js", "Supabase"],
      highlights: [
        "Dashboard monitoring data kendaraan dan status transaksi pegadaian.",
        "Fitur Early Warning Jatuh Tempo untuk menandai kontrak yang mendekati batas waktu.",
        "Pengelolaan data terintegrasi menggunakan Next.js dan basis data Supabase.",
      ],
      image: "/images/project-gadai-light.svg",
      imageAlt: "Pratinjau antarmuka Gadai.in — Sistem Informasi Monitoring Pegadaian Kendaraan",
      demoUrl: "",
      repoUrl: "",
    },
    {
      id: "sistem-agenda-rapat",
      index: "02",
      title: "Sistem Informasi Agenda Rapat",
      category: "Aplikasi Instansi",
      shortDescription:
        "Sistem untuk mengelola agenda rapat, peserta, ruangan, dan jadwal rapat.",
      purpose:
        "Menata administrasi penjadwalan rapat agar pembagian ruangan, daftar peserta, dan agenda kegiatan terdokumentasi rapi serta terhindar dari bentrok jadwal.",
      fullDescription:
        "Sistem Informasi Agenda Rapat dirancang untuk mendukung pengelolaan kegiatan rapat secara terstruktur. Aplikasi ini mengintegrasikan pencatatan agenda, daftar peserta, ketersediaan ruangan, dan jadwal pelaksanaan dalam satu sistem.",
      technologies: ["CodeIgniter 3", "PHP", "MySQL"],
      highlights: [
        "Pengelolaan jadwal rapat beserta agenda pembahasan secara terpusat.",
        "Manajemen data peserta dan alokasi ruangan agar tidak terjadi bentrok jadwal.",
        "Implementasi arsitektur MVC CodeIgniter 3, PHP, dan database MySQL.",
      ],
      image: "/images/project-agenda-light.svg",
      imageAlt: "Pratinjau antarmuka Sistem Informasi Agenda Rapat",
      demoUrl: "",
      repoUrl: "",
    },
  ],

  education: [
    {
      institution: "Universitas Wahid Hasyim",
      program: "Program Studi Teknik Informatika",
      degree: "[Gelar Pendidikan, misal: Sarjana Komputer (S.Kom.)]",
      period: "[Tahun Masuk] — [Tahun Lulus]",
      location: "Semarang, Indonesia",
      statusNote:
        "Menempuh pendidikan tinggi di bidang Teknik Informatika dengan fokus pada pengelolaan sistem informasi, basis data, dan pemecahan masalah berbasis teknologi.",
      focusAreas: [
        "Sistem Informasi",
        "Pengelolaan Basis Data",
        "Rekayasa Perangkat Lunak",
        "Analisis & Pemecahan Masalah",
      ],
      certificates: [
        {
          id: "cert-1",
          title: "[Nama Sertifikat — Silakan Lengkapi]",
          issuer: "[Lembaga Penerbit]",
          year: "[Tahun]",
          isPlaceholder: true,
        },
      ],
      trainings: [
        {
          id: "train-1",
          title: "[Nama Pelatihan / Workshop — Silakan Lengkapi]",
          issuer: "[Penyelenggara Pelatihan]",
          year: "[Tahun]",
          isPlaceholder: true,
        },
      ],
    },
  ],

  /*
   * CATATAN PENTING:
   * Bagian ini menggunakan placeholder yang jujur dan tidak berisi pengalaman fiktif.
   * Lengkapi array `experience` di bawah dengan riwayat magang, kerja, organisasi, atau kepanitiaan Anda yang sebenarnya.
   */
  experience: [
    {
      id: "exp-magang",
      category: "Magang",
      role: "[Posisi Magang]",
      company: "[Nama Instansi / Perusahaan]",
      period: "[Bulan Tahun — Bulan Tahun]",
      location: "[Kota]",
      description:
        "[Deskripsi singkat tanggung jawab utama selama menjalani program magang.]",
      responsibilities: [
        "[Tanggung jawab 1 — silakan isi sesuai aktivitas nyata Anda]",
        "[Tanggung jawab 2 — silakan isi sesuai kontribusi Anda di instansi]",
      ],
      documentationUrl: "",
      documentationNote: "Dokumentasi belum dilampirkan",
      isTemplate: true,
    },
    {
      id: "exp-kerja",
      category: "Kerja",
      role: "[Posisi Pekerjaan]",
      company: "[Nama Perusahaan / Instansi]",
      period: "[Bulan Tahun — Bulan Tahun]",
      location: "[Kota]",
      description:
        "[Deskripsi singkat tanggung jawab dan peran Anda selama bekerja.]",
      responsibilities: [
        "[Tugas utama 1 — silakan lengkapi sesuai pengalaman kerja asli Anda]",
        "[Tugas utama 2 — silakan lengkapi sesuai pencapaian nyata Anda]",
      ],
      documentationUrl: "",
      documentationNote: "Dokumentasi belum dilampirkan",
      isTemplate: true,
    },
    {
      id: "exp-organisasi",
      category: "Organisasi",
      role: "[Jabatan / Divisi Organisasi]",
      company: "[Nama Organisasi / UKM / Himpunan]",
      period: "[Tahun — Tahun]",
      location: "[Lingkungan Kampus / Komunitas]",
      description:
        "[Deskripsi peran dan kontribusi Anda dalam kegiatan organisasi.]",
      responsibilities: [
        "[Peran dalam koordinasi, administrasi, atau program kerja organisasi]",
      ],
      documentationUrl: "",
      documentationNote: "Dokumentasi belum dilampirkan",
      isTemplate: true,
    },
    {
      id: "exp-kepanitiaan",
      category: "Kepanitiaan",
      role: "[Peran / Seksi Kepanitiaan]",
      company: "[Nama Acara / Instansi Penyelenggara]",
      period: "[Bulan Tahun]",
      location: "[Lokasi Acara]",
      description:
        "[Deskripsi singkat keterlibatan Anda dalam kepanitiaan acara.]",
      responsibilities: [
        "[Tanggung jawab selama persiapan hingga pelaksanaan acara]",
      ],
      documentationUrl: "",
      documentationNote: "Dokumentasi belum dilampirkan",
      isTemplate: true,
    },
  ],

  contacts: [
    {
      id: "email",
      label: "Email",
      value: "zullvi.indra@email.com",
      href: "mailto:zullvi.indra@email.com",
      helperText: "Kirim pesan langsung untuk keperluan rekrutmen atau kolaborasi.",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: "+62 8xx-xxxx-xxxx",
      href: "https://wa.me/6280000000000",
      helperText: "Hubungi cepat melalui WhatsApp untuk penjadwalan wawancara.",
    },
    {
      id: "github",
      label: "GitHub",
      value: "github.com/username-anda",
      href: "https://github.com/username-anda",
      helperText: "Lihat repositori kode, dokumentasi, dan riwayat pengerjaan.",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      value: "linkedin.com/in/username-anda",
      href: "https://linkedin.com/in/username-anda",
      helperText: "Terhubung secara profesional dan lihat ringkasan profil karier.",
    },
  ],
};
