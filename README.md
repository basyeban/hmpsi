# HMPSI Digital — Organization Management System

> **Versi:** 1.1  
> **Organisasi:** Himpunan Mahasiswa Program Studi Sistem Informasi (HMPSI)  
> **Fakultas / Kampus:** Fakultas Ilmu Komputer, Universitas Duta Bangsa  
> **Timezone:** Asia/Jakarta (WIB)

---

## 1. Tentang Aplikasi

**HMPSI Digital** adalah sistem manajemen organisasi terpadu yang mengintegrasikan website publik, administrasi, program kerja, presensi digital ber-barcode QR, dokumentasi kegiatan, dan akuntabilitas keuangan kas dalam satu platform.

HMPSI Digital diposisikan sebagai **Digital Organizational Memory** — seluruh perjalanan, program, administrasi, dokumentasi, dan pertanggungjawaban organisasi terdokumentasi dalam satu sistem lintas periode agar kepengurusan berikutnya tidak pernah memulai dari nol.

---

## 2. Arsitektur & Teknologi

| Bagian | Teknologi | Tanggung Jawab |
|---|---|---|
| **Frontend** | **Next.js (App Router)** + TypeScript + Tailwind CSS | Website publik, portal login pengurus, dashboard workspace 3 role (Admin, Sekretaris, Bendahara), UI/UX interaktif |
| **Backend** | **NestJS** + TypeScript | REST API, verifikasi token autentikasi, RBAC guards, validasi data, nomor surat generator, business logic, integrasi Firebase |
| **Database Utama** | **Firebase Realtime Database** | Single source of truth untuk data organisasi, periode, struktur, program kerja, agenda, presensi, surat, transaksi keuangan, dan audit logs |
| **File Storage** | **Firebase Storage** | Penyimpanan file foto, poster, surat resmi, berkas proposal, LPJ, dan bukti transaksi |

### Ketentuan Arsitektur
1. Browser frontend Next.js tidak mengakses atau mengubah data sensitif Firebase Realtime Database secara langsung.
2. Seluruh operasi baca/tulis data operasional melalui REST API NestJS menggunakan Firebase Admin SDK di server.
3. Hak akses diatur ketat dengan Role-Based Access Control (RBAC) di backend NestJS.

---

## 3. Identitas Visual & Desain (Editorial Campus)

Mengacu pada identitas visual logo HMPSI dengan komposisi 70% surface terang, 20% warna identitas biru, dan 10% aksen cyan:

- **Royal Navy** (`#102B68`): Identitas utama, sidebar pengurus, section kontras
- **Primary Blue** (`#1C3E91`): Button utama, heading, link aktif
- **Bright Cyan** (`#168ED0`): Aksen highlight, indikator progres, badge
- **Ice Blue** (`#EAF2FF`): Background hero section, tag aksen
- **Soft White** (`#F7F9FC`): Background utama halaman
- **Slate** (`#202B3C`): Warna teks utama
- **White** (`#FFFFFF`): Surface cards & konten

---

## 4. Matriks Peran & Hak Akses (RBAC)

| Modul | Admin (Ketua & Wakil) | Sekretaris | Bendahara |
|---|---|---|---|
| **Website Publik** | View | View | View |
| **Profil Organisasi** | CRUD | View | View |
| **Periode Kepengurusan** | CRUD / Aktivasi | View | View |
| **Struktur Organisasi** | CRUD | View | View |
| **Program Kerja** | CRUD | View | View |
| **Kalender Agenda** | CRUD | View | View |
| **Galeri Dokumentasi** | CRUD | View | View |
| **Surat Masuk & Keluar** | View | CRUD / Auto Number | — |
| **Presensi Digital QR** | View | CRUD / Buka Sesi | — |
| **Notulensi Rapat** | View | CRUD | — |
| **Keuangan & Kas** | View / Ringkasan | — | CRUD / VOID |
| **Arsip Dokumen** | View | CRUD | View / Upload LPJ |
| **Manajemen Pengguna** | CRUD | — | — |
| **Audit Logs** | View | — | — |

> **Catatan Akuntabilitas (PRD 13.6):** Transaksi keuangan kas yang tersimpan tidak dapat dihapus permanen. Pembatalan dilakukan dengan status **VOID** beserta catatan alasan pembatalan demi menjaga transparansi histori.

---

## 5. Struktur Folder Repository

```text
d:\presensi/
├── backend/                       # NestJS REST API
│   ├── src/
│   │   ├── auth/                  # Autentikasi & token verification
│   │   ├── users/                 # Akun pengguna & role management
│   │   ├── organization/          # Profil organisasi & kontak
│   │   ├── periods/               # Manajemen periode kepengurusan
│   │   ├── structure/             # Struktur pengurus per periode
│   │   ├── programs/              # Program kerja & progress tracking
│   │   ├── events/                # Kalender agenda kegiatan
│   │   ├── gallery/               # Galeri dokumentasi & album
│   │   ├── attendance/            # Sesi presensi digital & token QR
│   │   ├── correspondence/        # Surat masuk & keluar (auto numbering)
│   │   ├── meetings/              # Notulensi rapat & keputusan
│   │   ├── finance/               # Kas, saldo realtime, VOID transaksi
│   │   ├── archives/              # Dokumen AD/ART, SK, Proposal, LPJ
│   │   ├── audit-logs/            # Audit trail perubahan data
│   │   ├── firebase/              # Firebase Admin SDK & RTDB engine
│   │   ├── common/                # Enums, decorators, roles guard
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/                      # Next.js App Router (TypeScript)
│   ├── src/
│   │   ├── app/
│   │   │   ├── layout.tsx         # Root layout + Google Fonts
│   │   │   ├── globals.css        # Tailwind tokens & palette
│   │   │   ├── page.tsx           # Landing Page publik
│   │   │   ├── tentang/           # Profil & Visi Misi
│   │   │   ├── program-kerja/     # Daftar Program Kerja + modal detail
│   │   │   ├── kalender/          # Kalender Agenda Bulanan & list
│   │   │   ├── galeri/            # Galeri dokumentasi + lightbox
│   │   │   ├── struktur/          # Bagan kepengurusan interaktif
│   │   │   ├── kontak/            # Form aspirasi & sekretariat
│   │   │   ├── presensi-qr/       # Portal input presensi mahasiswa
│   │   │   ├── login/             # Portal login pengurus & role switcher
│   │   │   └── dashboard/         # Workspace Pengurus (Role-Based)
│   │   │       ├── layout.tsx     # Sidebar Royal Navy & Topbar switcher
│   │   │       ├── page.tsx       # Dynamic Overview per role
│   │   │       ├── organization/  # Kelola profil HMPSI
│   │   │       ├── periods/       # Kelola periode aktif/arsip
│   │   │       ├── structure/     # Kelola anggota struktur
│   │   │       ├── work-programs/ # CRUD program kerja
│   │   │       ├── calendar/      # CRUD agenda
│   │   │       ├── gallery/       # Kelola galeri
│   │   │       ├── attendance/    # Sesi QR & rekap hadir
│   │   │       ├── correspondence/# Surat masuk & keluar
│   │   │       ├── meeting-notes/ # Notulensi rapat
│   │   │       ├── finance/       # Dashboard kas & Recharts cashflow
│   │   │       ├── archives/      # Inventaris dokumen
│   │   │       ├── users/         # Manajemen pengguna
│   │   │       └── audit-logs/    # Audit trail
│   │   ├── components/            # Navbar, Footer, dll
│   │   ├── services/api.ts        # Client REST API NestJS
│   │   └── types/                 # TypeScript interfaces
│   ├── package.json
│   └── tailwind.config.ts
│
├── database.rules.json            # Firebase Realtime Database Security Rules
└── README.md
```

---

## 6. Panduan Menjalankan Aplikasi

### Kebutuhan Sistem
- **Node.js**: v18.0.0 atau lebih baru (Disarankan Node v20/v24)
- **npm**: v9.0.0 atau lebih baru

---

### Langkah 1: Menjalankan Backend (NestJS REST API)

1. Masuk ke folder backend:
   ```bash
   cd backend
   ```
2. Pastikan dependensi telah terinstall:
   ```bash
   npm install
   ```
3. Konfigurasi file `.env` (opsional jika menggunakan Firebase langsung):
   ```env
   PORT=4000
   NODE_ENV=development
   # FIREBASE_DATABASE_URL=https://your-project.firebaseio.com
   # FIREBASE_SERVICE_ACCOUNT={"type":"service_account",...}
   ```
   *(Bila kredensial Firebase belum diisi, backend otomatis menjalankan persistent RTDB store bawaan yang menyimpan data secara lokal di `backend/data/rtdb-store.json` dengan dataset awal HMPSI lengkap).*
4. Jalankan backend:
   ```bash
   npm run start:dev
   ```
   API REST akan aktif di: **`http://localhost:4000/api`**

---

### Langkah 2: Menjalankan Frontend (Next.js)

1. Buka terminal baru dan masuk ke folder frontend:
   ```bash
   cd frontend
   ```
2. Pastikan dependensi telah terinstall:
   ```bash
   npm install
   ```
3. Jalankan development server Next.js:
   ```bash
   npm run dev
   ```
4. Buka browser pada: **`http://localhost:3000`**

---

## 7. Akun Demo & Fast Role Switcher

Untuk memudahkan review dan pengujian hak akses tanpa perlu konfigurasi rumit, sistem menyediakan **Fast Login & Role Switcher**:

| Role | Akun Email | Nama Fungsionaris | Akses Fitur Utama |
|---|---|---|---|
| **Admin** | `admin@hmpsi.org` | Fajar Pratama (Ketua Umum) | Kontrol penuh organisasi, periode, struktur, proker, kalender, galeri, user, audit trail |
| **Sekretaris** | `sekretaris@hmpsi.org` | Dinda Larasati (Sekretaris) | Surat masuk, penerbitan surat keluar auto number, sesi presensi QR, notulensi rapat, arsip |
| **Bendahara** | `bendahara@hmpsi.org` | Nabila Putri (Bendahara) | Dashboard kas, pencatatan pemasukan/pengeluaran, pembatalan VOID transaksi, cash flow chart |

---

## 8. Lisensi & Hak Cipta

Dibuat untuk **Himpunan Mahasiswa Program Studi Sistem Informasi (HMPSI)**.  
Seluruh hak cipta dilindungi undang-undang.
