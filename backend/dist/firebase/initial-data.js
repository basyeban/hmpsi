"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.INITIAL_DATABASE = void 0;
exports.INITIAL_DATABASE = {
    organization: {
        profile: {
            name: "HMPSI Digital",
            fullName: "Himpunan Mahasiswa Program Studi Sistem Informasi",
            acronym: "HMPSI",
            faculty: "Fakultas Ilmu Komputer",
            university: "Universitas Duta Bangsa",
            studyProgram: "Sistem Informasi",
            establishedYear: 2018,
            email: "hmpsi.official@campus.ac.id",
            phone: "+62 821-3456-7890",
            address: "Gedung Student Center Lt. 3, Kampus Terpadu, Jl. Bhayangkara No. 55",
            description: "HMPSI adalah organisasi kemahasiswaan tingkat program studi yang menaungi seluruh mahasiswa Sistem Informasi. Menjadi wadah aspirasi, eksplorasi keilmuan teknologi informasi, kepemimpinan, dan pengabdian masyarakat.",
            logoUrl: "/images/hmpsi-logo.svg",
            bannerUrl: "/images/hero-banner.jpg",
            isPublished: true,
            updatedAt: "2026-11-20T10:00:00Z"
        },
        social_media: {
            instagram: "https://instagram.com/hmpsi.official",
            linkedin: "https://linkedin.com/company/hmpsi-udb",
            youtube: "https://youtube.com/@hmpsiofficial",
            github: "https://github.com/hmpsi-org"
        },
        contact: {
            location: "Solo, Jawa Tengah",
            consultationHours: "Senin - Jumat, 09.00 - 16.00 WIB"
        }
    },
    periods: {
        "2026-2027": {
            id: "2026-2027",
            name: "2026/2027",
            cabinetName: "Kabinet Sinergi Progresif",
            leader: "Fajar Pratama",
            viceLeader: "Anisa Rahmawati",
            status: "active",
            vision: "Menjadi ruang pengembangan mahasiswa Sistem Informasi yang progresif, kolaboratif, inovatif, dan berdaya saing tinggi dalam ekosistem teknologi digital nasional.",
            missions: [
                "Mengembangkan potensi akademik dan praktis mahasiswa melalui pelatihan teknologi masa kini.",
                "Membangun kolaborasi erat antara mahasiswa, dosen, alumni, serta pelaku industri digital.",
                "Mendorong kontribusi nyata mahasiswa Sistem Informasi melalui riset terapan dan pengabdian masyarakat.",
                "Mewujudkan tata kelola organisasi yang transparan, adaptif, berbasis digital, dan berintegritas."
            ],
            startDate: "2026-01-01",
            endDate: "2026-12-31",
            createdAt: "2026-01-05T08:00:00Z"
        },
        "2025-2026": {
            id: "2025-2026",
            name: "2025/2026",
            cabinetName: "Kabinet Karya Nyata",
            leader: "Rizky Firmansyah",
            viceLeader: "Devi Anggita",
            status: "archived",
            vision: "Mewujudkan himpunan mahasiswa yang solid, berprestasi, dan berkontribusi nyata bagi almamater.",
            missions: [
                "Meningkatkan solidaritas internal pengurus dan anggota.",
                "Mengadakan pelatihan sertifikasi dan kompetisi bidang IT.",
                "Meningkatkan jejaring kerjasama dengan organisasi eksternal."
            ],
            startDate: "2025-01-01",
            endDate: "2025-12-31",
            createdAt: "2025-01-05T08:00:00Z"
        }
    },
    structures: {
        "str-01": {
            id: "str-01",
            name: "Fajar Pratama",
            nim: "220101001",
            position: "Ketua Umum",
            division: "BPH (Badan Pengurus Harian)",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Memimpin jalannya organisasi, menetapkan kebijakan strategis, dan mewakili HMPSI dalam forum internal maupun eksternal.",
            contact: "fajar.pratama@student.campus.ac.id",
            order: 1,
            isActive: true
        },
        "str-02": {
            id: "str-02",
            name: "Anisa Rahmawati",
            nim: "220101015",
            position: "Wakil Ketua Umum",
            division: "BPH (Badan Pengurus Harian)",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Mendampingi Ketua Umum, mengoordinasikan kinerja lintas divisi, dan memimpin evaluasi bulanan kabinet.",
            contact: "anisa.rahma@student.campus.ac.id",
            order: 2,
            isActive: true
        },
        "str-03": {
            id: "str-03",
            name: "Dinda Larasati",
            nim: "220101024",
            position: "Sekretaris 1",
            division: "Sekretariat",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Mengelola administrasi persuratan resmi, penomoran surat, notulensi rapat pleno, dan arsip dokumen organisasi.",
            contact: "dinda.sekretaris@student.campus.ac.id",
            order: 3,
            isActive: true
        },
        "str-04": {
            id: "str-04",
            name: "Dimas Arya",
            nim: "230101005",
            position: "Sekretaris 2",
            division: "Sekretariat",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Mengelola operasional presensi digital kegiatan, inventarisasi formulir, dan rekapitulasi kehadiran pengurus.",
            contact: "dimas.arya@student.campus.ac.id",
            order: 4,
            isActive: true
        },
        "str-05": {
            id: "str-05",
            name: "Nabila Putri",
            nim: "220101032",
            position: "Bendahara 1",
            division: "Kebendaharaan",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Mengelola kas umum, menyusun anggaran operasional tahunan, verifikasi kuitansi dan transaksi pengeluaran proker.",
            contact: "nabila.keuangan@student.campus.ac.id",
            order: 5,
            isActive: true
        },
        "str-06": {
            id: "str-06",
            name: "Rian Setiawan",
            nim: "230101018",
            position: "Bendahara 2",
            division: "Kebendaharaan",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Pencatatan iuran kas rutin anggota, pembukuan bukti pembayaran digital, dan monitoring kas harian.",
            contact: "rian.bendahara@student.campus.ac.id",
            order: 6,
            isActive: true
        },
        "str-07": {
            id: "str-07",
            name: "Siti Nurhaliza",
            nim: "220101045",
            position: "Kepala Divisi PSDM",
            division: "PSDM",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Mengorkestrasi kaderisasi, upgrading kepengurusan, malam keakraban, dan pembinaan soft skills mahasiswa SI.",
            contact: "siti.psdm@student.campus.ac.id",
            order: 7,
            isActive: true
        },
        "str-08": {
            id: "str-08",
            name: "Reza Maulana",
            nim: "230101021",
            position: "Sekretaris Divisi PSDM",
            division: "PSDM",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Administrasi penilaian keaktifan pengurus dan dokumentasi modul kaderisasi.",
            order: 8,
            isActive: true
        },
        "str-09": {
            id: "str-09",
            name: "Citra Dewi",
            nim: "230101025",
            position: "Bendahara Divisi PSDM",
            division: "PSDM",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Pengelolaan keuangan internal kegiatan upgrading dan makrab himpunan.",
            order: 9,
            isActive: true
        },
        "str-10": {
            id: "str-10",
            name: "Bayu Aji",
            nim: "240101002",
            position: "Staf Kaderisasi",
            division: "PSDM",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Fasilitator orientasi mahasiswa baru dan mentoring keorganisasian.",
            order: 10,
            isActive: true
        },
        "str-11": {
            id: "str-11",
            name: "Tiara Anggraeni",
            nim: "240101009",
            position: "Staf Kaderisasi",
            division: "PSDM",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Pendampingan study buddy dan konseling sebaya mahasiswa SI.",
            order: 11,
            isActive: true
        },
        "str-12": {
            id: "str-12",
            name: "Arif Kurniawan",
            nim: "240101014",
            position: "Staf Pengembangan Bakat",
            division: "PSDM",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Pengembangan minat olahraga dan kompetisi non-akademik.",
            order: 12,
            isActive: true
        },
        "str-13": {
            id: "str-13",
            name: "Laras Wulandari",
            nim: "240101019",
            position: "Staf Keakraban Internal",
            division: "PSDM",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Pelaksana gathering bulanan pengurus dan peringatan hari lahir HMPSI.",
            order: 13,
            isActive: true
        },
        "str-14": {
            id: "str-14",
            name: "Galih Pratomo",
            nim: "240101026",
            position: "Staf Keakraban Internal",
            division: "PSDM",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Logistik dan pendampingan lapangan kegiatan outdoor himpunan.",
            order: 14,
            isActive: true
        },
        "str-15": {
            id: "str-15",
            name: "Maya Anggraini",
            nim: "220101055",
            position: "Kepala Divisi Humas",
            division: "Humas",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Membangun kemitraan strategis dengan industri IT, sponsor, ormawa kampus, dan jejaring alumni.",
            contact: "maya.humas@student.campus.ac.id",
            order: 15,
            isActive: true
        },
        "str-16": {
            id: "str-16",
            name: "Iqbal Ramadhan",
            nim: "230101033",
            position: "Sekretaris Divisi Humas",
            division: "Humas",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Pengarsipan database mitra, proposal sponsorship, dan korespondensi eksternal.",
            order: 16,
            isActive: true
        },
        "str-17": {
            id: "str-17",
            name: "Putri Amanda",
            nim: "230101038",
            position: "Bendahara Divisi Humas",
            division: "Humas",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Penganggaran dan pelaporan dana kemitraan serta merchandise hubungan luar.",
            order: 17,
            isActive: true
        },
        "str-18": {
            id: "str-18",
            name: "Dedi Saputra",
            nim: "240101031",
            position: "Staf Hubungan Eksternal",
            division: "Humas",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Liaison Officer (LO) delegasi lomba dan kunjungan studi ormawa luar kota.",
            order: 18,
            isActive: true
        },
        "str-19": {
            id: "str-19",
            name: "Salma Fauziyah",
            nim: "240101035",
            position: "Staf Hubungan Alumni",
            division: "Humas",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Penyusunan database alumni Sistem Informasi dan forum bincang karir.",
            order: 19,
            isActive: true
        },
        "str-20": {
            id: "str-20",
            name: "Ilham Firdaus",
            nim: "240101042",
            position: "Staf Kemitraan Sponsorship",
            division: "Humas",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Presentasi paket sponsor event nasional dan media partnership.",
            order: 20,
            isActive: true
        },
        "str-21": {
            id: "str-21",
            name: "Gita Permatasari",
            nim: "240101048",
            position: "Staf Pengabdian Masyarakat",
            division: "Humas",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Koordinasi lapangan program desa binaan dan digitalisasi UMKM.",
            order: 21,
            isActive: true
        },
        "str-22": {
            id: "str-22",
            name: "Rizky Ananda",
            nim: "240101053",
            position: "Staf Pengabdian Masyarakat",
            division: "Humas",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Penyusunan modul pelatihan literasi digital untuk masyarakat umum.",
            order: 22,
            isActive: true
        },
        "str-23": {
            id: "str-23",
            name: "Farhan Ramadhan",
            nim: "220101050",
            position: "Kepala Divisi Infokom",
            division: "Infokom",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Pengawasan media sosial resmi, website publik, live streaming, branding visual, dan siaran pers.",
            contact: "farhan.infokom@student.campus.ac.id",
            order: 23,
            isActive: true
        },
        "str-24": {
            id: "str-24",
            name: "Ahmad Zaki",
            nim: "230101041",
            position: "Sekretaris Divisi Infokom",
            division: "Infokom",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Pengelolaan kalender editorial media sosial dan arsip aset visual digital.",
            order: 24,
            isActive: true
        },
        "str-25": {
            id: "str-25",
            name: "Nadya Safira",
            nim: "230101047",
            position: "Bendahara Divisi Infokom",
            division: "Infokom",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Penganggaran langganan tools desain, hosting, dan aset multimedia.",
            order: 25,
            isActive: true
        },
        "str-26": {
            id: "str-26",
            name: "Bima Arya",
            nim: "240101057",
            position: "Staf Desain Grafis",
            division: "Infokom",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Pembuatan poster kegiatan, feed Instagram, banner cetak, dan virtual background.",
            order: 26,
            isActive: true
        },
        "str-27": {
            id: "str-27",
            name: "Aulia Nur",
            nim: "240101062",
            position: "Staf Desain Grafis",
            division: "Infokom",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Penyusunan visual brand guideline dan infografis riset sistem informasi.",
            order: 27,
            isActive: true
        },
        "str-28": {
            id: "str-28",
            name: "Fandi Hermawan",
            nim: "240101068",
            position: "Staf Dokumentasi & Fotografi",
            division: "Infokom",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Liputan fotografi acara offline, kurasi foto galeri, dan dokumentasi rapat.",
            order: 28,
            isActive: true
        },
        "str-29": {
            id: "str-29",
            name: "Dini Oktavia",
            nim: "240101074",
            position: "Staf Videografi & Editing",
            division: "Infokom",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Produksi konten video Reels, TikTok, aftermovie seminar, dan podcast himpunan.",
            order: 29,
            isActive: true
        },
        "str-30": {
            id: "str-30",
            name: "Yogi Pratama",
            nim: "240101079",
            position: "Staf Web & Sistem",
            division: "Infokom",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Pemeliharaan teknis portal web, deploy update konten, dan monitoring server.",
            order: 30,
            isActive: true
        },
        "str-31": {
            id: "str-31",
            name: "Bagas Wicaksono",
            nim: "220101040",
            position: "Kepala Divisi Litbang",
            division: "Litbang",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Penyelenggaraan riset terapan, study club software engineering, seminar teknologi nasional, dan evaluasi KPI organisasi.",
            contact: "bagas.litbang@student.campus.ac.id",
            order: 31,
            isActive: true
        },
        "str-32": {
            id: "str-32",
            name: "Hendra Wijaya",
            nim: "230101052",
            position: "Sekretaris Divisi Litbang",
            division: "Litbang",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Penyusunan instrumen kuesioner evaluasi program kerja dan notulensi riset.",
            order: 32,
            isActive: true
        },
        "str-33": {
            id: "str-33",
            name: "Vina Melati",
            nim: "230101058",
            position: "Bendahara Divisi Litbang",
            division: "Litbang",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Pengelolaan pendanaan study club dan pengadaan sertifikat kompetisi.",
            order: 33,
            isActive: true
        },
        "str-34": {
            id: "str-34",
            name: "Fikri Haikal",
            nim: "240101083",
            position: "Staf Riset Teknologi",
            division: "Litbang",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Kajian tren kecerdasan buatan, cloud computing, dan kurikulum praktis industri.",
            order: 34,
            isActive: true
        },
        "str-35": {
            id: "str-35",
            name: "Rani Puspitasari",
            nim: "240101088",
            position: "Staf Riset Teknologi",
            division: "Litbang",
            photoUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Pengumpulan data aspirasi akademik mahasiswa dan analisis kepuasan proker.",
            order: 35,
            isActive: true
        },
        "str-36": {
            id: "str-36",
            name: "Doni Prasetyo",
            nim: "240101094",
            position: "Staf Study Club Coding",
            division: "Litbang",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Mentor kelas praktikum Next.js, basis data, dan rekayasa web bagi anggota.",
            order: 36,
            isActive: true
        },
        "str-37": {
            id: "str-37",
            name: "Mega Utami",
            nim: "240101099",
            position: "Staf Study Club UI/UX",
            division: "Litbang",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Instruktur pelatihan prototyping Figma dan design system bagi mahasiswa baru.",
            order: 37,
            isActive: true
        },
        "str-38": {
            id: "str-38",
            name: "Panji Gumilang",
            nim: "240101105",
            position: "Staf Kompetisi Akademik",
            division: "Litbang",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Pendampingan tim kontingen lomba Gemastik, PKM, dan hackathon nasional.",
            order: 38,
            isActive: true
        },
        "str-39": {
            id: "str-39",
            name: "Siska Wardani",
            nim: "240101112",
            position: "Staf Kompetisi Akademik",
            division: "Litbang",
            periodId: "2026-2027",
            photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80",
            jobDescription: "Penyusunan bank soal latihan logika pemrograman dan bootcamp sertifikasi.",
            order: 39,
            isActive: true
        }
    },
    programs: {
        "prog-01": {
            id: "prog-01",
            name: "SI-FEST 2026: Information Systems National Conference & Tech Expo",
            description: "Seminar nasional teknologi kecerdasan buatan, UI/UX exhibition, dan kompetisi ide bisnis digital tingkat universitas se-Indonesia.",
            purpose: "Memperluas wawasan inovasi digital mahasiswa dan memamerkan karya solusi teknologi sistem informasi terapan.",
            division: "Litbang",
            personInCharge: "Bagas Wicaksono & Tim",
            periodId: "2026-2027",
            startDate: "2026-08-15",
            endDate: "2026-08-17",
            location: "Auditorium Utama & Online Streaming",
            posterUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
            status: "Berlangsung",
            progressPercent: 65,
            isPublic: true,
            documentationNotes: "Proposal sponsor telah disetujui 3 mitra industri; pendaftaran peserta gelombang 1 sedang berlangsung."
        },
        "prog-02": {
            id: "prog-02",
            name: "SI Mengabdi: Digitalisasi UMKM Desa Binaan",
            description: "Program pengabdian masyarakat untuk memberikan pendampingan transformasi digital, pembuatan website katalog produk, dan pencatatan kas digital untuk 30 UMKM binaan.",
            purpose: "Mengimplementasikan keilmuan sistem informasi demi kemaslahatan masyarakat ekonomi mikro.",
            division: "Humas",
            personInCharge: "Maya Anggraini",
            periodId: "2026-2027",
            startDate: "2026-09-05",
            endDate: "2026-09-12",
            location: "Kecamatan Karangpandan, Jawa Tengah",
            posterUrl: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800&auto=format&fit=crop&q=80",
            status: "Direncanakan",
            progressPercent: 30,
            isPublic: true,
            documentationNotes: "Surat perizinan desa sedang diproses oleh divisi sekretariat."
        },
        "prog-03": {
            id: "prog-03",
            name: "Study Club: Fullstack Next.js & AI Agent Development",
            description: "Kelas intensif mingguan selama 8 pertemuan untuk mahasiswa angkatan 2023 - 2025 dengan fokus pembuatan aplikasi web modern dan integrasi LLM.",
            purpose: "Meningkatkan skill teknis coding mahasiswa menghadapi kebutuhan industri rekayasa perangkat lunak.",
            division: "Litbang",
            personInCharge: "Farhan Ramadhan",
            periodId: "2026-2027",
            startDate: "2026-03-10",
            endDate: "2026-05-15",
            location: "Laboratorium Komputer 302",
            posterUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&auto=format&fit=crop&q=80",
            status: "Selesai",
            progressPercent: 100,
            isPublic: true,
            documentationNotes: "Telah selesai dengan kelulusan 42 peserta dan 8 prototipe aplikasi mahasiswa."
        },
        "prog-04": {
            id: "prog-04",
            name: "Upgrading & Malam Keakraban Pengurus (Makrab 2026)",
            description: "Kegiatan internal pengembangan soft skills kepemimpinan, evaluasi semester pertama, dan team building seluruh jajaran kabinet.",
            purpose: "Mempererat solidaritas dan menyelaraskan target program kerja semester kedua.",
            division: "PSDM",
            personInCharge: "Siti Nurhaliza",
            periodId: "2026-2027",
            startDate: "2026-04-24",
            endDate: "2026-04-26",
            location: "Villa Tawangmangu Asri",
            posterUrl: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&auto=format&fit=crop&q=80",
            status: "Selesai",
            progressPercent: 100,
            isPublic: false,
            documentationNotes: "Dokumentasi foto dan video telah diarsipkan di galeri internal."
        }
    },
    events: {
        "evt-01": {
            id: "evt-01",
            title: "Opening Ceremony SI-FEST & Keynote Session",
            category: "Seminar",
            startDate: "2026-08-15T08:30:00+07:00",
            endDate: "2026-08-15T12:00:00+07:00",
            location: "Auditorium Kampus Lt. 4",
            division: "Litbang",
            description: "Pembukaan rangkaian festival tahunan Sistem Informasi dan seminar tren kecerdasan buatan di dunia kerja.",
            programId: "prog-01",
            isPublic: true,
            status: "Mendatang",
            posterUrl: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80"
        },
        "evt-02": {
            id: "evt-02",
            title: "Workshop UI/UX Design System with Figma",
            category: "Workshop",
            startDate: "2026-08-16T09:00:00+07:00",
            endDate: "2026-08-16T15:30:00+07:00",
            location: "Lab Komputer 3 & Online Google Meet",
            division: "Infokom",
            description: "Praktik langsung mendesain komponen antarmuka yang konsisten dan scalable bersama praktisi alumni.",
            programId: "prog-01",
            isPublic: true,
            status: "Mendatang",
            posterUrl: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&auto=format&fit=crop&q=80"
        },
        "evt-03": {
            id: "evt-03",
            title: "Rapat Pleno Koordinasi Mid-Year 2026",
            category: "Internal",
            startDate: "2026-07-28T19:00:00+07:00",
            endDate: "2026-07-28T21:30:00+07:00",
            location: "Ruang Sekretariat HMPSI",
            division: "BPH",
            description: "Evaluasi capaian KPI divisi dan persiapan pembukaan pendaftaran SI Mengabdi.",
            isPublic: false,
            status: "Selesai"
        },
        "evt-04": {
            id: "evt-04",
            title: "Pelepasan Tim Relawan SI Mengabdi",
            category: "Pengabdian",
            startDate: "2026-09-05T07:30:00+07:00",
            endDate: "2026-09-05T09:00:00+07:00",
            location: "Halaman Rektorat",
            division: "Humas",
            description: "Upacara pelepasan mahasiswa dan penyerahan simbolis perangkat pendukung untuk UMKM binaan.",
            programId: "prog-02",
            isPublic: true,
            status: "Mendatang"
        }
    },
    gallery: {
        "gal-01": {
            id: "gal-01",
            title: "Pelantikan Pengurus Kabinet Sinergi Progresif",
            album: "Pelantikan & Raker",
            description: "Prosesi serah terima jabatan dari pengurus periode 2025/2026 kepada pengurus periode 2026/2027.",
            date: "2026-01-10",
            category: "Internal",
            periodId: "2026-2027",
            imageUrl: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1000&auto=format&fit=crop&q=80",
            status: "Published",
            isPublic: true
        },
        "gal-02": {
            id: "gal-02",
            title: "Workshop UI/UX & Web Development Bersama Praktisi",
            album: "Akademik & Pelatihan",
            description: "Antusiasme mahasiswa Sistem Informasi mengikuti sesi live code Next.js dan Tailwind CSS.",
            date: "2026-03-22",
            category: "Workshop",
            periodId: "2026-2027",
            imageUrl: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?w=1000&auto=format&fit=crop&q=80",
            status: "Published",
            isPublic: true
        },
        "gal-03": {
            id: "gal-03",
            title: "Pengabdian Masyarakat di Sentra UMKM",
            album: "Pengabdian",
            description: "Mahasiswa HMPSI memberikan pendampingan pendaftaran Google Bisnis dan platform e-commerce.",
            date: "2026-05-18",
            category: "Pengabdian",
            periodId: "2026-2027",
            imageUrl: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1000&auto=format&fit=crop&q=80",
            status: "Published",
            isPublic: true
        },
        "gal-04": {
            id: "gal-04",
            title: "Team Building & Outbound Malam Keakraban",
            album: "Internal",
            description: "Sesi permainan kolaboratif guna mempererat kekompakan antardivisi pengurus HMPSI.",
            date: "2026-04-25",
            category: "Internal",
            periodId: "2026-2027",
            imageUrl: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1000&auto=format&fit=crop&q=80",
            status: "Published",
            isPublic: true
        }
    },
    correspondence: {
        incoming: {
            "inc-01": {
                id: "inc-01",
                letterNumber: "042/BEM-FIKOM/EXT/VI/2026",
                sender: "BEM Fakultas Ilmu Komputer",
                letterDate: "2026-06-12",
                receivedDate: "2026-06-13",
                subject: "Undangan Rapat Koordinasi Pekan Olahraga & Seni Mahasiswa",
                destination: "Ketua & Sekretaris HMPSI",
                category: "Undangan",
                fileUrl: "/documents/surat-masuk-042.pdf",
                status: "Selesai",
                notes: "Dihadiri oleh Anisa Rahmawati (Wakil Ketua Umum) pada 15 Juni 2026."
            },
            "inc-02": {
                id: "inc-02",
                letterNumber: "118/KEMAHASISWAAN/UDB/VII/2026",
                sender: "Biro Kemahasiswaan & Alumni UDB",
                letterDate: "2026-07-02",
                receivedDate: "2026-07-03",
                subject: "Surat Edaran Pengajuan Proposal Hibah Ormawa Semester Genap",
                destination: "Pengurus HMPSI",
                category: "Pemberitahuan",
                fileUrl: "/documents/surat-masuk-118.pdf",
                status: "Diproses",
                notes: "Draft proposal SI-FEST telah diserahkan dan menunggu pencairan termin 1."
            }
        },
        outgoing: {
            "out-01": {
                id: "out-01",
                letterNumber: "015/HMPSI/FIKOM/UDB/XI/2026",
                date: "2026-11-04",
                recipient: "Ketua Program Studi Sistem Informasi",
                subject: "Permohonan Peminjaman Laboratorium Komputer untuk Study Club",
                personInCharge: "Dinda Larasati (Sekretaris)",
                template: "Permohonan",
                fileUrl: "/documents/surat-keluar-015.pdf",
                status: "Terkirim",
                notes: "Telah disetujui Kaprodi dan diteruskan ke bagian sarpras."
            },
            "out-02": {
                id: "out-02",
                letterNumber: "016/HMPSI/FIKOM/UDB/XI/2026",
                date: "2026-11-10",
                recipient: "CEO PT Solusi Teknologi Nusantara",
                subject: "Permohonan Kerjasama Sponsorship SI-FEST 2026",
                personInCharge: "Maya Anggraini (Humas)",
                template: "Kerja sama",
                fileUrl: "/documents/surat-keluar-016.pdf",
                status: "Terkirim",
                notes: "Paket sponsorship Platinum ditawarkan."
            }
        }
    },
    attendance_sessions: {
        "att-sess-01": {
            id: "att-sess-01",
            title: "Presensi Rapat Evaluasi Proker SI-FEST",
            eventName: "Rapat Pleno HMPSI",
            date: "2026-11-20",
            startTime: "19:00",
            endTime: "21:30",
            location: "Ruang Rapat 2 SC & Hybrid",
            qrToken: "HMPSI-ATT-982143",
            isActive: true,
            totalAttendees: 4,
            createdAt: "2026-11-20T18:45:00Z"
        },
        "att-sess-02": {
            id: "att-sess-02",
            title: "Presensi Workshop UI/UX Pertemuan 1",
            eventName: "Study Club UI/UX",
            date: "2026-11-12",
            startTime: "13:30",
            endTime: "16:00",
            location: "Lab Komputer 302",
            qrToken: "HMPSI-ATT-774120",
            isActive: false,
            totalAttendees: 0,
            createdAt: "2026-11-12T13:00:00Z"
        }
    },
    attendance: {
        "rec-01": {
            id: "rec-01",
            sessionId: "att-sess-01",
            studentName: "Fajar Pratama",
            nim: "220101001",
            status: "Hadir",
            timestamp: "2026-11-20T19:05:12Z",
            notes: "Tepat waktu"
        },
        "rec-02": {
            id: "rec-02",
            sessionId: "att-sess-01",
            studentName: "Anisa Rahmawati",
            nim: "220101015",
            status: "Hadir",
            timestamp: "2026-11-20T19:07:44Z",
            notes: "Tepat waktu"
        },
        "rec-03": {
            id: "rec-03",
            sessionId: "att-sess-01",
            studentName: "Dinda Larasati",
            nim: "220101024",
            status: "Hadir",
            timestamp: "2026-11-20T19:02:10Z",
            notes: "Tepat waktu"
        },
        "rec-04": {
            id: "rec-04",
            sessionId: "att-sess-01",
            studentName: "Farhan Ramadhan",
            nim: "220101050",
            status: "Izin",
            timestamp: "2026-11-20T19:10:00Z",
            notes: "Gladi bersih seminar kampus"
        }
    },
    meetings: {
        "meet-01": {
            id: "meet-01",
            meetingName: "Rapat Koordinasi Persiapan SI-FEST 2026",
            date: "2026-11-18",
            time: "19:30 - 21:30 WIB",
            attendeesCount: 22,
            agenda: "Finalisasi rundown pembicara seminar, review venue, dan alokasi konsumsi.",
            notes: "Divisi acara telah mengonfirmasi 2 keynote speaker. Divisi humas telah mendapatkan persetujuan media partner kampus.",
            decisions: "1. Biaya pendaftaran early bird ditetapkan Rp 25.000. 2. Peminjaman sound system auditorium diserahkan ke perlengkapan maksimal H-7.",
            followUp: "Dinda membuat surat izin auditorium ke bagian Umum paling lambat Jumat.",
            fileUrl: "/documents/notulensi-meet-01.pdf"
        }
    },
    finance: {
        balances: {
            initialBalance: 5000000,
            totalIncome: 18450000,
            totalExpense: 11200000,
            currentBalance: 12250000,
            lastUpdated: "2026-11-22T14:30:00Z"
        },
        categories: {
            income: ["Iuran Anggota", "Dana Organisasi / Kampus", "Sponsor", "Donasi & Alumni", "Pendaftaran Acara", "Lainnya"],
            expense: ["Program Kerja", "Konsumsi", "Transportasi & Logistik", "Perlengkapan / ATK", "Publikasi & Dokumentasi", "Administrasi", "Lainnya"]
        },
        transactions: {
            "tx-01": {
                id: "tx-01",
                date: "2026-10-05",
                type: "INCOME",
                category: "Dana Organisasi / Kampus",
                amount: 8000000,
                description: "Pencairan dana pembinaan organisasi kemahasiswaan termin I dari Rektorat",
                programId: null,
                proofUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80",
                createdBy: "Nabila Putri (Bendahara 1)",
                status: "ACTIVE",
                timestamp: "2026-10-05T10:15:00Z"
            },
            "tx-02": {
                id: "tx-02",
                date: "2026-10-18",
                type: "INCOME",
                category: "Iuran Anggota",
                amount: 2450000,
                description: "Iuran kas pengurus HMPSI periode September - Oktober 2026",
                programId: null,
                proofUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80",
                createdBy: "Rian Setiawan (Bendahara 2)",
                status: "ACTIVE",
                timestamp: "2026-10-18T16:20:00Z"
            },
            "tx-03": {
                id: "tx-03",
                date: "2026-11-02",
                type: "INCOME",
                category: "Sponsor",
                amount: 8000000,
                description: "Dana sponsorship kemitraan teknologi SI-FEST 2026 dari PT Solusi Nusantara",
                programId: "prog-01",
                proofUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80",
                createdBy: "Nabila Putri (Bendahara 1)",
                status: "ACTIVE",
                timestamp: "2026-11-02T11:45:00Z"
            },
            "tx-04": {
                id: "tx-04",
                date: "2026-11-08",
                type: "EXPENSE",
                category: "Perlengkapan / ATK",
                amount: 1450000,
                description: "Pembelian ATK, banner backdrop sekretariat, dan cap stempel resmi",
                programId: null,
                proofUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80",
                createdBy: "Nabila Putri (Bendahara 1)",
                status: "ACTIVE",
                timestamp: "2026-11-08T13:10:00Z"
            },
            "tx-05": {
                id: "tx-05",
                date: "2026-11-14",
                type: "EXPENSE",
                category: "Program Kerja",
                amount: 6500000,
                description: "DP Gedung Auditorium & Sewa Lighting untuk SI-FEST 2026",
                programId: "prog-01",
                proofUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80",
                createdBy: "Nabila Putri (Bendahara 1)",
                status: "ACTIVE",
                timestamp: "2026-11-14T09:30:00Z"
            },
            "tx-06": {
                id: "tx-06",
                date: "2026-11-20",
                type: "EXPENSE",
                category: "Konsumsi",
                amount: 3250000,
                description: "Konsumsi konsolidasi panitia 30 personil dan coffee break pemateri study club",
                programId: "prog-03",
                proofUrl: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80",
                createdBy: "Rian Setiawan (Bendahara 2)",
                status: "ACTIVE",
                timestamp: "2026-11-20T17:00:00Z"
            }
        }
    },
    archives: {
        "arc-01": {
            id: "arc-01",
            title: "AD/ART & Garis Besar Haluan Organisasi (GBHO) HMPSI",
            category: "Dokumen Kepengurusan",
            periodId: "2026-2027",
            fileUrl: "/documents/AD-ART-HMPSI-2026.pdf",
            uploadedBy: "Dinda Larasati",
            uploadedAt: "2026-01-15T10:00:00Z",
            fileSize: "2.4 MB"
        },
        "arc-02": {
            id: "arc-02",
            title: "Proposal Induk Kegiatan SI-FEST 2026",
            category: "Proposal",
            periodId: "2026-2027",
            fileUrl: "/documents/Proposal-SI-FEST-2026.pdf",
            uploadedBy: "Dinda Larasati",
            uploadedAt: "2026-06-20T14:20:00Z",
            fileSize: "4.8 MB"
        },
        "arc-03": {
            id: "arc-03",
            title: "Laporan Pertanggungjawaban (LPJ) Periode 2025/2026",
            category: "LPJ",
            periodId: "2025-2026",
            fileUrl: "/documents/LPJ-Kabinet-Karya-Nyata.pdf",
            uploadedBy: "Admin",
            uploadedAt: "2026-01-08T09:15:00Z",
            fileSize: "12.6 MB"
        }
    },
    users: {
        "usr-admin": {
            id: "usr-admin",
            email: "admin@hmpsi.org",
            fullName: "Fajar Pratama (Ketua Umum)",
            role: "ADMIN",
            isActive: true,
            lastLogin: "2026-11-24T18:00:00Z"
        },
        "usr-sekretaris": {
            id: "usr-sekretaris",
            email: "sekretaris@hmpsi.org",
            fullName: "Dinda Larasati (Sekretaris)",
            role: "SEKRETARIS",
            isActive: true,
            lastLogin: "2026-11-24T17:30:00Z"
        },
        "usr-bendahara": {
            id: "usr-bendahara",
            email: "bendahara@hmpsi.org",
            fullName: "Nabila Putri (Bendahara)",
            role: "BENDAHARA",
            isActive: true,
            lastLogin: "2026-11-24T16:45:00Z"
        }
    },
    audit_logs: [
        {
            id: "log-01",
            userId: "usr-admin",
            userName: "Fajar Pratama",
            role: "ADMIN",
            action: "UPDATE",
            module: "Profil Organisasi",
            dataId: "organization",
            timestamp: "2026-11-20T10:00:00Z",
            summary: "Memperbarui alamat email resmi dan deskripsi profil himpunan."
        },
        {
            id: "log-02",
            userId: "usr-sekretaris",
            userName: "Dinda Larasati",
            role: "SEKRETARIS",
            action: "CREATE",
            module: "Surat Keluar",
            dataId: "out-02",
            timestamp: "2026-11-10T09:30:00Z",
            summary: "Menerbitkan surat nomor 016/HMPSI/FIKOM/UDB/XI/2026 untuk permohonan kerjasama sponsorship."
        },
        {
            id: "log-03",
            userId: "usr-bendahara",
            userName: "Nabila Putri",
            role: "BENDAHARA",
            action: "CREATE",
            module: "Keuangan",
            dataId: "tx-06",
            timestamp: "2026-11-20T17:00:00Z",
            summary: "Mencatat transaksi pengeluaran konsumsi panitia senilai Rp 3.250.000."
        }
    ]
};
//# sourceMappingURL=initial-data.js.map