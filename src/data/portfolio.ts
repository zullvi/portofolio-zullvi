import type { Language } from "@/context/LanguageContext";
import type { PortfolioData } from "@/types/portfolio";

export const portfolioByLang: Record<Language, PortfolioData> = {
  id: {
    profile: {
      fullName: "Zullvi Indra Pradana",
      brandName: "zullvi indra pradana",
      greeting: "Halo Semua 👋, Saya",
      role: "Lulusan S1 Teknik Informatika • Universitas Wahid Hasyim",
      heroDescription:
        "Lulusan S1 Teknik Informatika Universitas Wahid Hasyim dengan minat di bidang teknologi informasi dan pengembangan aplikasi berbasis web. Berpengalaman merancang sistem informasi serta terbiasa bekerja secara individu maupun tim dengan analisis, pemecahan masalah, dan disiplin tinggi.",
      profileImage: "/images/profile-casual.jpg",
      profileImageAlt: "Foto profil kasual Zullvi Indra Pradana",
      aboutImage: "/images/profile-formal.jpg",
      aboutImageAlt: "Foto profil formal Zullvi Indra Pradana",
      educationLabel: "Pendidikan",
      educationBadge: "S1 Teknik Informatika • IPK 3.70/4.00",
      quickContactLabel: "Kontak Cepat",
      contactCta: "Hubungi Saya",
      portfolioCta: "Lihat Portfolio",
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
          description:
            "Tertarik pada pemanfaatan sistem digital dan pengelolaan data yang rapi.",
        },
        {
          key: "project",
          title: "Pengalaman Proyek",
          description:
            "Terbiasa mengerjakan proyek sistem informasi dan kolaborasi tim selama kuliah.",
        },
        {
          key: "goal",
          title: "Tujuan & Pengembangan Karier",
          description:
            "Siap berkontribusi secara profesional dan terus belajar di dunia kerja.",
        },
      ],
    },

    sections: {
      portfolio: {
        eyebrow: "Portfolio",
        title: "Proyek yang Pernah Dikerjakan",
        description:
          "Beberapa proyek sistem informasi dan aplikasi berbasis web yang saya kerjakan untuk melatih analisis kebutuhan, pengelolaan data, serta penyajian antarmuka yang rapi.",
        detailButton: "Detail Project",
        modalPurposeTitle: "Tujuan Pembuatan",
        modalFeaturesTitle: "Fitur Utama",
        modalTechTitle: "Teknologi yang Digunakan",
        modalNoDemo: "Demo online belum tersedia untuk proyek ini.",
        modalDemoButton: "Lihat Demo",
        modalRepoButton: "Repositori",
        modalCloseButton: "Tutup",
      },
      education: {
        eyebrow: "Pendidikan & Sertifikasi",
        title: "Riwayat Pendidikan & Sertifikasi AI",
        description:
          "Latar belakang akademik Teknik Informatika di Universitas Wahid Hasyim serta sertifikasi Artificial Intelligence.",
        programPrefix: "Program Studi",
      },
      experience: {
        eyebrow: "Pengalaman",
        title: "Pengalaman Magang, Organisasi & Kepanitiaan",
        description:
          "Pengalaman praktik kerja instansi serta keterlibatan aktif dalam kepanitiaan dan organisasi mahasiswa.",
      },
      skills: {
        eyebrow: "Keahlian",
        title: "Kemampuan Teknikal & Personal",
        description:
          "Keterampilan teknis, administrasi perkantoran, konten digital, bahasa, dan soft skills yang mendukung kinerja profesional.",
      },
      contact: {
        eyebrow: "Kontak",
        title: "Mari Terhubung",
        description:
          "Terbuka untuk peluang kerja maupun diskusi profesional. Silakan hubungi melalui kontak berikut atau kirim pesan langsung.",
        formTitle: "Kirim Pesan Cepat",
        formSubtitle:
          "Isi formulir berikut untuk membuka aplikasi email dengan pesan yang sudah terisi.",
        nameLabel: "Nama Lengkap",
        namePlaceholder: "Masukkan nama Anda",
        emailLabel: "Email",
        emailPlaceholder: "nama@perusahaan.com",
        messageLabel: "Pesan",
        messagePlaceholder: "Tuliskan keperluan atau pertanyaan Anda...",
        submitButton: "Kirim Pesan",
        submittedMessage: "Aplikasi email dibuka. Terima kasih telah menghubungi!",
        mailSubjectPrefix: "Pesan Portfolio dari",
      },
    },

    skills: [
      {
        key: "webdev",
        title: "Web Development & Sistem Informasi",
        subtitle:
          "Merancang dan mengembangkan sistem informasi serta aplikasi berbasis web sesuai alur kerja pengguna.",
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
        subtitle:
          "Membuat, mengelola, dan mempublikasikan konten digital untuk komunikasi dan promosi kegiatan.",
        items: [
          { name: "Pengelolaan Konten Digital", note: "Komunikasi & media sosial" },
          { name: "Publikasi & Promosi Kegiatan", note: "Dukungan informasi & event" },
        ],
      },
      {
        key: "softskills",
        title: "Kemampuan Personal, Soft Skills & Bahasa",
        subtitle:
          "Etos kerja, komunikasi, dan bahasa pendukung kolaborasi di lingkungan profesional.",
        items: [
          { name: "Problem Solving", note: "Analisis & penyelesaian masalah" },
          { name: "Teamwork & Komunikasi", note: "Ramah, komunikatif & kolaboratif" },
          {
            name: "Disiplin & Manajemen Waktu",
            note: "Mengikuti prosedur kerja dengan baik",
          },
          {
            name: "Teliti, Jujur & Bertanggung Jawab",
            note: "Komitmen pada kualitas hasil",
          },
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
        image: "/images/gadai-2-dashboard.png",
        imageAlt:
          "Tampilan Dashboard Monitoring & Early Warning Website Gadai.in",
        gallery: [
          {
            src: "/images/gadai-2-dashboard.png",
            label: "Dashboard & Early Warning",
            alt: "Tampilan Dashboard Monitoring & Early Warning Gadai.in",
          },
          {
            src: "/images/gadai-1-landing.jpg",
            label: "Halaman Utama",
            alt: "Tampilan Halaman Utama Website Gadai.in",
          },
          {
            src: "/images/gadai-3-pengajuan.png",
            label: "Pengajuan Masuk",
            alt: "Tampilan Halaman Pengajuan Masuk Gadai.in",
          },
          {
            src: "/images/gadai-4-transaksi.png",
            label: "Transaksi Gadai",
            alt: "Tampilan Halaman Transaksi Gadai Gadai.in",
          },
        ],
        demoUrl: "https://www.gadain.my.id/",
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

    certifications: [
      {
        id: "cert-huawei-ai",
        issuer: "Huawei ICT Academy",
        badge: "2026",
        title: "Artificial Intelligence Fundamental",
        description:
          "Mempelajari konsep dasar Artificial Intelligence, penerapan AI, serta prinsip teknologi yang mendukung pengembangan solusi berbasis AI.",
      },
      {
        id: "cert-oracle-ai-java",
        issuer: "Oracle Academy",
        badge: "Certified",
        title: "Artificial Intelligence with Machine Learning in Java",
        description:
          "Mempelajari konsep dan penerapan Machine Learning menggunakan bahasa pemrograman Java dalam pengembangan solusi kecerdasan buatan.",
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
        helperText:
          "Kirim pesan langsung untuk keperluan rekrutmen atau diskusi pekerjaan.",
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
        helperText:
          "Siap bekerja di wilayah Semarang maupun penempatan sesuai kebutuhan perusahaan.",
      },
    ],
  },

  en: {
    profile: {
      fullName: "Zullvi Indra Pradana",
      brandName: "zullvi.indra",
      greeting: "Hello Everyone 👋, I am",
      role: "B.Sc. in Informatics Engineering • Universitas Wahid Hasyim",
      heroDescription:
        "Informatics Engineering graduate from Universitas Wahid Hasyim with a strong interest in information technology and web-based application development. Experienced in designing information systems and accustomed to working independently or in teams with strong analytical, problem-solving, and disciplined work ethics.",
      profileImage: "/images/profile-casual.jpg",
      profileImageAlt: "Casual portrait of Zullvi Indra Pradana",
      aboutImage: "/images/profile-formal.jpg",
      aboutImageAlt: "Formal portrait of Zullvi Indra Pradana",
      educationLabel: "Education",
      educationBadge: "B.Sc. Informatics Engineering • GPA 3.70/4.00",
      quickContactLabel: "Quick Contact",
      contactCta: "Contact Me",
      portfolioCta: "View Portfolio",
      emailUrl: "mailto:zullviindra890@gmail.com",
      whatsappUrl: "https://wa.me/6283134016756",
    },

    navigation: [
      { id: "home", label: "Home", href: "#home" },
      { id: "about", label: "About Me", href: "#about" },
      { id: "portfolio", label: "Portfolio", href: "#portfolio" },
      { id: "pendidikan", label: "Education", href: "#pendidikan" },
      { id: "pengalaman", label: "Experience", href: "#pengalaman" },
      { id: "skills", label: "Skills", href: "#skills" },
      { id: "contact", label: "Contact", href: "#contact" },
    ],

    about: {
      eyebrow: "About Me",
      heading: "Get to Know Me Better",
      paragraphs: [
        "Hello, I am Zullvi Indra Pradana, an Informatics Engineering graduate from Universitas Wahid Hasyim. I am a detail-oriented, structured individual who enjoys learning new things related to the workplace and technology.",
        "My interest in information technology began with curiosity about how digital systems can simplify daily tasks, support data management, and improve workflow clarity within a team or organization.",
        "During my studies, I gained experience working on information system projects and collaborative assignments—from organizing requirements and structuring workflows to ensuring the final output is practical and reliable. These experiences trained me to communicate clearly and take responsibility for every task.",
        "Moving forward, I hope to join a professional environment where I can make meaningful contributions, sharpen my analytical and problem-solving abilities, and grow together with the company.",
      ],
      highlights: [
        {
          key: "education",
          title: "Educational Background",
          description:
            "Informatics Engineering graduate, Universitas Wahid Hasyim.",
        },
        {
          key: "interest",
          title: "Interest in IT",
          description:
            "Passionate about digital systems and well-structured data management.",
        },
        {
          key: "project",
          title: "Project Experience",
          description:
            "Experienced in building information systems and collaborating in teams during university.",
        },
        {
          key: "goal",
          title: "Career Goal & Growth",
          description:
            "Ready to contribute professionally and continue learning in the workplace.",
        },
      ],
    },

    sections: {
      portfolio: {
        eyebrow: "Portfolio",
        title: "Selected Projects",
        description:
          "Information systems and web-based applications I have worked on to practice requirement analysis, data management, and clean interface design.",
        detailButton: "Project Details",
        modalPurposeTitle: "Project Purpose",
        modalFeaturesTitle: "Key Features",
        modalTechTitle: "Technologies Used",
        modalNoDemo: "Online demo is not yet available for this project.",
        modalDemoButton: "Live Demo",
        modalRepoButton: "Repository",
        modalCloseButton: "Close",
      },
      education: {
        eyebrow: "Education & Certifications",
        title: "Education & AI Certifications",
        description:
          "Academic background in Informatics Engineering at Universitas Wahid Hasyim along with Artificial Intelligence certifications.",
        programPrefix: "Study Program:",
      },
      experience: {
        eyebrow: "Experience",
        title: "Internship, Organization & Committee Experience",
        description:
          "Practical internship experience in a government institution along with active participation in student organizations and event committees.",
      },
      skills: {
        eyebrow: "Skills",
        title: "Technical & Personal Competencies",
        description:
          "Technical capabilities, office administration, digital content, language proficiency, and soft skills supporting professional performance.",
      },
      contact: {
        eyebrow: "Contact",
        title: "Let's Connect",
        description:
          "Open to job opportunities and professional discussions. Feel free to reach out through the channels below or send a quick message.",
        formTitle: "Send a Quick Message",
        formSubtitle:
          "Fill out this form to open your email client with a pre-filled message.",
        nameLabel: "Full Name",
        namePlaceholder: "Enter your name",
        emailLabel: "Email",
        emailPlaceholder: "name@company.com",
        messageLabel: "Message",
        messagePlaceholder: "Write your inquiry or message...",
        submitButton: "Send Message",
        submittedMessage: "Email app opened. Thank you for reaching out!",
        mailSubjectPrefix: "Portfolio Message from",
      },
    },

    skills: [
      {
        key: "webdev",
        title: "Web Development & Information Systems",
        subtitle:
          "Designing and developing web-based information systems tailored to user workflows.",
        items: [
          { name: "HTML & CSS", note: "Web structure & responsive styling" },
          { name: "JavaScript", note: "Interactivity & application logic" },
          { name: "PHP", note: "Server-side web development" },
          { name: "Laravel & CodeIgniter", note: "Web development frameworks" },
          { name: "Next.js", note: "Modern web applications" },
          { name: "Node.js & Express.js", note: "Backend services & APIs" },
        ],
      },
      {
        key: "database",
        title: "Database",
        subtitle:
          "Managing relational databases for structured information systems.",
        items: [
          { name: "MySQL", note: "Relational database management" },
          { name: "Supabase (PostgreSQL)", note: "Modern PostgreSQL data platform" },
        ],
      },
      {
        key: "office",
        title: "Microsoft Office & Administration",
        subtitle:
          "Administrative management, data processing, and report preparation.",
        items: [
          { name: "Microsoft Word", note: "Document & report drafting" },
          { name: "Microsoft Excel", note: "Data management & processing" },
          { name: "Microsoft PowerPoint", note: "Presentation preparation" },
        ],
      },
      {
        key: "content",
        title: "Digital Content",
        subtitle:
          "Creating, managing, and publishing digital content for communication and event promotion.",
        items: [
          { name: "Digital Content Management", note: "Communication & social media" },
          { name: "Activity Publication & Promotion", note: "Event & information support" },
        ],
      },
      {
        key: "softskills",
        title: "Personal Skills, Soft Skills & Language",
        subtitle:
          "Work ethic, communication, and language skills supporting team collaboration.",
        items: [
          { name: "Problem Solving", note: "Analysis & solution finding" },
          { name: "Teamwork & Communication", note: "Friendly, communicative & collaborative" },
          {
            name: "Discipline & Time Management",
            note: "Following work procedures reliably",
          },
          {
            name: "Detail-Oriented, Honest & Responsible",
            note: "Committed to quality outcomes",
          },
          { name: "English (Intermediate)", note: "Working English proficiency" },
        ],
      },
    ],

    projects: [
      {
        id: "gadai-in",
        index: "01",
        title: "Vehicle Pawn Monitoring Information System (Gadai.in)",
        category: "Web Information System",
        shortDescription:
          "Web-based information system to manage vehicle pawn transactions and monitor due dates.",
        purpose:
          "Manage user data, vehicles, pawn applications, transactions, installments, and due date monitoring in a centralized system.",
        fullDescription:
          "A web-based Vehicle Pawn Monitoring Information System designed to streamline vehicle pawn transaction management and due date tracking in a structured workflow.",
        technologies: ["Next.js", "Node.js", "Express.js", "Supabase (PostgreSQL)"],
        highlights: [
          "Manages user records, vehicle data, and pawn applications.",
          "Tracks transactions, installments, and upcoming due dates.",
          "Built using Next.js, Node.js, Express.js, and Supabase (PostgreSQL).",
        ],
        image: "/images/gadai-2-dashboard.png",
        imageAlt: "Gadai.in Monitoring Dashboard & Early Warning Preview",
        gallery: [
          {
            src: "/images/gadai-2-dashboard.png",
            label: "Dashboard & Early Warning",
            alt: "Gadai.in Monitoring Dashboard & Early Warning",
          },
          {
            src: "/images/gadai-1-landing.jpg",
            label: "Landing Page",
            alt: "Gadai.in Landing Page",
          },
          {
            src: "/images/gadai-3-pengajuan.png",
            label: "Incoming Submissions",
            alt: "Gadai.in Incoming Submissions Page",
          },
          {
            src: "/images/gadai-4-transaksi.png",
            label: "Pawn Transactions",
            alt: "Gadai.in Pawn Transactions Page",
          },
        ],
        demoUrl: "https://www.gadain.my.id/",
        repoUrl: "",
      },
      {
        id: "sistem-agenda-rapat",
        index: "02",
        title: "Meeting Agenda Information System — BKD Central Java",
        category: "Internship Project",
        shortDescription:
          "Web-based meeting agenda system developed for Badan Kepegawaian Daerah Provinsi Jawa Tengah (BKD JATENG).",
        purpose:
          "Support structured management of meeting schedules, agendas, participants, and rooms within BKD JATENG.",
        fullDescription:
          "A web-based meeting agenda application developed during an internship at Badan Kepegawaian Daerah Provinsi Jawa Tengah (BKD JATENG) to organize meeting schedules and internal coordination.",
        technologies: ["CodeIgniter 3", "PHP", "MySQL"],
        highlights: [
          "Developed for Badan Kepegawaian Daerah Provinsi Jawa Tengah (BKD JATENG).",
          "Manages meeting agendas, participants, rooms, and schedules.",
          "Built with PHP, CodeIgniter 3, and MySQL database.",
        ],
        image: "/images/project-agenda-light.svg",
        imageAlt: "Preview of BKD Central Java Meeting Agenda System",
        demoUrl: "",
        repoUrl: "",
      },
    ],

    education: [
      {
        institution: "Universitas Wahid Hasyim",
        program: "Informatics Engineering",
        degree: "B.Sc. in Informatics Engineering",
        gpa: "GPA 3.70 / 4.00",
        period: "2022 — 2026",
        location: "Semarang City, Central Java",
        statusNote:
          "Completed Bachelor's studies in Informatics Engineering with a focus on information system design, web-based application development, and analytical problem solving.",
        focusAreas: [
          "Information Systems",
          "Web Application Development",
          "Databases",
          "Analysis & Problem Solving",
        ],
      },
    ],

    certifications: [
      {
        id: "cert-huawei-ai",
        issuer: "Huawei ICT Academy",
        badge: "2026",
        title: "Artificial Intelligence Fundamental",
        description:
          "Studied core Artificial Intelligence concepts, AI applications, and technological principles supporting AI-based solutions.",
      },
      {
        id: "cert-oracle-ai-java",
        issuer: "Oracle Academy",
        badge: "Certified",
        title: "Artificial Intelligence with Machine Learning in Java",
        description:
          "Learned Machine Learning concepts and implementation using the Java programming language to build artificial intelligence solutions.",
      },
    ],

    experience: [
      {
        id: "exp-bkd-jateng",
        category: "Internship",
        role: "Intern — Web Development & PPID Division",
        company: "Badan Kepegawaian Daerah Provinsi Jawa Tengah (BKD JATENG)",
        location: "Semarang City, Central Java",
        description:
          "Completed an internship focused on internal information system development and operational support in the PPID division.",
        responsibilities: [
          "Developed a web-based meeting agenda system for BKD Provinsi Jawa Tengah.",
          "Assisted operational tasks in the PPID (Public Information and Documentation Officer) division.",
        ],
      },
      {
        id: "exp-skyplay-fest",
        category: "Committee",
        role: "Ticketing Division",
        company: "SKYPLAY FEST",
        description:
          "Handled ticket sales, distribution, verification, and participant information services during the event.",
        responsibilities: [
          "Managed ticket sales, distribution, and verification in an orderly manner to ensure smooth participant entry.",
          "Provided clear and responsive information to attendees regarding ticket purchases, exchanges, and rules.",
          "Coordinated with committee members and related divisions to resolve ticketing issues.",
        ],
      },
      {
        id: "exp-hmjtk-pkm",
        category: "Organization",
        role: "Event Division",
        company: "Socialization of Student Creativity Program (PKM) — HMJTK",
        description:
          "Contributed to event planning and technical coordination for the HMJTK PKM Socialization program.",
        responsibilities: [
          "Involved as an organizer in planning and executing the event.",
          "Assisted technical coordination to ensure the event ran according to schedule.",
        ],
      },
    ],

    contacts: [
      {
        id: "email",
        label: "Email",
        value: "zullviindra890@gmail.com",
        href: "mailto:zullviindra890@gmail.com",
        helperText:
          "Send a direct message for recruitment inquiries or job discussions.",
      },
      {
        id: "whatsapp",
        label: "WhatsApp",
        value: "+62 831-3401-6756",
        href: "https://wa.me/6283134016756",
        helperText: "Reach out directly via WhatsApp for interview scheduling.",
      },
      {
        id: "location",
        label: "Location",
        value: "Mijen, Semarang City",
        href: "#contact",
        helperText:
          "Available for roles in Semarang or relocation according to company needs.",
      },
    ],
  },
};
