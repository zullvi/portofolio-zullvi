import type { PortfolioData } from "@/types/portfolio";

export const portfolioData: PortfolioData = {
  profile: {
    fullName: "Zullvi Indra Pradana",
    initials: "ZIP",
    greeting: "Halo, Saya",
    role: "Lulusan S1 Teknik Informatika • Universitas Wahid Hasyim",
    heroDescription:
      "Lulusan S1 Teknik Informatika Universitas Wahid Hasyim dengan minat di bidang teknologi informasi dan pengembangan aplikasi berbasis web. Berpengalaman merancang sistem informasi serta terbiasa bekerja secara individu maupun tim dengan analisis, pemecahan masalah, dan disiplin tinggi.",
    profileImage: "/images/profile-casual.jpg",
    profileImageAlt: "Foto profil kasual Zullvi Indra Pradana",
    aboutImage: "/images/profile-formal.jpg",
    aboutImageAlt: "Foto profil formal Zullvi Indra Pradana",
    educationBadge: "S1 Teknik Informatika • IPK 3.70/4.00",
    emailUrl: "mailto:zullviindra890@gmail.com",
    whatsappUrl: "https://wa.me/6283134016756",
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
      key: "webdev",
      title: "Web Development & Sistem Informasi",
      subtitle: "Merancang dan mengembangkan sistem informasi serta aplikasi berbasis web sesuai alur kerja pengguna.",
      items: [
        { name: "HTML & CSS", note: "Struktur & tampilan halaman web" },
        { name: "JavaScript", note: "Interaktivitas & logika aplikasi" },
        { name: "PHP", note: "Pengembangan aplikasi sisi server" },
        { name: "Laravel & CodeIgniter", note: "Framework pengembangan web" },
        { name: "Next.js", note: "Aplikasi web modern" },
        { name: "Node.js & Express.js", note: "Layanan backend & API" },
      ],
    },
    {
      key: "database",
      title: "Database",
      subtitle: "Pengelolaan basis data relasional untuk kebutuhan sistem informasi.",
      items: [
        { name: "MySQL", note: "Basis data relasional" },
        { name: "Supabase (PostgreSQL)", note: "Database & manajemen data modern" },
      ],
    },
    {
      key: "office",
      title: "Microsoft Office & Administrasi",
      subtitle: "Pengelolaan administrasi, pengolahan data, dan penyusunan laporan.",
      items: [
        { name: "Microsoft Word", note: "Penyusunan dokumen & laporan" },
        { name: "Microsoft Excel", note: "Pengelolaan & pengolahan data" },
        { name: "Microsoft PowerPoint", note: "Penyusunan materi presentasi" },
      ],
    },
    {
      key: "content",
      title: "Digital Content",
      subtitle: "Membuat, mengelola, dan mempublikasikan konten digital untuk komunikasi dan promosi kegiatan.",
      items: [
        { name: "Pengelolaan Konten Digital", note: "Komunikasi & media sosial" },
        { name: "Publikasi & Promosi Kegiatan", note: "Dukungan informasi & event" },
      ],
    },
    {
      key: "softskills",
      title: "Kemampuan Personal, Soft Skills & Bahasa",
      subtitle: "Etos kerja, komunikasi, dan bahasa pendukung kolaborasi di lingkungan profesional.",
      items: [
        { name: "Problem Solving", note: "Analisis & penyelesaian masalah" },
        { name: "Teamwork & Komunikasi", note: "Ramah, komunikatif & kolaboratif" },
        { name: "Disiplin & Manajemen Waktu", note: "Mengikuti prosedur kerja dengan baik" },
        { name: "Teliti, Jujur & Bertanggung Jawab", note: "Komitmen pada kualitas hasil" },
        { name: "English (Intermediate)", note: "Kemampuan bahasa Inggris" },
      ],
    },
  ],

  projects: [
    {
      id: "gadai-in",
      index: "01",
      title: "Sistem Informasi Monitoring Pegadaian Kendaraan (Gadai.in)",
      category: "Sistem Informasi Web",
      shortDescription:
        "Sistem informasi berbasis web untuk mengelola transaksi pegadaian kendaraan dan memantau jatuh tempo.",
      purpose:
        "Mengelola data pengguna, kendaraan, pengajuan gadai, transaksi, cicilan, serta memantau jatuh tempo secara terpusat.",
      fullDescription:
        "Sistem Informasi Monitoring Pegadaian Kendaraan berbasis web yang dirancang untuk mempermudah pengelolaan transaksi pegadaian kendaraan dan pemantauan kontrak jatuh tempo secara terstruktur.",
      technologies: ["Next.js", "Node.js", "Express.js", "Supabase (PostgreSQL)"],
      highlights: [
        "Mengelola data pengguna, kendaraan, dan pengajuan gadai.",
        "Pencatatan transaksi, cicilan, dan pemantauan jatuh tempo.",
        "Dibangun menggunakan Next.js, Node.js, Express.js, dan Supabase (PostgreSQL).",
      ],
      image: "/images/project-gadai-light.svg",
      imageAlt: "Pratinjau Sistem Informasi Monitoring Pegadaian Kendaraan Berbasis Web",
      demoUrl: "",
      repoUrl: "",
    },
    {
      id: "sistem-agenda-rapat",
      index: "02",
      title: "Website Sistem Agenda Rapat — BKD Provinsi Jawa Tengah",
      category: "Proyek Magang",
      shortDescription:
        "Website sistem agenda rapat yang dikembangkan untuk Badan Kepegawaian Daerah Provinsi Jawa Tengah (BKD JATENG).",
      purpose:
        "Membantu pengelolaan jadwal, agenda rapat, peserta, dan ruangan rapat agar koordinasi kegiatan di lingkungan BKD JATENG lebih tertata.",
      fullDescription:
        "Aplikasi web sistem agenda rapat yang dikembangkan selama kegiatan magang di Badan Kepegawaian Daerah Provinsi Jawa Tengah (BKD JATENG) untuk mendukung pencatatan dan penjadwalan agenda rapat.",
      technologies: ["CodeIgniter 3", "PHP", "MySQL"],
      highlights: [
        "Dikembangkan untuk kebutuhan BKD Provinsi Jawa Tengah (BKD JATENG).",
        "Pengelolaan agenda rapat, peserta, ruangan, dan jadwal rapat.",
        "Menggunakan arsitektur PHP, CodeIgniter 3, dan basis data MySQL.",
      ],
      image: "/images/project-agenda-light.svg",
      imageAlt: "Pratinjau Website Sistem Agenda Rapat BKD Provinsi Jawa Tengah",
      demoUrl: "",
      repoUrl: "",
    },
  ],

  education: [
    {
      institution: "Universitas Wahid Hasyim",
      program: "Teknik Informatika",
      degree: "S1 Teknik Informatika",
      gpa: "IPK 3.70 / 4.00",
      period: "2022 — 2026",
      location: "Kota Semarang, Jawa Tengah",
      statusNote:
        "Menyelesaikan studi S1 Teknik Informatika dengan fokus pada perancangan sistem informasi, pengembangan aplikasi berbasis web, serta analisis dan pemecahan masalah.",
      focusAreas: [
        "Sistem Informasi",
        "Pengembangan Aplikasi Web",
        "Basis Data",
        "Analisis & Pemecahan Masalah",
      ],
    },
  ],

  experience: [
    {
      id: "exp-bkd-jateng",
      category: "Magang",
      role: "Magang — Pengembangan Web & Bidang PPID",
      company: "Badan Kepegawaian Daerah Provinsi Jawa Tengah (BKD JATENG)",
      location: "Kota Semarang, Jawa Tengah",
      description:
        "Menjalani program magang dengan fokus pada pengembangan sistem informasi internal dan dukungan operasional pada bidang PPID.",
      responsibilities: [
        "Mengembangkan website sistem agenda rapat untuk BKD Provinsi Jawa Tengah.",
        "Membantu pekerjaan pada bidang PPID (Pejabat Pengelola Informasi dan Dokumentasi).",
      ],
    },
    {
      id: "exp-skyplay-fest",
      category: "Kepanitiaan",
      role: "Divisi Ticketing",
      company: "SKYPLAY FEST",
      description:
        "Bertanggung jawab atas operasional penjualan, distribusi, verifikasi tiket, serta pelayanan informasi peserta event.",
      responsibilities: [
        "Melakukan proses penjualan, distribusi, dan verifikasi tiket secara tertib untuk memastikan kelancaran akses peserta ke area event.",
        "Memberikan pelayanan dan informasi kepada peserta terkait pembelian, penukaran, serta ketentuan tiket dengan komunikatif dan responsif.",
        "Berkoordinasi dengan panitia dan divisi terkait dalam menangani kendala ticketing.",
      ],
    },
    {
      id: "exp-hmjtk-pkm",
      category: "Organisasi",
      role: "Divisi Acara",
      company: "Sosialisasi Program Kreatif Mahasiswa HMJTK",
      description:
        "Berperan dalam penyusunan rangkaian acara dan koordinasi teknis pelaksanaan kegiatan Sosialisasi PKM HMJTK.",
      responsibilities: [
        "Terlibat sebagai pelaksana dalam penyusunan dan pelaksanaan event.",
        "Membantu koordinasi teknis agar event berjalan sesuai rencana.",
      ],
    },
  ],

  contacts: [
    {
      id: "email",
      label: "Email",
      value: "zullviindra890@gmail.com",
      href: "mailto:zullviindra890@gmail.com",
      helperText: "Kirim pesan langsung untuk keperluan rekrutmen atau diskusi pekerjaan.",
    },
    {
      id: "whatsapp",
      label: "WhatsApp",
      value: "+62 831-3401-6756",
      href: "https://wa.me/6283134016756",
      helperText: "Hubungi langsung melalui WhatsApp untuk penjadwalan wawancara.",
    },
    {
      id: "location",
      label: "Domisili",
      value: "Mijen, Kota Semarang",
      href: "#contact",
      helperText: "Siap bekerja di wilayah Semarang maupun penempatan sesuai kebutuhan perusahaan.",
    },
  ],
};
