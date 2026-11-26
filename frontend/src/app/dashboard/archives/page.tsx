'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { Archive, Plus, Download, FileText, Calendar, User, X } from 'lucide-react';

export default function ArchivesDashboardPage() {
  const [archives, setArchives] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    category: 'Proposal',
    periodId: '2026-2027',
    fileUrl: '/documents/arsip-sample.pdf',
    fileSize: '3.2 MB',
  });

  const loadData = async () => {
    try {
      const data = await api.getArchives();
      setArchives(data || []);
    } catch (err) {}
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createArchive(formData);
      setIsModalOpen(false);
      loadData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Inventaris Dokumen (PRD 12.5)</span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy">Arsip Dokumen Organisasi</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Pusat penyimpanan digital AD/ART, SK Kepengurusan, Proposal kegiatan, dan LPJ lintas periode.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Arsipkan Dokumen Baru</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {archives.map((arc) => (
          <div key={arc.id} className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 text-[10px] font-bold rounded-full bg-brand-ice text-brand-primary">
                  {arc.category}
                </span>
                <span className="text-[10px] text-slate-400 font-semibold">{arc.fileSize}</span>
              </div>
              <h3 className="font-heading font-bold text-base text-brand-navy leading-snug">{arc.title}</h3>
            </div>

            <div className="space-y-2 pt-3 border-t border-slate-100 text-xs text-slate-500">
              <div className="flex items-center justify-between">
                <span>Periode: <strong className="text-brand-navy">{arc.periodId}</strong></span>
                <span>Oleh: {arc.uploadedBy}</span>
              </div>
              <div className="pt-2 flex justify-end">
                <a
                  href={arc.fileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-brand-primary bg-brand-ice hover:bg-brand-ice/80 flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Unduh File</span>
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-5 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-xl text-brand-navy">Arsipkan Dokumen Baru</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Judul Dokumen</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Contoh: Proposal SI-FEST 2026..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Kategori</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                  >
                    <option value="Proposal">Proposal</option>
                    <option value="LPJ">LPJ (Laporan Pertanggungjawaban)</option>
                    <option value="Dokumen Kepengurusan">AD/ART & GBHO</option>
                    <option value="SK">Surat Keputusan (SK)</option>
                    <option value="Berita Acara">Berita Acara</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Periode</label>
                  <input
                    type="text"
                    required
                    value={formData.periodId}
                    onChange={(e) => setFormData({ ...formData, periodId: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Ukuran / Format</label>
                <input
                  type="text"
                  value={formData.fileSize}
                  onChange={(e) => setFormData({ ...formData, fileSize: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary"
                >
                  Simpan ke Arsip
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
