'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import {
  Mail,
  Send,
  Plus,
  FileText,
  Search,
  Filter,
  Download,
  Calendar,
  Sparkles,
  CheckCircle2,
  Clock,
  X
} from 'lucide-react';

export default function CorrespondenceDashboardPage() {
  const [activeTab, setActiveTab] = useState<'incoming' | 'outgoing'>('incoming');
  const [incoming, setIncoming] = useState<any[]>([]);
  const [outgoing, setOutgoing] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [generatedNumber, setGeneratedNumber] = useState('');
  const [loading, setLoading] = useState(true);

  // New Incoming Form
  const [newIncoming, setNewIncoming] = useState({
    letterNumber: '',
    sender: '',
    letterDate: new Date().toISOString().split('T')[0],
    receivedDate: new Date().toISOString().split('T')[0],
    subject: '',
    destination: 'Ketua & Pengurus HMPSI',
    category: 'Undangan',
    status: 'Diterima',
    notes: '',
  });

  // New Outgoing Form
  const [newOutgoing, setNewOutgoing] = useState({
    letterNumber: '',
    date: new Date().toISOString().split('T')[0],
    recipient: '',
    subject: '',
    personInCharge: 'Dinda Larasati (Sekretaris)',
    template: 'Permohonan',
    status: 'Terkirim',
    notes: '',
  });

  const loadData = async () => {
    try {
      const [inc, out] = await Promise.allSettled([
        api.getIncomingLetters(),
        api.getOutgoingLetters(),
      ]);
      if (inc.status === 'fulfilled') setIncoming(inc.value || []);
      if (out.status === 'fulfilled') setOutgoing(out.value || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openOutgoingModal = async () => {
    try {
      const res = await api.generateLetterNumber();
      setGeneratedNumber(res.letterNumber);
      setNewOutgoing((prev) => ({ ...prev, letterNumber: res.letterNumber }));
    } catch (err) {}
    setIsModalOpen(true);
  };

  const handleCreateIncoming = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createIncomingLetter(newIncoming);
      setIsModalOpen(false);
      loadData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleCreateOutgoing = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createOutgoingLetter(newOutgoing);
      setIsModalOpen(false);
      loadData();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const exportLettersCSV = () => {
    const isInc = activeTab === 'incoming';
    const list = isInc ? incoming : outgoing;
    const headers = isInc
      ? ['No', 'Nomor Surat', 'Pengirim', 'Tanggal Surat', 'Perihal', 'Tujuan', 'Kategori', 'Status']
      : ['No', 'Nomor Surat', 'Tanggal', 'Tujuan/Penerima', 'Perihal', 'Penanggung Jawab', 'Template', 'Status'];

    const rows = list.map((item: any, idx: number) =>
      isInc
        ? [
            idx + 1,
            `"${item.letterNumber}"`,
            `"${item.sender}"`,
            `"${item.letterDate}"`,
            `"${item.subject}"`,
            `"${item.destination}"`,
            `"${item.category}"`,
            `"${item.status}"`,
          ]
        : [
            idx + 1,
            `"${item.letterNumber}"`,
            `"${item.date}"`,
            `"${item.recipient}"`,
            `"${item.subject}"`,
            `"${item.personInCharge}"`,
            `"${item.template}"`,
            `"${item.status}"`,
          ]
    );

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e: any) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Daftar_${isInc ? 'Surat_Masuk' : 'Surat_Keluar'}_HMPSI.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredList = (activeTab === 'incoming' ? incoming : outgoing).filter((item: any) => {
    const q = searchTerm.toLowerCase();
    return (
      item.letterNumber?.toLowerCase().includes(q) ||
      item.subject?.toLowerCase().includes(q) ||
      (item.sender && item.sender.toLowerCase().includes(q)) ||
      (item.recipient && item.recipient.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Administrasi Persuratan</span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy">
            Tata Kelola Surat Menyurat
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Pengelolaan surat masuk, penerbitan surat keluar dengan nomor surat otomatis, dan arsip disposisi.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportLettersCSV}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 flex items-center gap-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          {activeTab === 'incoming' ? (
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Catat Surat Masuk</span>
            </button>
          ) : (
            <button
              onClick={openOutgoingModal}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Terbitkan Surat Keluar</span>
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
        <button
          onClick={() => setActiveTab('incoming')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'incoming'
              ? 'bg-brand-navy text-white shadow-sm'
              : 'text-slate-600 hover:bg-white hover:text-brand-navy'
          }`}
        >
          <Mail className="w-4 h-4" />
          <span>Surat Masuk ({incoming.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('outgoing')}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
            activeTab === 'outgoing'
              ? 'bg-brand-navy text-white shadow-sm'
              : 'text-slate-600 hover:bg-white hover:text-brand-navy'
          }`}
        >
          <Send className="w-4 h-4" />
          <span>Surat Keluar ({outgoing.length})</span>
        </button>
      </div>

      {/* Search Filter */}
      <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder={`Cari surat berdasarkan perihal, nomor, atau ${activeTab === 'incoming' ? 'pengirim' : 'tujuan'}...`}
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
          />
        </div>

        <div className="text-xs text-slate-400 font-medium">
          Menampilkan <span className="text-brand-navy font-bold">{filteredList.length}</span> surat
        </div>
      </div>

      {/* Letters Table */}
      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-brand-soft border-b border-slate-100 text-slate-500 uppercase font-bold text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Nomor Surat</th>
                <th className="py-3.5 px-4">Tanggal</th>
                <th className="py-3.5 px-4">{activeTab === 'incoming' ? 'Pengirim' : 'Penerima / Tujuan'}</th>
                <th className="py-3.5 px-4">Perihal</th>
                <th className="py-3.5 px-4">{activeTab === 'incoming' ? 'Kategori' : 'Template'}</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Catatan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredList.map((letter: any) => (
                <tr key={letter.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-bold text-brand-navy">
                    {letter.letterNumber}
                  </td>
                  <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">
                    {letter.letterDate || letter.date}
                  </td>
                  <td className="py-3.5 px-4 font-semibold text-brand-navy">
                    {letter.sender || letter.recipient}
                  </td>
                  <td className="py-3.5 px-4 text-slate-600 max-w-xs line-clamp-1 leading-relaxed">
                    {letter.subject}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 text-[10px] font-bold rounded bg-brand-ice text-brand-primary">
                      {letter.category || letter.template}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
                        letter.status === 'Selesai' || letter.status === 'Terkirim'
                          ? 'bg-emerald-50 text-emerald-700'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {letter.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-slate-400 text-[11px] max-w-xs truncate">
                    {letter.notes || '-'}
                  </td>
                </tr>
              ))}

              {filteredList.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-400 text-xs">
                    Tidak ada surat yang sesuai dengan pencarian.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Catat Surat Masuk / Terbitkan Surat Keluar */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-xl text-brand-navy">
                {activeTab === 'incoming' ? 'Catat Surat Masuk' : 'Terbitkan Surat Keluar'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            {activeTab === 'incoming' ? (
              <form onSubmit={handleCreateIncoming} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nomor Surat Masuk</label>
                  <input
                    type="text"
                    required
                    value={newIncoming.letterNumber}
                    onChange={(e) => setNewIncoming({ ...newIncoming, letterNumber: e.target.value })}
                    placeholder="042/BEM-FIKOM/EXT/VI/2026"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-mono focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Pengirim / Instansi</label>
                    <input
                      type="text"
                      required
                      value={newIncoming.sender}
                      onChange={(e) => setNewIncoming({ ...newIncoming, sender: e.target.value })}
                      placeholder="BEM FIKOM"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Kategori</label>
                    <select
                      value={newIncoming.category}
                      onChange={(e) => setNewIncoming({ ...newIncoming, category: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                    >
                      <option value="Undangan">Undangan</option>
                      <option value="Pemberitahuan">Pemberitahuan</option>
                      <option value="Permohonan">Permohonan</option>
                      <option value="Kerjasama">Kerjasama</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Perihal Surat</label>
                  <input
                    type="text"
                    required
                    value={newIncoming.subject}
                    onChange={(e) => setNewIncoming({ ...newIncoming, subject: e.target.value })}
                    placeholder="Undangan rapat koordinasi ormawa..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tanggal Surat</label>
                    <input
                      type="date"
                      required
                      value={newIncoming.letterDate}
                      onChange={(e) => setNewIncoming({ ...newIncoming, letterDate: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tanggal Diterima</label>
                    <input
                      type="date"
                      required
                      value={newIncoming.receivedDate}
                      onChange={(e) => setNewIncoming({ ...newIncoming, receivedDate: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Catatan Tindak Lanjut</label>
                  <textarea
                    rows={2}
                    value={newIncoming.notes}
                    onChange={(e) => setNewIncoming({ ...newIncoming, notes: e.target.value })}
                    placeholder="Contoh: Dihadiri oleh Wakil Ketua Umum pada tanggal..."
                    className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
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
                    Simpan Surat Masuk
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleCreateOutgoing} className="space-y-4">
                <div className="p-3.5 rounded-xl bg-brand-soft border border-slate-200 space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400">Nomor Surat Otomatis</span>
                  <p className="text-sm font-mono font-bold text-brand-primary">{newOutgoing.letterNumber}</p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tujuan / Penerima</label>
                    <input
                      type="text"
                      required
                      value={newOutgoing.recipient}
                      onChange={(e) => setNewOutgoing({ ...newOutgoing, recipient: e.target.value })}
                      placeholder="Ketua Program Studi SI"
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Template Format</label>
                    <select
                      value={newOutgoing.template}
                      onChange={(e) => setNewOutgoing({ ...newOutgoing, template: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                    >
                      <option value="Undangan">Undangan</option>
                      <option value="Permohonan">Permohonan Izin / Ruangan</option>
                      <option value="Surat Tugas">Surat Tugas Panitia</option>
                      <option value="Kerja sama">Kerjasama / Sponsorship</option>
                      <option value="Pemberitahuan">Pemberitahuan Kegiatan</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Perihal Surat Keluar</label>
                  <input
                    type="text"
                    required
                    value={newOutgoing.subject}
                    onChange={(e) => setNewOutgoing({ ...newOutgoing, subject: e.target.value })}
                    placeholder="Permohonan peminjaman laboratorium komputer..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tanggal Surat</label>
                    <input
                      type="date"
                      required
                      value={newOutgoing.date}
                      onChange={(e) => setNewOutgoing({ ...newOutgoing, date: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Penanggung Jawab</label>
                    <input
                      type="text"
                      required
                      value={newOutgoing.personInCharge}
                      onChange={(e) => setNewOutgoing({ ...newOutgoing, personInCharge: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                    />
                  </div>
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
                    Terbitkan Nomor & Simpan
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
