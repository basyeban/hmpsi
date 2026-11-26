'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { MapPin, Mail, Phone, Send, CheckCircle2, MessageSquare } from 'lucide-react';

export default function KontakPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    nim: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-brand-soft py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-ice text-brand-primary uppercase tracking-wider">
              Aspirasi & Layanan
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-navy tracking-tight">
              Hubungi Sekretariat HMPSI
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Kirimkan aspirasi, pertanyaan seputar kegiatan mahasiswa, kemitraan sponsorship, atau konsultasi akademik kepada pengurus.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Contact Details */}
            <div className="lg:col-span-5 bg-brand-navy text-white p-8 sm:p-10 rounded-3xl shadow-xl space-y-8">
              <div>
                <span className="text-xs uppercase tracking-wider text-brand-cyan font-bold">Sekretariat Resmi</span>
                <h3 className="font-heading text-2xl font-bold mt-1 text-white">Gedung Student Center</h3>
                <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                  Pusat operasional dan koordinasi seluruh kegiatan Himpunan Mahasiswa Program Studi Sistem Informasi.
                </p>
              </div>

              <div className="space-y-4 text-sm text-slate-200">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Alamat Sekretariat</span>
                    <span>Gedung Student Center Lt. 3, Kampus Terpadu, Jl. Bhayangkara No. 55</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Email Resmi</span>
                    <span>hmpsi.official@campus.ac.id</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white block">Narahubung & WhatsApp</span>
                    <span>+62 821-3456-7890 (Divisi Humas)</span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/10 text-xs text-slate-300 space-y-1">
                <span className="font-bold text-brand-cyan block">Jam Pelayanan & Diskusi</span>
                <span>Senin &ndash; Jumat: 09.00 &ndash; 16.00 WIB</span>
              </div>
            </div>

            {/* Form */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-10 rounded-3xl border border-slate-100 shadow-sm">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading font-bold text-2xl text-brand-navy">Pesan Anda Berhasil Terkirim!</h3>
                  <p className="text-slate-600 text-sm max-w-md mx-auto">
                    Terima kasih atas aspirasi Anda. Pengurus divisi sekretariat atau humas akan menindaklanjuti pesan Anda.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-primary"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-heading font-bold text-xl text-brand-navy mb-4">Formulir Aspirasi & Kerjasama</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Nama Lengkap</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="Contoh: Budi Santoso"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-primary"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-600 uppercase mb-1">NIM (Opsional)</label>
                      <input
                        type="text"
                        value={formData.nim}
                        onChange={(e) => setFormData({ ...formData, nim: e.target.value })}
                        placeholder="220101001"
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-primary"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Email Aktif</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="budi@student.campus.ac.id"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-primary"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Perihal / Kategori</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-primary bg-white"
                    >
                      <option value="">Pilih kategori perihal</option>
                      <option value="Aspirasi Mahasiswa">Aspirasi Mahasiswa</option>
                      <option value="Informasi Program Kerja">Informasi Program Kerja</option>
                      <option value="Kerjasama Sponsorship">Kerjasama Sponsorship / Media Partner</option>
                      <option value="Peminjaman Inventaris">Peminjaman Inventaris / Ruangan</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1">Pesan / Uraian</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tuliskan pesan atau usulan Anda dengan jelas..."
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-primary"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl text-sm font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Pesan Aspirasi</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
