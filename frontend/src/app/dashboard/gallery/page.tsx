'use client';

import React, { useState, useEffect, useRef } from 'react';
import { api } from '@/services/api';
import { GalleryItem, Period } from '@/types';
import { 
  Image as ImageIcon, 
  Plus, 
  Trash2, 
  Edit, 
  X, 
  Upload, 
  Calendar, 
  Folder, 
  Eye, 
  Sparkles,
  Save,
  CheckCircle2
} from 'lucide-react';

export default function GalleryDashboardPage() {
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [periods, setPeriods] = useState<Period[]>([]);
  const [loading, setLoading] = useState(true);

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<GalleryItem | null>(null);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    title: '',
    album: 'Kegiatan Organisasi',
    description: '',
    date: new Date().toISOString().split('T')[0],
    category: 'Internal',
    periodId: '2026-2027',
    imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1000&auto=format&fit=crop&q=80',
    status: 'Published' as 'Draft' | 'Published' | 'Archived',
    order: 1,
    isPublic: true,
  });

  const loadData = async () => {
    try {
      setLoading(true);
      const [galData, perData] = await Promise.all([
        api.getGallery(),
        api.getPeriods(),
      ]);
      setGallery(galData || []);
      setPeriods(perData || []);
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
    setEditingItem(null);
    setFormData({
      title: '',
      album: 'Kegiatan Organisasi',
      description: '',
      date: new Date().toISOString().split('T')[0],
      category: 'Internal',
      periodId: '2026-2027',
      imageUrl: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1000&auto=format&fit=crop&q=80',
      status: 'Published',
      order: gallery.length + 1,
      isPublic: true,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (item: GalleryItem) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      album: item.album || 'Kegiatan Organisasi',
      description: item.description || '',
      date: item.date || new Date().toISOString().split('T')[0],
      category: item.category || 'Internal',
      periodId: item.periodId || '2026-2027',
      imageUrl: item.imageUrl,
      status: (item.status as any) || 'Published',
      order: item.order || 1,
      isPublic: item.isPublic !== false,
    });
    setIsModalOpen(true);
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowed = ['image/png', 'image/jpeg', 'image/jpg'];
    if (!allowed.includes(file.type)) {
      alert('Format file tidak didukung! Harap unggah berkas PNG, JPG, atau JPEG.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert('Ukuran file melebihi batas maksimal 5MB.');
      return;
    }

    try {
      setUploading(true);
      const res = await api.uploadFile(file);
      setFormData((prev) => ({ ...prev, imageUrl: res.url }));
    } catch (err: any) {
      alert(err.message || 'Gagal mengunggah foto.');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingItem) {
        await api.updateGalleryItem(editingItem.id, formData);
      } else {
        await api.createGalleryItem(formData);
      }
      setIsModalOpen(false);
      loadData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`Yakin ingin menghapus foto "${title}" dari galeri dokumentasi? Tindakan ini tidak dapat dibatalkan.`)) {
      try {
        await api.deleteGalleryItem(id);
        loadData();
      } catch (err: any) {
        alert(err.message);
      }
    }
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Media Dokumentasi (PRD 27.7)</span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy">Galeri Dokumentasi Organisasi</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Dapat diedit penuh: ganti judul, caption, kategori, tanggal, periode, ganti berkas foto, serta kelola status publikasi.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Upload Foto Baru</span>
        </button>
      </div>

      {/* Gallery Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {gallery.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-sm flex flex-col justify-between hover:border-brand-primary/40 transition group"
          >
            <div className="h-52 relative overflow-hidden bg-slate-100">
              <img
                src={item.imageUrl}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-3 left-3 flex items-center gap-2">
                <span className="px-2.5 py-1 text-[10px] font-bold rounded-full bg-brand-navy/90 text-white shadow-xs">
                  {item.category}
                </span>
                <span
                  className={`px-2 py-0.5 text-[10px] font-bold rounded-md shadow-xs ${
                    item.status === 'Published'
                      ? 'bg-emerald-500 text-white'
                      : item.status === 'Draft'
                      ? 'bg-amber-500 text-white'
                      : 'bg-slate-500 text-white'
                  }`}
                >
                  {item.status || 'Published'}
                </span>
              </div>
              <div className="absolute top-3 right-3">
                <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-white/90 text-slate-700 shadow-xs">
                  #{item.order || 1}
                </span>
              </div>
            </div>

            <div className="p-5 space-y-3">
              <div>
                <span className="text-[10px] font-semibold text-brand-cyan uppercase tracking-wider block">
                  {item.album || 'Kegiatan Organisasi'}
                </span>
                <h3 className="font-heading font-bold text-base text-brand-navy line-clamp-1">{item.title}</h3>
              </div>
              <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">{item.description}</p>
              
              <div className="pt-3 flex items-center justify-between text-xs text-slate-400 border-t border-slate-100">
                <div className="flex items-center gap-1.5 font-medium text-slate-500">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>{item.date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openEditModal(item)}
                    className="p-1.5 rounded-lg text-brand-primary bg-brand-ice hover:bg-brand-ice/80 transition"
                    title="Edit Data & Ganti Foto"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(item.id, item.title)}
                    className="p-1.5 rounded-lg text-rose-600 bg-rose-50 hover:bg-rose-100 transition"
                    title="Hapus Foto"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {gallery.length === 0 && (
          <div className="col-span-full py-16 text-center bg-white rounded-3xl border border-dashed border-slate-200 text-slate-400 text-sm">
            Belum ada dokumentasi kegiatan di galeri. Klik &quot;Upload Foto Baru&quot; untuk menambahkan.
          </div>
        )}
      </div>

      {/* Modal Tambah / Edit Galeri (PRD 27.7) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-xl text-brand-navy">
                  {editingItem ? 'Edit Dokumentasi Galeri' : 'Upload Foto Dokumentasi'}
                </h3>
                <p className="text-xs text-slate-500">
                  {editingItem ? `Mengedit ID: ${editingItem.id}` : 'Tambahkan foto dan metadata kegiatan ormawa'}
                </p>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Photo Upload & Preview Area */}
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1.5">
                  Foto Berkas (PNG, JPG, JPEG maks 5MB)
                </label>
                <div className="flex items-center gap-4 p-4 border border-dashed border-slate-300 rounded-2xl bg-slate-50/50">
                  <div className="w-28 h-20 rounded-xl overflow-hidden bg-slate-200 shrink-0 border border-slate-300 relative">
                    {formData.imageUrl ? (
                      <img src={formData.imageUrl} alt="Preview" className="w-full h-full object-cover" />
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
                        {uploading ? 'Mengunggah...' : formData.imageUrl ? 'Ganti Foto' : 'Pilih Berkas'}
                      </button>
                    </div>
                    <p className="text-[11px] text-slate-500">
                      Foto dokumentasi kegiatan beresolusi tajam dan proporsional.
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Judul Foto / Acara</label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="Contoh: Malam Keakraban & Upgrading Pengurus..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nama Album</label>
                  <input
                    type="text"
                    required
                    value={formData.album}
                    onChange={(e) => setFormData({ ...formData, album: e.target.value })}
                    placeholder="Contoh: Makrab 2026"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Kategori</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                  >
                    <option value="Internal">Internal</option>
                    <option value="Workshop">Workshop</option>
                    <option value="Pengabdian">Pengabdian</option>
                    <option value="Seminar">Seminar</option>
                    <option value="Kompetisi">Kompetisi</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tanggal Kegiatan</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Periode Kepengurusan</label>
                  <select
                    value={formData.periodId}
                    onChange={(e) => setFormData({ ...formData, periodId: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                  >
                    {periods.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name} ({p.cabinetName})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Status Publikasi</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                  >
                    <option value="Published">Published (Tampil Publik)</option>
                    <option value="Draft">Draft (Arsip Internal)</option>
                    <option value="Archived">Archived (Diarsipkan)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Urutan Prioritas</label>
                  <input
                    type="number"
                    value={formData.order}
                    onChange={(e) => setFormData({ ...formData, order: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Caption / Deskripsi</label>
                <textarea
                  rows={3}
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Keterangan singkat momen dalam foto dokumentasi..."
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition"
                >
                  <Save className="w-4 h-4" />
                  {editingItem ? 'Simpan Perubahan' : 'Upload ke Galeri'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
