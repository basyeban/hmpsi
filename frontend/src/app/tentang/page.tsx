'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { api } from '@/services/api';
import { Award, Compass, Heart, Shield, CheckCircle2, History, Layers } from 'lucide-react';

export default function TentangPage() {
  const [org, setOrg] = useState<any>(null);
  const [period, setPeriod] = useState<any>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const [orgRes, periodRes] = await Promise.allSettled([
          api.getOrganization(),
          api.getActivePeriod(),
        ]);
        if (orgRes.status === 'fulfilled') setOrg(orgRes.value);
        if (periodRes.status === 'fulfilled') setPeriod(periodRes.value);
      } catch (err) {}
    }
    loadData();
  }, []);

  const p = org?.profile || {};

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-brand-soft py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-ice text-brand-primary uppercase tracking-wider">
              Identitas & Filosofi
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-navy tracking-tight">
              Tentang HMPSI
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Mengenal lebih dekat Himpunan Mahasiswa Program Studi Sistem Informasi sebagai wadah kolaborasi, riset terapan,
              dan pengembangan kepemimpinan mahasiswa.
            </p>
          </div>

          {/* Profil Overview Card */}
          <div className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-100 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Profil Organisasi</span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-navy">
                {p.fullName || 'Himpunan Mahasiswa Program Studi Sistem Informasi'}
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                {p.description ||
                  'HMPSI adalah organisasi kemahasiswaan tingkat program studi yang menaungi seluruh mahasiswa Sistem Informasi. Menjadi wadah aspirasi, eksplorasi keilmuan teknologi informasi, kepemimpinan, dan pengabdian masyarakat.'}
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 font-bold block">Fakultas</span>
                  <span className="font-semibold text-brand-navy text-sm">{p.faculty || 'Fakultas Ilmu Komputer'}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block">Universitas</span>
                  <span className="font-semibold text-brand-navy text-sm">{p.university || 'Universitas Duta Bangsa'}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block">Didirikan Sejak</span>
                  <span className="font-semibold text-brand-navy text-sm">{p.establishedYear || '2018'}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-gradient-to-br from-brand-navy to-brand-primary p-8 rounded-2xl text-white space-y-6">
              <div className="flex items-center gap-3">
                <Shield className="w-8 h-8 text-brand-cyan" />
                <div>
                  <h3 className="font-heading font-bold text-lg">Prinsip Tata Kelola</h3>
                  <p className="text-xs text-slate-300">Akuntabel, Beretika & Transparan</p>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                HMPSI mengadopsi prinsip organisasi modern dengan rekam jejak digital. Setiap program kerja,
                pengeluaran kas, presensi peserta, dan arsip dokumen tersimpan secara sistematis demi kesinambungan
                organisasi lintas generasi.
              </p>
              <div className="p-3.5 bg-white/10 rounded-xl text-xs space-y-1">
                <span className="text-brand-cyan font-bold block uppercase tracking-wider">Periode Aktif</span>
                <span className="font-semibold text-white text-sm">{period?.name || '2026/2027'} - {period?.cabinetName || 'Kabinet Sinergi Progresif'}</span>
              </div>
            </div>
          </div>

          {/* 4 Pilar Nilai */}
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-brand-navy">Nilai-Nilai Utama</h2>
              <p className="text-slate-500 text-sm mt-1">Landasan berpikir dan bertindak seluruh fungsionaris dan anggota HMPSI.</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-brand-ice flex items-center justify-center text-brand-primary">
                  <Award className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-base text-brand-navy">Integritas & Tata Kelola</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Menjaga transparansi dalam setiap keputusan organisasi, pencatatan keuangan yang rapi, dan pertanggungjawaban terbuka.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-brand-ice flex items-center justify-center text-brand-primary">
                  <Compass className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-base text-brand-navy">Inovasi Teknologi</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Terus mengadopsi teknologi baru, mulai dari software engineering, UI/UX modern, hingga integrasi kecerdasan buatan.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-brand-ice flex items-center justify-center text-brand-primary">
                  <Heart className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-base text-brand-navy">Kolaborasi Humanis</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Membangun lingkungan organisasi yang inklusif, saling mendukung pertumbuhan pribadi, dan kepedulian terhadap sesama.
                </p>
              </div>

              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-3">
                <div className="w-10 h-10 rounded-xl bg-brand-ice flex items-center justify-center text-brand-primary">
                  <History className="w-5 h-5" />
                </div>
                <h3 className="font-heading font-bold text-base text-brand-navy">Digital Legacy</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Menjaga kesinambungan memori organisasi agar setiap capaian dan pembelajaran terdokumentasi rapi untuk generasi selanjutnya.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
