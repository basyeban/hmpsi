'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { api } from '@/services/api';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Users,
  Briefcase,
  ChevronRight,
  Sparkles,
  MapPin,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  TrendingUp,
  Award,
  Layers,
  FileCheck
} from 'lucide-react';

export default function HomePage() {
  const [period, setPeriod] = useState<any>(null);
  const [programs, setPrograms] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [activePeriod, progList, evtList, galList] = await Promise.allSettled([
          api.getActivePeriod(),
          api.getPrograms({ public: true }),
          api.getEvents({ public: true }),
          api.getGallery(),
        ]);

        if (activePeriod.status === 'fulfilled') setPeriod(activePeriod.value);
        if (progList.status === 'fulfilled') setPrograms(progList.value?.slice(0, 3) || []);
        if (evtList.status === 'fulfilled') setEvents(evtList.value?.slice(0, 3) || []);
        if (galList.status === 'fulfilled') setGallery(galList.value?.slice(0, 4) || []);
      } catch (err) {
        console.error('Failed fetching home data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* HERO SECTION - Editorial Campus Style */}
        <section className="relative overflow-hidden bg-gradient-to-b from-brand-ice/60 via-white to-brand-soft pt-12 pb-20 lg:pt-20 lg:pb-28">
          {/* Subtle diagonal background geometry */}
          <div className="absolute inset-0 diagonal-accent opacity-50 pointer-events-none" />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute top-1/2 -left-32 w-80 h-80 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
              {/* Left Column: Headlines & Editorial Copy */}
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-brand-primary/15 shadow-sm text-xs font-semibold text-brand-primary">
                  <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
                  <span>Periode Aktif 2026/2027 &bull; {period?.cabinetName || 'Kabinet Sinergi Progresif'}</span>
                </div>

                <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-brand-navy tracking-tight leading-[1.12]">
                  Tumbuh bersama. <br className="hidden sm:inline" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-brand-navy to-brand-cyan">
                    Bergerak membawa perubahan.
                  </span>
                </h1>

                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl font-normal">
                  Himpunan Mahasiswa Program Studi Sistem Informasi menjadi ruang kolaborasi, eksplorasi keilmuan teknologi,
                  pengembangan kepemimpinan, dan kontribusi nyata mahasiswa dalam ekosistem digital nasional.
                </p>

                {/* Primary CTAs */}
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/program-kerja"
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-md shadow-brand-primary/20 hover:shadow-lg transition-all"
                  >
                    <span>Lihat Program Kerja</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>

                  <Link
                    href="/tentang"
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl text-sm font-semibold text-brand-navy bg-white hover:bg-brand-ice border border-slate-200 transition-all shadow-sm"
                  >
                    <span>Profil Organisasi</span>
                  </Link>

                  <Link
                    href="/presensi-qr"
                    className="inline-flex items-center gap-2 px-4 py-3.5 rounded-xl text-sm font-semibold text-brand-cyan hover:text-brand-primary transition-colors"
                  >
                    <span>Presensi Kegiatan</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>

                {/* Quick stats grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-slate-200/80">
                  <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-xl border border-slate-100 shadow-sm">
                    <p className="text-2xl font-extrabold text-brand-navy">100%</p>
                    <p className="text-xs text-slate-500 font-medium">Presensi Digital</p>
                  </div>
                  <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-xl border border-slate-100 shadow-sm">
                    <p className="text-2xl font-extrabold text-brand-navy">10</p>
                    <p className="text-xs text-slate-500 font-medium">Pengurus BPH & Divisi</p>
                  </div>
                  <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-xl border border-slate-100 shadow-sm">
                    <p className="text-2xl font-extrabold text-brand-navy">4+</p>
                    <p className="text-xs text-slate-500 font-medium">Program Kerja Utama</p>
                  </div>
                  <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-xl border border-slate-100 shadow-sm">
                    <p className="text-2xl font-extrabold text-brand-cyan">Transparan</p>
                    <p className="text-xs text-slate-500 font-medium">Tata Kelola Kas</p>
                  </div>
                </div>
              </div>

              {/* Right Column: Visual Organization Snapshot Card */}
              <div className="lg:col-span-5 relative">
                <div className="relative mx-auto max-w-md lg:max-w-none">
                  {/* Decorative backdrop shape */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary to-brand-cyan rounded-3xl transform rotate-2 scale-105 opacity-15" />

                  {/* Main card */}
                  <div className="relative bg-white rounded-2xl shadow-xl border border-slate-100 p-6 sm:p-7 space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-brand-cyan">
                          Profil Kepengurusan
                        </span>
                        <h3 className="font-heading font-bold text-lg text-brand-navy">HMPSI Digital 2026/2027</h3>
                      </div>
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Status: Aktif
                      </span>
                    </div>

                    {/* Visi Singkat */}
                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase tracking-wide text-slate-400">Visi Periode</p>
                      <p className="text-sm font-medium text-brand-slate leading-relaxed bg-brand-soft p-3.5 rounded-xl border border-slate-100 italic">
                        &ldquo;{period?.vision || 'Menjadi ruang pengembangan mahasiswa Sistem Informasi yang progresif, kolaboratif, dan inovatif.'}&rdquo;
                      </p>
                    </div>

                    {/* Pimpinan */}
                    <div className="grid grid-cols-2 gap-3 pt-1">
                      <div className="p-3 rounded-xl border border-slate-100 bg-white shadow-xs">
                        <span className="text-[10px] uppercase font-bold text-slate-400">Ketua Umum</span>
                        <p className="text-sm font-bold text-brand-navy">{period?.leader || 'Fajar Pratama'}</p>
                        <p className="text-xs text-slate-500">Sistem Informasi 2022</p>
                      </div>
                      <div className="p-3 rounded-xl border border-slate-100 bg-white shadow-xs">
                        <span className="text-[10px] uppercase font-bold text-slate-400">Wakil Ketua Umum</span>
                        <p className="text-sm font-bold text-brand-navy">{period?.viceLeader || 'Anisa Rahmawati'}</p>
                        <p className="text-xs text-slate-500">Sistem Informasi 2022</p>
                      </div>
                    </div>

                    {/* 3 Core Pillars */}
                    <div className="space-y-2.5 pt-2 border-t border-slate-100">
                      <div className="flex items-center gap-2.5 text-xs text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                        <span>Digital Legacy: Arsip surat, LPJ, dan notulensi tersimpan permanen.</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                        <span>Presensi QR Realtime dengan validasi anti-duplikasi.</span>
                      </div>
                      <div className="flex items-center gap-2.5 text-xs text-slate-600">
                        <CheckCircle2 className="w-4 h-4 text-brand-cyan shrink-0" />
                        <span>Pencatatan kas transparan dan histori transaksi akuntabel.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: VISI DAN MISI EDITORIAL */}
        <section className="py-20 bg-white border-y border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-ice text-brand-primary uppercase tracking-wider">
                Arah & Landasan Gerak
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
                Visi dan Misi HMPSI
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Disusun untuk menjawab dinamika perkembangan teknologi informasi dan kebutuhan pengembangan potensi mahasiswa secara berkelanjutan.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Visi Box */}
              <div className="lg:col-span-5 bg-gradient-to-br from-brand-navy to-brand-primary text-white p-8 sm:p-10 rounded-2xl shadow-xl space-y-6 relative overflow-hidden">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-brand-cyan">
                  <Award className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs uppercase tracking-wider text-brand-cyan font-bold">Visi Organisasi</span>
                  <h3 className="font-heading text-2xl font-bold text-white mt-1">Sinergi & Keunggulan Digital</h3>
                </div>
                <p className="text-slate-200 text-base leading-relaxed">
                  {period?.vision ||
                    'Menjadi ruang pengembangan mahasiswa Sistem Informasi yang progresif, kolaboratif, inovatif, dan berdaya saing tinggi dalam ekosistem teknologi digital nasional.'}
                </p>
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-slate-300">
                  <span>Kabinet Sinergi Progresif</span>
                  <span>2026/2027</span>
                </div>
              </div>

              {/* Misi List */}
              <div className="lg:col-span-7 space-y-4">
                <div className="mb-2">
                  <span className="text-xs uppercase tracking-wider text-brand-primary font-bold">Misi Strategis</span>
                  <h3 className="font-heading text-xl font-bold text-brand-navy mt-1">3 Langkah Nyata Kepengurusan</h3>
                </div>

                {(period?.missions || [
                  'Mengembangkan potensi akademik dan praktis mahasiswa melalui pelatihan teknologi masa kini.',
                  'Membangun kolaborasi erat antara mahasiswa, dosen, alumni, serta pelaku industri digital.',
                  'Mendorong kontribusi nyata mahasiswa Sistem Informasi melalui riset terapan dan pengabdian masyarakat.',
                  'Mewujudkan tata kelola organisasi yang transparan, adaptif, berbasis digital, dan berintegritas.',
                ]).map((mission: string, idx: number) => (
                  <div
                    key={idx}
                    className="p-5 rounded-xl bg-brand-soft border border-slate-200/80 hover:border-brand-primary/30 transition-all flex items-start gap-4"
                  >
                    <div className="w-8 h-8 rounded-lg bg-brand-ice text-brand-primary font-bold text-sm flex items-center justify-center shrink-0">
                      0{idx + 1}
                    </div>
                    <p className="text-sm sm:text-base font-medium text-brand-slate leading-relaxed">{mission}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: PROGRAM KERJA UNGGULAN */}
        <section className="py-20 bg-brand-soft">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs uppercase tracking-wider text-brand-cyan font-bold">Aktivitas Utama</span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mt-1">
                  Program Kerja Pilihan
                </h2>
                <p className="text-slate-600 text-sm mt-1">Inisiatif strategis yang sedang dan akan berjalan di periode kepengurusan aktif.</p>
              </div>
              <Link
                href="/program-kerja"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-navy"
              >
                <span>Lihat Seluruh Program Kerja</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {programs.map((prog) => (
                <div
                  key={prog.id}
                  className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col group"
                >
                  <div className="h-44 relative overflow-hidden bg-slate-100">
                    <img
                      src={prog.posterUrl}
                      alt={prog.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-white/90 backdrop-blur-xs text-brand-navy shadow-xs">
                        {prog.division}
                      </span>
                    </div>
                    <div className="absolute top-3 right-3">
                      <span
                        className={`px-2.5 py-1 text-xs font-semibold rounded-full shadow-xs ${
                          prog.status === 'Berlangsung'
                            ? 'bg-amber-100 text-amber-800'
                            : prog.status === 'Selesai'
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-brand-ice text-brand-primary'
                        }`}
                      >
                        {prog.status}
                      </span>
                    </div>
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-heading font-bold text-lg text-brand-navy group-hover:text-brand-primary transition-colors line-clamp-2">
                        {prog.name}
                      </h3>
                      <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{prog.description}</p>
                    </div>

                    <div className="space-y-3 pt-3 border-t border-slate-100 text-xs text-slate-600">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-brand-cyan" />
                        <span>{prog.startDate} s.d. {prog.endDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-brand-cyan" />
                        <span className="truncate">{prog.location}</span>
                      </div>

                      {/* Progress bar */}
                      <div className="space-y-1 pt-1">
                        <div className="flex justify-between text-[11px] font-medium">
                          <span>Progres Pelaksanaan</span>
                          <span className="text-brand-primary font-bold">{prog.progressPercent}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-brand-primary to-brand-cyan rounded-full transition-all"
                            style={{ width: `${prog.progressPercent}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 4: KALENDER KEGIATAN MENDATANG */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs uppercase tracking-wider text-brand-primary font-bold">Jadwal & Agenda</span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mt-1">
                  Agenda Mendatang
                </h2>
                <p className="text-slate-600 text-sm mt-1">Ikuti berbagai workshop, seminar, dan kegiatan pengabdian mahasiswa Sistem Informasi.</p>
              </div>
              <Link
                href="/kalender"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-navy"
              >
                <span>Buka Kalender Lengkap</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {events.map((evt) => (
                <div
                  key={evt.id}
                  className="p-6 rounded-2xl border border-slate-100 bg-brand-soft hover:bg-white hover:border-brand-primary/20 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-brand-ice text-brand-primary">
                        {evt.category}
                      </span>
                      <span className="text-xs text-slate-500 font-medium">{evt.division}</span>
                    </div>

                    <h3 className="font-heading font-bold text-base text-brand-navy line-clamp-2">{evt.title}</h3>

                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{evt.description}</p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-slate-200/60 space-y-2 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-brand-cyan" />
                      <span>{new Date(evt.startDate).toLocaleDateString('id-ID', { dateStyle: 'full' })}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-brand-cyan" />
                      <span className="truncate">{evt.location}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: GALERI KEGIATAN MAHASISWA */}
        <section className="py-20 bg-brand-soft border-t border-slate-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div>
                <span className="text-xs uppercase tracking-wider text-brand-cyan font-bold">Dokumentasi</span>
                <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mt-1">
                  Galeri Jejak Langkah
                </h2>
                <p className="text-slate-600 text-sm mt-1">Foto kegiatan nyata mahasiswa dan pengurus HMPSI dalam berbagai momen penting.</p>
              </div>
              <Link
                href="/galeri"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-primary hover:text-brand-navy"
              >
                <span>Jelajahi Semua Album</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {gallery.map((item) => (
                <div
                  key={item.id}
                  className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all h-64 bg-slate-200"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/90 via-brand-navy/30 to-transparent opacity-90 p-5 flex flex-col justify-end text-white">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-brand-cyan">{item.category}</span>
                    <h4 className="font-heading font-bold text-sm leading-snug line-clamp-2 mt-1">{item.title}</h4>
                    <p className="text-[11px] text-slate-300 mt-1">{item.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: DIGITAL MEMORY CALLOUT */}
        <section className="py-20 bg-gradient-to-r from-brand-navy via-brand-primary to-brand-navy text-white relative overflow-hidden">
          <div className="absolute inset-0 diagonal-accent opacity-20" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-brand-cyan">
              Digital Organizational Memory
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-extrabold max-w-3xl mx-auto tracking-tight leading-tight">
              Satu sistem terpadu untuk memastikan sejarah dan arsip organisasi tak pernah hilang.
            </h2>
            <p className="text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Setiap pergantian periode, kepengurusan baru dapat langsung melanjutkan program, mengakses arsip surat,
              melihat rekap keuangan, dan mempelajari evaluasi kepengurusan terdahulu tanpa memulai dari nol.
            </p>
            <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/tentang"
                className="px-6 py-3.5 rounded-xl text-sm font-semibold text-brand-navy bg-white hover:bg-slate-100 shadow-md transition-all"
              >
                Pelajari Filosofi HMPSI
              </Link>
              <Link
                href="/struktur"
                className="px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-brand-cyan/20 hover:bg-brand-cyan/30 border border-brand-cyan/40 transition-all"
              >
                Masuk ke Workspace Pengurus
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
