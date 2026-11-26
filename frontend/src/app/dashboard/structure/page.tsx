'use client';

import React, { useState, useEffect, useRef } from 'react';
import { api } from '@/services/api';
import { StructureMember, Period } from '@/types';
import { 
  Users, 
  Plus, 
  Edit, 
  Trash2, 
  X, 
  Upload, 
  Image as ImageIcon, 
  Layers, 
  CheckCircle2, 
  Search,
  AlertCircle
} from 'lucide-react';

const DIVISIONS = [
  'Semua Divisi',
  'Badan Pengurus Harian (BPH)',
  'Sekretariat',
  'Kebendaharaan',
  'Pengembangan Sumber Daya Mahasiswa (PSDM)',
  'Hubungan Masyarakat (Humas)',
  'Informasi & Komunikasi (Infokom)',
  'Penelitian & Pengembangan (Litbang)',
];

export default function StructureDashboardPage() {
  const [members, setMembers] = useState<StructureMember[]>([]);
  const [periods, setPeriods] = useState<Period[]>([]);
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>('2026-2027');
  const [activeTab, setActiveTab] = useState<string>('Semua Divisi');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<StructureMember | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    name: '',
    nim: '',
    position: 'Staff Divisi',
    division: 'Pengembangan Sumber Daya Mahasiswa (PSDM)',
    periodId: '2026-2027',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
    jobDescription: '',
    contact: '',
    order: 10,
    isActive: true,
  });

  const loadData = async (pId?: string) => {
    try {
      setLoading(true);
      const targetPeriod = pId || selectedPeriodId;
      const [memData, perData] = await Promise.all([
        api.getStructure(targetPeriod),
        api.getPeriods(),
      ]);
      setMembers(memData || []);
      setPeriods(perData || []);
      if (perData && perData.length > 0 && !pId) {
        const active = perData.find((p) => p.status === 'active');
        if (active) setSelectedPeriodId(active.id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handlePeriodChange = (pId: string) => {
    setSelectedPeriodId(pId);
    loadData(pId);
  };

  const openCreateModal = () => {
    setEditingMember(null);
    setFormData({
      name: '',
      nim: '',
      position: 'Staff Divisi',
      division: activeTab !== 'Semua Divisi' ? activeTab : 'Pengembangan Sumber Daya Mahasiswa (PSDM)',
      periodId: selectedPeriodId,
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
      jobDescription: '',
      contact: '',
      order: members.length + 1,
      isActive: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (mem: StructureMember) => {
    setEditingMember(mem);
    setFormData({
      name: mem.name,
      nim: mem.nim || '',
      position: mem.position,
      division: mem.division,
      periodId: mem.periodId || selectedPeriodId,
      photoUrl: mem.photoUrl || '',
      jobDescription: mem.jobDescription || '',
      contact: mem.contact || '',
      order: mem.order || 99,
      isActive: mem.isActive !== false,
    });
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check extension
    const allowed = ['image/png', 'image/jpeg', 'image/jpg'];
    if (!allowed.includes(file.type)) {
      alert('Format file tidak didukung! Harap unggah berkas PNG, JPG, atau JPEG.');
      return;
    }

    // Check 5MB limit
    if (file.size > 5 * 1024 * 1024) {
      alert('Ukuran file melebihi batas maksimal 5MB.');
      return;
    }

    try {
      setUploading(true);
      const res = await api.uploadFile(file);
      setFormData((prev) => ({ ...prev, photoUrl: res.url }));
    } catch (err: any) {
      alert(err.message || 'Gagal mengunggah foto.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingMember) {
        await api.updateStructureMember(editingMember.id, formData);
      } else {
        await api.createStructureMember(formData);
      }
      setIsModalOpen(false);
      loadData(selectedPeriodId);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`Yakin ingin menghapus ${name} dari struktur pengurus?`)) {
      try {
        await api.deleteStructureMember(id);
        loadData(selectedPeriodId);
      } catch (err: any) {
        alert(err.message);
      }
    }
  };

  // Filter members by Tab and Search
  const filteredMembers = members.filter((m) => {
    const matchesTab = activeTab === 'Semua Divisi' || m.division === activeTab;
    const matchesSearch = 
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (m.nim && m.nim.toLowerCase().includes(searchQuery.toLowerCase())) ||
      m.position.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  // Calculate count per division
  const getDivisionCount = (divName: string) => {
    if (divName === 'Semua Divisi') return members.length;
    return members.filter((m) => m.division === divName).length;
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">
              Manajemen Kepengurusan (PRD 27.5)
            </span>
            <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-blue-100 text-royal-700">
              Total {members.length} Pengurus Aktif
            </span>
          </div>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy mt-1">
            Struktur Pengurus Organisasi
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Dikelompokkan per divisi dengan dukungan unggah foto berkas PNG/JPG/JPEG (hingga 5MB).
          </p>
        </div>

        <div className="flex items-center gap-3">
          {/* Period Selector */}
          <select
            value={selectedPeriodId}
            onChange={(e) => handlePeriodChange(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold bg-white text-slate-700 shadow-sm focus:outline-none focus:border-brand-primary"
          >
            {periods.map((p) => (
              <option key={p.id} value={p.id}>
                Periode {p.name} {p.status === 'active' ? '(Aktif)' : ''}
              </option>
            ))}
          </select>

          <button
            onClick={openCreateModal}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Tambah Anggota</span>
          </button>
        </div>
      </div>

      {/* Division Navigation Tabs (PRD 27.5) */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap gap-1.5 items-center">
        {DIVISIONS.map((div) => {
          const count = getDivisionCount(div);
          const isSelected = activeTab === div;
          return (
            <button
              key={div}
              onClick={() => setActiveTab(div)}
              className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all flex items-center gap-2 ${
                isSelected
                  ? 'bg-brand-primary text-white shadow-xs'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              <span>{div.replace(' (Penelitian & Pengembangan)', '').replace(' (PSDM)', '').replace(' (BPH)', '')}</span>
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-bold ${
                  isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Search Input Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Cari pengurus berdasarkan nama, NIM, atau jabatan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary shadow-xs"
          />
        </div>
        <div className="text-xs text-slate-500 font-medium">
          Menampilkan <span className="font-bold text-slate-800">{filteredMembers.length}</span> dari {members.length} anggota
        </div>
      </div>

      {/* Member Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map((mem) => (
          <div
            key={mem.id}
            className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm space-y-4 flex flex-col justify-between hover:border-brand-primary/40 transition"
          >
            <div className="flex items-start gap-4">
              <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border border-slate-200 relative group">
                <img
                  src={mem.photoUrl || '/assets/avatar-placeholder.png'}
                  alt={mem.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="space-y-1 min-w-0">
                <span className="inline-block px-2 py-0.5 text-[9px] font-bold uppercase rounded-md bg-brand-ice text-brand-primary truncate max-w-full">
                  {mem.position}
                </span>
                <h3 className="font-heading font-bold text-base text-brand-navy leading-snug truncate">
                  {mem.name}
                </h3>
                {mem.nim && <p className="text-xs text-slate-400 font-mono">NIM: {mem.nim}</p>}
                <p className="text-[11px] text-brand-cyan font-semibold truncate">{mem.division}</p>
              </div>
            </div>

            <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed italic">
              {mem.jobDescription || 'Tidak ada deskripsi tugas tercatat.'}
            </p>

            <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 text-[11px] font-mono">Urutan: #{mem.order}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => openEditModal(mem)}
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-brand-primary bg-brand-ice hover:bg-brand-ice/80 transition-colors flex items-center gap-1"
                >
                  <Edit className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>
                <button
                  onClick={() => handleDelete(mem.id, mem.name)}
                  className="p-1.5 rounded-lg text-rose-600 bg-rose-50 hover:bg-rose-100 transition"
                  title="Hapus"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredMembers.length === 0 && (
          <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-dashed border-slate-200 text-slate-400 text-sm">
            Tidak ada pengurus pada divisi atau kriteria pencarian ini.
          </div>
        )}
      </div>

      {/* Modal Tambah / Edit Pengurus (PRD 27.5) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-xl text-brand-navy">
                  {editingMember ? 'Edit Data Pengurus' : 'Tambah Pengurus Baru'}
                </h3>
                <p className="text-xs text-slate-500">Kelola informasi fungsionaris dan foto formal</p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Photo Upload Area */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Foto Resmi Pengurus (PNG, JPG, JPEG maks 5MB)
                </label>
                <div className="flex items-center gap-4 p-4 border border-dashed border-slate-300 rounded-2xl bg-slate-50/50">
                  <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-200 shrink-0 border border-slate-300 relative">
                    {formData.photoUrl ? (
                      <img src={formData.photoUrl} alt="Preview" className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <ImageIcon className="w-8 h-8" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 flex-1">
                    <input
                      type="file"
                      ref={fileInputRef}
                      onChange={handleFileUpload}
                      accept="image/png,image/jpeg,image/jpg"
                      className="hidden"
                    />
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={uploading}
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 shadow-xs"
                      >
                        <Upload className="w-3.5 h-3.5 text-slate-500" />
                        {uploading ? 'Mengunggah...' : formData.photoUrl ? 'Ganti Foto' : 'Unggah Foto'}
                      </button>
                      {formData.photoUrl && (
                        <button
                          type="button"
                          onClick={() => setFormData({ ...formData, photoUrl: '' })}
                          className="px-2.5 py-1.5 text-xs text-rose-600 hover:bg-rose-50 rounded-lg transition"
                        >
                          Hapus Foto
                        </button>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Disarankan foto formal berlatar belakang rapi dengan rasio 1:1 atau 3:4.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Nama mahasiswa..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">NIM (Nomor Induk)</label>
                  <input
                    type="text"
                    required
                    value={formData.nim}
                    onChange={(e) => setFormData({ ...formData, nim: e.target.value })}
                    placeholder="23101152610..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Divisi Organisasi</label>
                  <select
                    value={formData.division}
                    onChange={(e) => setFormData({ ...formData, division: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                  >
                    {DIVISIONS.filter((d) => d !== 'Semua Divisi').map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Jabatan Fungsional</label>
                  <input
                    type="text"
                    required
                    value={formData.position}
                    onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                    placeholder="Contoh: Kepala Divisi, Staff Ahli..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tugas / Deskripsi Kerja Singkat</label>
                <textarea
                  rows={2}
                  value={formData.jobDescription}
                  onChange={(e) => setFormData({ ...formData, jobDescription: e.target.value })}
                  placeholder="Mengelola program kerja kaderisasi, memfasilitasi pengembangan soft skill..."
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Urutan Prioritas Tampil</label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Kontak / Email</label>
                  <input
                    type="text"
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    placeholder="email@hmpsi.or.id"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-xl transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition"
                >
                  {editingMember ? 'Simpan Perubahan' : 'Tambahkan ke Struktur'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
