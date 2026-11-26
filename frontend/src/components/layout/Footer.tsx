import React from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Instagram, Github, Shield } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          {/* Col 1: Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-cyan flex items-center justify-center text-white font-bold text-lg shadow-sm">
                <span>SI</span>
              </div>
              <span className="font-heading font-extrabold text-xl text-white tracking-tight">
                HMPSI <span className="text-brand-cyan">Digital</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-300">
              Pusat operasional digital dan rekam jejak organisasi Himpunan Mahasiswa Program Studi Sistem Informasi.
              Mewujudkan organisasi kemahasiswaan yang progresif, transparan, dan berkelanjutan lintas periode.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/hmpsi_udb/"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-brand-primary hover:text-white flex items-center justify-center text-slate-300 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              {/* <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-brand-primary hover:text-white flex items-center justify-center text-slate-300 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-brand-primary hover:text-white flex items-center justify-center text-slate-300 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a> */}
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-lg bg-white/5 hover:bg-brand-primary hover:text-white flex items-center justify-center text-slate-300 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Navigasi Cepat */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Navigasi Utama</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-brand-cyan transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/tentang" className="hover:text-brand-cyan transition-colors">
                  Profil & Visi Misi
                </Link>
              </li>
              <li>
                <Link href="/program-kerja" className="hover:text-brand-cyan transition-colors">
                  Program Kerja Organisasi
                </Link>
              </li>
              <li>
                <Link href="/kalender" className="hover:text-brand-cyan transition-colors">
                  Kalender & Agenda Kegiatan
                </Link>
              </li>
              <li>
                <Link href="/galeri" className="hover:text-brand-cyan transition-colors">
                  Galeri Dokumentasi
                </Link>
              </li>
              <li>
                <Link href="/struktur" className="hover:text-brand-cyan transition-colors">
                  Struktur Kepengurusan
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Administrasi & Mahasiswa */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Layanan & Akses</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/presensi-qr" className="hover:text-brand-cyan transition-colors flex items-center gap-1.5">
                  <span>Presensi Acara Digital</span>
                  <span className="px-1.5 py-0.5 text-[10px] font-bold rounded bg-brand-cyan text-brand-navy">QR</span>
                </Link>
              </li>
              <li>
                <Link href="/kontak" className="hover:text-brand-cyan transition-colors">
                  Layanan Aspirasi Mahasiswa
                </Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-brand-cyan transition-colors flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-brand-cyan" />
                  <span>Portal Login Pengurus</span>
                </Link>
              </li>
              <li className="pt-2 text-xs text-slate-400">
                Waktu server lokal: <span className="text-white font-medium">Asia/Jakarta (WIB)</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Kontak & Kampus */}
          <div>
            <h3 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Sekretariat</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-cyan shrink-0 mt-0.5" />
                <span>Fakultas Ilmu Komputer Universitas Duta Bangsa</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-brand-cyan shrink-0" />
                <span>himasi@fikom.udb.ac.id</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-brand-cyan shrink-0" />
                <span>+62 821-3456-7890 (Humas)</span>
              </div>
              <div className="pt-2 text-xs text-slate-400">
                Fakultas Ilmu Komputer &bull; Universitas Duta Bangsa
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>&copy; {new Date().getFullYear()} HMPSI Digital. Seluruh hak cipta dilindungi undang-undang.</p>
          <div className="flex items-center gap-6">
            <span>HMPSI 2026/2027</span>
            <span>&bull;</span>
            <span className="text-slate-400">Digital Organizational Memory System</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
