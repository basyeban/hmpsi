'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { FileText, Plus, Clock, Users, X } from 'lucide-react';

export default function MeetingNotesDashboardPage() {
  const [meetings, setMeetings] = useState<any[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    meetingName: '',
    date: new Date().toISOString().split('T')[0],
    time: '19:30 - 21:30 WIB',
    attendeesCount: 20,
    agenda: '',
    notes: '',
    decisions: '',
    followUp: '',
  });

  const loadData = async () => {
    try {
      const data = await api.getMeetings();
      setMeetings(data || []);
    } catch (err) {}
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createMeeting(formData);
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
          <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Administrasi Notulensi (PRD 12.4)</span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy">Notulensi & Rapat</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Arsip rapat pleno, hasil musyawarah, keputusan strategis, dan tindak lanjut panitia.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Notulensi Baru</span>
        </button>
      </div>

      <div className="space-y-4">
        {meetings.map((m) => (
          <div key={m.id} className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-brand-cyan">Rapat Resmi HMPSI</span>
                <h3 className="font-heading font-bold text-lg text-brand-navy mt-0.5">{m.meetingName}</h3>
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-500 font-medium">
                <span>{m.date} &bull; {m.time}</span>
                <span className="px-2.5 py-0.5 rounded-full bg-brand-ice text-brand-primary font-bold">
                  {m.attendeesCount} Peserta
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
              <div className="p-4 rounded-xl bg-slate-50 space-y-1">
                <span className="font-bold text-slate-400 uppercase text-[10px] block">Agenda Rapat</span>
                <p className="text-slate-700 leading-relaxed">{m.agenda}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 space-y-1">
                <span className="font-bold text-slate-400 uppercase text-[10px] block">Keputusan Musyawarah</span>
                <p className="text-slate-700 leading-relaxed">{m.decisions}</p>
              </div>
              <div className="p-4 rounded-xl bg-slate-50 space-y-1">
                <span className="font-bold text-slate-400 uppercase text-[10px] block">Tindak Lanjut PIC</span>
                <p className="text-slate-700 leading-relaxed">{m.followUp}</p>
              </div>
            </div>

            <div>
              <span className="font-bold text-slate-400 uppercase text-[10px] block mb-1">Catatan Jalannya Diskusi</span>
              <p className="text-xs text-slate-600 leading-relaxed bg-brand-soft p-3.5 rounded-xl border border-slate-100">
                {m.notes}
              </p>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-5 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-xl text-brand-navy">Input Notulensi Rapat Baru</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nama Rapat</label>
                <input
                  type="text"
                  required
                  value={formData.meetingName}
                  onChange={(e) => setFormData({ ...formData, meetingName: e.target.value })}
                  placeholder="Contoh: Rapat Koordinasi Panitia Makrab..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tanggal</label>
                  <input
                    type="date"
                    required
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Jumlah Peserta Hadir</label>
                  <input
                    type="number"
                    value={formData.attendeesCount}
                    onChange={(e) => setFormData({ ...formData, attendeesCount: Number(e.target.value) })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Agenda Utama</label>
                <input
                  type="text"
                  required
                  value={formData.agenda}
                  onChange={(e) => setFormData({ ...formData, agenda: e.target.value })}
                  placeholder="Pembahasan konsumsi, rundown, logistik..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Uraian Notulensi & Dinamika</label>
                <textarea
                  rows={3}
                  required
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="Catatan poin-poin yang dibahas..."
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Keputusan Rapat</label>
                <input
                  type="text"
                  required
                  value={formData.decisions}
                  onChange={(e) => setFormData({ ...formData, decisions: e.target.value })}
                  placeholder="1. Peminjaman gedung disetujui, 2. ..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tindak Lanjut / Action Items</label>
                <input
                  type="text"
                  value={formData.followUp}
                  onChange={(e) => setFormData({ ...formData, followUp: e.target.value })}
                  placeholder="Divisi acara mengonfirmasi pemateri H-3..."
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
                  Simpan Notulensi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
