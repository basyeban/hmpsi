'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { WorkProgram } from '@/types';
import { Briefcase, Plus, Edit, Trash2, Calendar, MapPin, User, X, CheckCircle2 } from 'lucide-react';

export default function WorkProgramsDashboardPage() {
  const [programs, setPrograms] = useState<WorkProgram[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProg, setEditingProg] = useState<WorkProgram | null>(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    purpose: '',
    division: 'Litbang',
    personInCharge: '',
    periodId: '2026-2027',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
    location: 'Auditorium Kampus',
    posterUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
    status: 'Direncanakan',
    progressPercent: 0,
    isPublic: true,
  });

  const loadData = async () => {
    try {
      const data = await api.getPrograms();
      setPrograms(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreateModal = () => {
    setEditingProg(null);
    setFormData({
      name: '',
      description: '',
      purpose: '',
      division: 'Litbang',
      personInCharge: '',
      periodId: '2026-2027',
      startDate: new Date().toISOString().split('T')[0],
      endDate: new Date().toISOString().split('T')[0],
      location: 'Auditorium Kampus',
      posterUrl: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80',
      status: 'Direncanakan',
      progressPercent: 0,
      isPublic: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (prog: WorkProgram) => {
    setEditingProg(prog);
    setFormData({
      name: prog.name,
      description: prog.description || '',
      purpose: prog.purpose || '',
      division: prog.division || 'Litbang',
      personInCharge: prog.personInCharge || '',
      periodId: prog.periodId || '2026-2027',
      startDate: prog.startDate,
      endDate: prog.endDate,
      location: prog.location || 'Kampus',
      posterUrl: prog.posterUrl || '',
      status: prog.status || 'Direncanakan',
      progressPercent: prog.progressPercent || 0,
      isPublic: prog.isPublic !== false,
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingProg) {
        await api.updateProgram(editingProg.id, formData);
      } else {
        await api.createProgram(formData);
      }
      setIsModalOpen(false);
      loadData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Yakin ingin menghapus program kerja "${name}"?`)) {
      try {
        await api.deleteProgram(id);
        loadData();
      } catch (err: any) {
        alert(err.message);
      }
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Manajemen Aktivitas (PRD 27.6)</span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy">Program Kerja Organisasi</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Kelola target, sasaran, linimasa, progres pelaksanaan, dan penanggung jawab seluruh program kerja HMPSI.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Program Kerja</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {programs.map((prog) => (
          <div key={prog.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-4 flex flex-col justify-between hover:border-brand-primary/40 transition">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-brand-ice text-brand-primary">
                  {prog.division}
                </span>
                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
                    prog.status === 'Berlangsung'
                      ? 'bg-amber-50 text-amber-700 border border-amber-200'
                      : prog.status === 'Selesai'
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {prog.status}
                </span>
              </div>

              <h3 className="font-heading font-bold text-base text-brand-navy line-clamp-2">{prog.name}</h3>
              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{prog.description}</p>
            </div>

            <div className="space-y-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 text-brand-cyan" />
                <span>{prog.startDate} s.d. {prog.endDate}</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-3.5 h-3.5 text-brand-cyan" />
                <span>PJ: {prog.personInCharge}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-brand-cyan" />
                <span className="truncate">{prog.location}</span>
              </div>

              {/* Progress */}
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-[11px] font-semibold text-brand-navy">
                  <span>Progres Pelaksanaan</span>
                  <span className="text-brand-primary font-bold">{prog.progressPercent}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-brand-primary rounded-full transition-all" style={{ width: `${prog.progressPercent}%` }} />
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  onClick={() => openEditModal(prog)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-brand-primary bg-brand-ice hover:bg-brand-ice/80 transition-colors flex items-center gap-1"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(prog.id, prog.name)}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal CRUD */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-xl text-brand-navy">
                {editingProg ? 'Edit Program Kerja' : 'Tambah Program Kerja Baru'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nama Program Kerja</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Contoh: SI-FEST 2026 Tech Expo"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Divisi Penanggung Jawab</label>
                  <select
                    value={formData.division}
                    onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                  >
                    <option value="Litbang">Litbang (Penelitian & Pengembangan)</option>
                    <option value="PSDM">PSDM (Pengembangan SDM)</option>
                    <option value="Infokom">Infokom (Informasi & Komunikasi)</option>
                    <option value="Humas">Humas & Hubungan Eksternal</option>
                    <option value="Sekretariat">Sekretariat</option>
                    <option value="Kebendaharaan">Kebendaharaan</option>
                    <option value="BPH">BPH (Badan Pengurus Harian)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Ketua Pelaksana / PJ</label>
                  <input
                    type="text"
                    required
                    value={formData.personInCharge}
                    onChange={(e) => setFormData({ ...formData, personInCharge: e.target.value })}
                    placeholder="Nama penanggung jawab"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Deskripsi Kegiatan</label>
                <textarea
                  rows={2}
                  required
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Ringkasan penjelasan program kerja..."
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tujuan & Sasaran Program</label>
                <textarea
                  rows={2}
                  value={formData.purpose}
                  onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
                  placeholder="Target capaian dan dampak program kerja bagi mahasiswa..."
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tanggal Mulai</label>
                  <input
                    type="date"
                    required
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tanggal Selesai</label>
                  <input
                    type="date"
                    required
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Lokasi Pelaksanaan</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="Contoh: Hall Gedung A / Daring Zoom"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Status Pelaksanaan</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                  >
                    <option value="Direncanakan">Direncanakan</option>
                    <option value="Berlangsung">Berlangsung</option>
                    <option value="Selesai">Selesai</option>
                    <option value="Dibatalkan">Dibatalkan</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Progres Pelaksanaan ({formData.progressPercent}%)
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={formData.progressPercent}
                  onChange={(e) => setFormData({ ...formData, progressPercent: Number(e.target.value) })}
                  className="w-full"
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
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy"
                >
                  Simpan Program Kerja
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
