'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { Building2, Save, CheckCircle2 } from 'lucide-react';

export default function OrganizationDashboardPage() {
  const [data, setData] = useState<any>(null);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.getOrganization();
        setData(res);
      } catch (err) {}
      finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.updateOrganization(data);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err: any) {
      alert(err.message);
    }
  };

  if (!data) return <div className="p-8 text-xs text-slate-400">Memuat profil organisasi...</div>;

  const p = data.profile || {};
  const s = data.socialMedia || {};

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Identitas Publik (PRD 7)</span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy">Profil Organisasi</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Ubah identitas, logo, deskripsi, fakultas, kontak, dan media sosial resmi HMPSI.
          </p>
        </div>
      </div>

      {saved && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
          <span>Profil organisasi berhasil diperbarui dan tampil di website publik.</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nama Organisasi Singkat</label>
            <input
              type="text"
              value={p.name || ''}
              onChange={(e) => setData({ ...data, profile: { ...p, name: e.target.value } })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Singkatan / Akronim</label>
            <input
              type="text"
              value={p.acronym || ''}
              onChange={(e) => setData({ ...data, profile: { ...p, acronym: e.target.value } })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nama Organisasi Lengkap</label>
          <input
            type="text"
            value={p.fullName || ''}
            onChange={(e) => setData({ ...data, profile: { ...p, fullName: e.target.value } })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Program Studi</label>
            <input
              type="text"
              value={p.studyProgram || ''}
              onChange={(e) => setData({ ...data, profile: { ...p, studyProgram: e.target.value } })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Fakultas</label>
            <input
              type="text"
              value={p.faculty || ''}
              onChange={(e) => setData({ ...data, profile: { ...p, faculty: e.target.value } })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Universitas</label>
            <input
              type="text"
              value={p.university || ''}
              onChange={(e) => setData({ ...data, profile: { ...p, university: e.target.value } })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Deskripsi Profil HMPSI</label>
          <textarea
            rows={3}
            value={p.description || ''}
            onChange={(e) => setData({ ...data, profile: { ...p, description: e.target.value } })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Email Resmi</label>
            <input
              type="email"
              value={p.email || ''}
              onChange={(e) => setData({ ...data, profile: { ...p, email: e.target.value } })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
            />
          </div>
          <div>
            <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Telepon / WhatsApp</label>
            <input
              type="text"
              value={p.phone || ''}
              onChange={(e) => setData({ ...data, profile: { ...p, phone: e.target.value } })}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Alamat Sekretariat</label>
          <input
            type="text"
            value={p.address || ''}
            onChange={(e) => setData({ ...data, profile: { ...p, address: e.target.value } })}
            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="px-6 py-3 rounded-xl text-xs font-bold text-white bg-brand-primary hover:bg-brand-navy shadow-md transition-all flex items-center gap-2"
          >
            <Save className="w-4 h-4" />
            <span>Simpan Perubahan Profil</span>
          </button>
        </div>
      </form>
    </div>
  );
}
