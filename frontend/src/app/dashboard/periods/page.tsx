'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { Period } from '@/types';
import { CalendarDays, Plus, CheckCircle2, History, X, Edit, AlertCircle, Save } from 'lucide-react';

export default function PeriodsDashboardPage() {
  const [periods, setPeriods] = useState<Period[]>([]);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedPeriod, setSelectedPeriod] = useState<Period | null>(null);
  const [loading, setLoading] = useState(true);

  // Form state for creating
  const [createFormData, setCreateFormData] = useState({
    name: '2027/2028',
    cabinetName: 'Kabinet Kolaborasi Cerdas',
    leader: '',
    viceLeader: '',
    startDate: '2027-01-01',
    endDate: '2027-12-31',
    vision: '',
    missionsText: '',
    copyFromPeriodId: '2026-2027',
  });

  // Form state for editing
  const [editFormData, setEditFormData] = useState({
    name: '',
    cabinetName: '',
    leader: '',
    viceLeader: '',
    startDate: '',
    endDate: '',
    vision: '',
    missionsText: '',
    status: 'archived',
  });

  const loadPeriods = async () => {
    try {
      const data = await api.getPeriods();
      setPeriods(data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPeriods();
  }, []);

  const handleActivate = async (id: string, name: string) => {
    if (confirm(`Aktifkan periode ${name} sebagai periode kepengurusan aktif? Periode aktif sebelumnya akan otomatis dialihkan ke status diarsipkan.`)) {
      try {
        await api.activatePeriod(id);
        loadPeriods();
      } catch (err: any) {
        alert(err.message);
      }
    }
  };

  const handleCreatePeriod = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const missions = createFormData.missionsText
        .split('\n')
        .map((m) => m.trim())
        .filter(Boolean);

      await api.createPeriod({
        name: createFormData.name,
        cabinetName: createFormData.cabinetName,
        leader: createFormData.leader,
        viceLeader: createFormData.viceLeader,
        startDate: createFormData.startDate,
        endDate: createFormData.endDate,
        vision: createFormData.vision,
        missions,
        copyFromPeriodId: createFormData.copyFromPeriodId || undefined,
        status: 'archived',
      });

      setIsCreateModalOpen(false);
      loadPeriods();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const openEditModal = (p: Period) => {
    setSelectedPeriod(p);
    setEditFormData({
      name: p.name || '',
      cabinetName: p.cabinetName || '',
      leader: p.leader || '',
      viceLeader: p.viceLeader || '',
      startDate: p.startDate || '',
      endDate: p.endDate || '',
      vision: p.vision || '',
      missionsText: Array.isArray(p.missions) ? p.missions.join('\n') : '',
      status: p.status || 'archived',
    });
    setIsEditModalOpen(true);
  };

  const handleUpdatePeriod = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPeriod) return;

    if (!confirm(`Konfirmasi simpan perubahan data periode "${editFormData.name}"? Relasi program kerja, struktur, dan arsip akan tetap terjaga.`)) {
      return;
    }

    try {
      const missions = editFormData.missionsText
        .split('\n')
        .map((m) => m.trim())
        .filter(Boolean);

      await api.updatePeriod(selectedPeriod.id, {
        name: editFormData.name,
        cabinetName: editFormData.cabinetName,
        leader: editFormData.leader,
        viceLeader: editFormData.viceLeader,
        startDate: editFormData.startDate,
        endDate: editFormData.endDate,
        vision: editFormData.vision,
        missions,
        status: editFormData.status,
      });

      setIsEditModalOpen(false);
      setSelectedPeriod(null);
      loadPeriods();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Manajemen Periode (PRD 27.4)</span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy">Periode Kepengurusan</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Data periode lama tersimpan permanen. Anda dapat mengedit nama, tanggal, visi/misi, dan status tanpa memutus relasi data organisasi.
          </p>
        </div>

        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Periode Baru</span>
        </button>
      </div>

      {/* Grid of Periods */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {periods.map((p) => {
          const isActive = p.status === 'active';
          return (
            <div
              key={p.id}
              className={`rounded-3xl p-6 sm:p-7 border transition-all space-y-4 ${
                isActive ? 'bg-white border-brand-primary/40 shadow-lg ring-1 ring-brand-primary/20' : 'bg-brand-soft border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Periode Organisasi</span>
                  <h3 className="font-heading font-bold text-xl text-brand-navy">{p.name}</h3>
                  <p className="text-xs font-semibold text-brand-primary">{p.cabinetName}</p>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      isActive ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {isActive ? 'Aktif Sekarang' : 'Diarsipkan'}
                  </span>
                  <button
                    onClick={() => openEditModal(p)}
                    className="p-1.5 text-slate-500 hover:text-brand-primary hover:bg-white rounded-lg transition border border-transparent hover:border-slate-200"
                    title="Edit Data Periode"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 font-bold block">Ketua Umum</span>
                  <span className="font-semibold text-brand-navy">{p.leader || '-'}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block">Wakil Ketua</span>
                  <span className="font-semibold text-brand-navy">{p.viceLeader || '-'}</span>
                </div>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase text-slate-400">Rentang Waktu Kepengurusan</span>
                <p className="text-xs text-slate-700 font-medium">
                  {p.startDate || 'Belum diatur'} s/d {p.endDate || 'Belum diatur'}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-bold uppercase text-slate-400">Visi Periode</span>
                <p className="text-xs text-slate-600 italic line-clamp-2 leading-relaxed">&ldquo;{p.vision || 'Belum ada visi tercatat.'}&rdquo;</p>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                <button
                  onClick={() => openEditModal(p)}
                  className="text-xs text-brand-primary font-semibold hover:underline inline-flex items-center gap-1"
                >
                  <Edit className="w-3.5 h-3.5" />
                  Edit Periode
                </button>
                {!isActive && (
                  <button
                    onClick={() => handleActivate(p.id, p.name)}
                    className="px-3.5 py-1.5 rounded-xl text-xs font-semibold text-white bg-brand-navy hover:bg-brand-primary transition-colors"
                  >
                    Set Aktifkan
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Modal Edit Periode (PRD 27.4) */}
      {isEditModalOpen && selectedPeriod && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-xl text-brand-navy">Edit Periode Kepengurusan</h3>
                <p className="text-xs text-slate-500">ID Periode: {selectedPeriod.id} (Relasi data aman)</p>
              </div>
              <button onClick={() => setIsEditModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleUpdatePeriod} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tahun Periode</label>
                  <input
                    type="text"
                    required
                    value={editFormData.name}
                    onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nama Kabinet</label>
                  <input
                    type="text"
                    required
                    value={editFormData.cabinetName}
                    onChange={(e) => setEditFormData({ ...editFormData, cabinetName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tanggal Mulai</label>
                  <input
                    type="date"
                    value={editFormData.startDate}
                    onChange={(e) => setEditFormData({ ...editFormData, startDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tanggal Selesai</label>
                  <input
                    type="date"
                    value={editFormData.endDate}
                    onChange={(e) => setEditFormData({ ...editFormData, endDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Ketua Umum</label>
                  <input
                    type="text"
                    required
                    value={editFormData.leader}
                    onChange={(e) => setEditFormData({ ...editFormData, leader: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Wakil Ketua Umum</label>
                  <input
                    type="text"
                    required
                    value={editFormData.viceLeader}
                    onChange={(e) => setEditFormData({ ...editFormData, viceLeader: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Status Periode</label>
                <select
                  value={editFormData.status}
                  onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                >
                  <option value="active">Aktif</option>
                  <option value="archived">Diarsipkan</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Visi Kabinet</label>
                <textarea
                  rows={2}
                  required
                  value={editFormData.vision}
                  onChange={(e) => setEditFormData({ ...editFormData, vision: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Misi (1 baris per misi)</label>
                <textarea
                  rows={4}
                  value={editFormData.missionsText}
                  onChange={(e) => setEditFormData({ ...editFormData, missionsText: e.target.value })}
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition"
                >
                  <Save className="w-4 h-4" />
                  Simpan Perubahan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Buat Periode Baru */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-xl text-brand-navy">Buat Periode Kepengurusan Baru</h3>
              <button onClick={() => setIsCreateModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreatePeriod} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tahun Periode</label>
                  <input
                    type="text"
                    required
                    value={createFormData.name}
                    onChange={(e) => setCreateFormData({ ...createFormData, name: e.target.value })}
                    placeholder="2027/2028"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nama Kabinet</label>
                  <input
                    type="text"
                    required
                    value={createFormData.cabinetName}
                    onChange={(e) => setCreateFormData({ ...createFormData, cabinetName: e.target.value })}
                    placeholder="Kabinet Sinergi..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nama Ketua Umum</label>
                  <input
                    type="text"
                    required
                    value={createFormData.leader}
                    onChange={(e) => setCreateFormData({ ...createFormData, leader: e.target.value })}
                    placeholder="Nama ketua"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Wakil Ketua Umum</label>
                  <input
                    type="text"
                    required
                    value={createFormData.viceLeader}
                    onChange={(e) => setCreateFormData({ ...createFormData, viceLeader: e.target.value })}
                    placeholder="Nama wakil"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Visi Kabinet</label>
                <textarea
                  rows={2}
                  required
                  value={createFormData.vision}
                  onChange={(e) => setCreateFormData({ ...createFormData, vision: e.target.value })}
                  placeholder="Rumusan visi organisasi periode baru..."
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Misi (1 baris per misi)</label>
                <textarea
                  rows={3}
                  value={createFormData.missionsText}
                  onChange={(e) => setCreateFormData({ ...createFormData, missionsText: e.target.value })}
                  placeholder="Misi 1&#10;Misi 2&#10;Misi 3"
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Salin Bagan Struktur Dari Periode Sebelumnya (Opsional)
                </label>
                <select
                  value={createFormData.copyFromPeriodId}
                  onChange={(e) => setCreateFormData({ ...createFormData, copyFromPeriodId: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                >
                  <option value="">Jangan salin (mulai dari bagan kosong)</option>
                  {periods.map((p) => (
                    <option key={p.id} value={p.id}>
                      Salin dari {p.name} ({p.cabinetName})
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition"
                >
                  Buat Periode Baru
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
