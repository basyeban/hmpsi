'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { AttendanceSession, AttendanceRecord } from '@/types';
import {
  QrCode,
  Plus,
  CheckCircle2,
  XCircle,
  Download,
  Search,
  Clock,
  MapPin,
  Calendar,
  UserPlus,
  RefreshCw,
  Edit,
  Save,
  AlertCircle,
  X
} from 'lucide-react';
import QRCode from 'qrcode';

export default function AttendanceDashboardPage() {
  const [sessions, setSessions] = useState<AttendanceSession[]>([]);
  const [activeSession, setActiveSession] = useState<any>(null);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [isCreatingSession, setIsCreatingSession] = useState(false);
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const [isCorrectionModalOpen, setIsCorrectionModalOpen] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // New session form
  const [newSession, setNewSession] = useState({
    title: '',
    eventName: '',
    date: new Date().toISOString().split('T')[0],
    startTime: '19:00',
    endTime: '21:30',
    location: 'Ruang Rapat SC & Online',
  });

  // Manual entry form
  const [manualEntry, setManualEntry] = useState({
    studentName: '',
    nim: '',
    status: 'Hadir',
    notes: 'Presensi manual sekretariat',
  });

  // Correction entry form (PRD 27.2)
  const [correctionEntry, setCorrectionEntry] = useState({
    status: 'Hadir',
    notes: '',
    correctionReason: '',
  });

  const loadSessions = async () => {
    try {
      const data = await api.getAttendanceSessions();
      setSessions(data || []);
      if (data && data.length > 0) {
        const current = activeSession ? data.find((s: any) => s.id === activeSession.id) || data[0] : data[0];
        loadSessionDetails(current.id);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const loadSessionDetails = async (sessionId: string) => {
    try {
      const details = await api.getAttendanceSession(sessionId);
      setActiveSession(details);

      if (details.qrToken) {
        const qrUrl = `${window.location.origin}/presensi-qr?token=${details.qrToken}`;
        const url = await QRCode.toDataURL(qrUrl, { width: 300, margin: 2 });
        setQrDataUrl(url);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadSessions();
  }, []);

  const handleCreateSession = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createAttendanceSession(newSession);
      setIsCreatingSession(false);
      loadSessions();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleToggleActive = async (sessionId: string) => {
    try {
      await api.toggleAttendanceSession(sessionId);
      loadSessionDetails(sessionId);
      loadSessions();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeSession) return;
    try {
      await api.recordManualAttendance(activeSession.id, manualEntry);
      setIsManualModalOpen(false);
      setManualEntry({ studentName: '', nim: '', status: 'Hadir', notes: '' });
      loadSessionDetails(activeSession.id);
    } catch (err: any) {
      alert(err.message);
    }
  };

  const openCorrectionModal = (record: any) => {
    setSelectedRecord(record);
    setCorrectionEntry({
      status: record.status || 'Hadir',
      notes: record.notes || '',
      correctionReason: '',
    });
    setIsCorrectionModalOpen(true);
  };

  const handleCorrectionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRecord) return;

    if (!correctionEntry.correctionReason.trim()) {
      alert('Harap isi alasan koreksi presensi.');
      return;
    }

    try {
      await api.correctAttendance(selectedRecord.id, {
        status: correctionEntry.status,
        notes: correctionEntry.notes,
        correctionReason: correctionEntry.correctionReason,
      });

      setIsCorrectionModalOpen(false);
      setSelectedRecord(null);
      if (activeSession) loadSessionDetails(activeSession.id);
    } catch (err: any) {
      alert(err.message || 'Gagal menyimpan koreksi presensi.');
    }
  };

  const exportAttendanceCSV = () => {
    if (!activeSession || !activeSession.attendees) return;
    const headers = ['No', 'Nama Mahasiswa', 'NIM', 'Status', 'Waktu Presensi', 'Koreksi Oleh', 'Alasan Koreksi', 'Catatan'];
    const rows = activeSession.attendees.map((rec: any, index: number) => [
      index + 1,
      `"${rec.studentName}"`,
      `"${rec.nim}"`,
      `"${rec.status}"`,
      `"${new Date(rec.timestamp).toLocaleString('id-ID')}"`,
      `"${rec.correctedBy || '-'}"`,
      `"${rec.correctionReason || '-'}"`,
      `"${rec.notes || ''}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e: any) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Rekap_Presensi_${activeSession.title.replace(/\s+/g, '_')}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredAttendees = (activeSession?.attendees || []).filter((a: any) => {
    return (
      a.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.nim.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Administrasi & Kehadiran (PRD 27.2)</span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy">
            Presensi Digital & Barcode QR
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Validasi presensi realtime anti-duplikasi, barcode proyektor, serta fitur koreksi status in-place ber-audit log.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsCreatingSession(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Sesi Presensi Baru</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Session Selector / QR View + Attendees List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Sesi Aktif & QR Display */}
        <div className="lg:col-span-5 space-y-6">
          {activeSession ? (
            <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-md space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[10px] uppercase font-bold text-slate-400">Sesi Terpilih</span>
                  <h3 className="font-heading font-bold text-lg text-brand-navy mt-0.5">{activeSession.title}</h3>
                  <p className="text-xs text-slate-500">{activeSession.eventName}</p>
                </div>
                <button
                  onClick={() => handleToggleActive(activeSession.id)}
                  className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                    activeSession.isActive
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-rose-50 text-rose-700 border border-rose-200'
                  }`}
                >
                  {activeSession.isActive ? 'Sesi BUKA' : 'Sesi TUTUP'}
                </button>
              </div>

              {/* QR Display */}
              <div className="p-6 rounded-2xl bg-brand-soft border border-slate-100 flex flex-col items-center justify-center text-center space-y-3">
                {qrDataUrl ? (
                  <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200">
                    <img src={qrDataUrl} alt="QR Code Presensi" className="w-56 h-56 object-contain" />
                  </div>
                ) : (
                  <div className="w-56 h-56 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-400">
                    Memuat QR...
                  </div>
                )}

                <div>
                  <span className="text-xs text-slate-500 font-medium">Kode Token Sesi:</span>
                  <p className="text-lg font-mono font-extrabold text-brand-primary tracking-widest uppercase">
                    {activeSession.qrToken}
                  </p>
                </div>
                <p className="text-[11px] text-slate-400 max-w-xs">
                  Scan kode QR melalui kamera ponsel mahasiswa atau buka tautan presensi mandiri.
                </p>
              </div>

              {/* Session Meta */}
              <div className="grid grid-cols-2 gap-3 p-4 rounded-xl bg-slate-50 border border-slate-100 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <Calendar className="w-3.5 h-3.5 text-brand-cyan" />
                  <span>{activeSession.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-brand-cyan" />
                  <span>{activeSession.startTime} - {activeSession.endTime}</span>
                </div>
                <div className="flex items-center gap-2 col-span-2">
                  <MapPin className="w-3.5 h-3.5 text-brand-cyan" />
                  <span className="truncate">{activeSession.location}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 bg-white rounded-3xl border border-slate-100 text-center text-xs text-slate-400">
              Belum ada sesi presensi yang dipilih.
            </div>
          )}

          {/* Sesi List Quick Switcher */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block">Daftar Sesi Lainnya</span>
            <div className="space-y-2 max-h-56 overflow-y-auto">
              {sessions.map((s) => (
                <button
                  key={s.id}
                  onClick={() => loadSessionDetails(s.id)}
                  className={`w-full text-left p-3 rounded-xl border text-xs font-semibold flex items-center justify-between transition-all ${
                    activeSession?.id === s.id
                      ? 'border-brand-primary bg-brand-ice/50 text-brand-navy font-bold'
                      : 'border-slate-100 hover:bg-slate-50 text-slate-600'
                  }`}
                >
                  <div className="truncate mr-2">
                    <p className="truncate">{s.title}</p>
                    <span className="text-[10px] text-slate-400 font-normal">{s.date} &bull; {s.totalAttendees || 0} Hadir</span>
                  </div>
                  <span
                    className={`px-2 py-0.5 text-[9px] font-bold rounded-full ${
                      s.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {s.isActive ? 'Buka' : 'Tutup'}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Rekapitulasi Peserta Hadir */}
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-7 border border-slate-200 shadow-md space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-heading font-bold text-lg text-brand-navy">Daftar Kehadiran Peserta</h3>
                <span className="px-2.5 py-0.5 text-xs font-bold rounded-full bg-brand-ice text-brand-primary">
                  {activeSession?.attendees?.length || 0} Terdata
                </span>
              </div>
              <p className="text-xs text-slate-500">Rekapitulasi mahasiswa yang telah tervalidasi</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setIsManualModalOpen(true)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-brand-primary bg-brand-ice hover:bg-brand-ice/80 transition-colors flex items-center gap-1.5"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Input Manual</span>
              </button>

              <button
                onClick={exportAttendanceCSV}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export CSV</span>
              </button>
            </div>
          </div>

          {/* Search bar */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari berdasarkan nama atau NIM..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
            />
          </div>

          {/* Attendance Table with Correction Action */}
          <div className="border border-slate-200 rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-brand-soft border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px]">
                  <tr>
                    <th className="py-3 px-4">No</th>
                    <th className="py-3 px-4">Nama Mahasiswa</th>
                    <th className="py-3 px-4">NIM</th>
                    <th className="py-3 px-4">Status</th>
                    <th className="py-3 px-4">Waktu</th>
                    <th className="py-3 px-4 text-center">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredAttendees.map((att: any, idx: number) => (
                    <tr key={att.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4 font-mono text-slate-400">{idx + 1}</td>
                      <td className="py-3 px-4 font-semibold text-brand-navy">
                        <div>{att.studentName}</div>
                        {att.isCorrected && (
                          <span className="inline-block px-1.5 py-0.2 text-[9px] font-bold rounded bg-purple-50 text-purple-700 mt-0.5">
                            Terkoreksi: {att.correctionReason}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 font-mono text-slate-500">{att.nim}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
                            att.status === 'Hadir'
                              ? 'bg-emerald-50 text-emerald-700'
                              : att.status === 'Izin'
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          {att.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-slate-400 font-mono text-[11px]">
                        {new Date(att.timestamp).toLocaleTimeString('id-ID')} WIB
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => openCorrectionModal(att)}
                          className="px-2.5 py-1 text-[11px] font-semibold text-brand-primary bg-brand-ice hover:bg-brand-ice/80 rounded-lg transition inline-flex items-center gap-1"
                          title="Koreksi data presensi"
                        >
                          <Edit className="w-3 h-3" />
                          <span>Koreksi</span>
                        </button>
                      </td>
                    </tr>
                  ))}

                  {filteredAttendees.length === 0 && (
                    <tr>
                      <td colSpan={6} className="py-8 text-center text-slate-400 text-xs">
                        Belum ada peserta yang presensi pada sesi ini.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Koreksi Presensi (PRD 27.2) */}
      {isCorrectionModalOpen && selectedRecord && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-lg text-brand-navy">Koreksi Data Presensi</h3>
                <p className="text-xs text-slate-500">
                  {selectedRecord.studentName} ({selectedRecord.nim})
                </p>
              </div>
              <button onClick={() => setIsCorrectionModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCorrectionSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Status Baru</label>
                <select
                  value={correctionEntry.status}
                  onChange={(e) => setCorrectionEntry({ ...correctionEntry, status: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                >
                  <option value="Hadir">Hadir</option>
                  <option value="Izin">Izin</option>
                  <option value="Sakit">Sakit</option>
                  <option value="Alpa">Alpa</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Alasan Koreksi <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={2}
                  required
                  value={correctionEntry.correctionReason}
                  onChange={(e) => setCorrectionEntry({ ...correctionEntry, correctionReason: e.target.value })}
                  placeholder="Contoh: Kesalahan input panitia, bukti surat dokter terlampir..."
                  className="w-full px-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Catatan Tambahan</label>
                <input
                  type="text"
                  value={correctionEntry.notes}
                  onChange={(e) => setCorrectionEntry({ ...correctionEntry, notes: e.target.value })}
                  placeholder="Catatan opsional..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCorrectionModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition"
                >
                  <Save className="w-4 h-4" />
                  Simpan Koreksi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Buat Sesi Baru */}
      {isCreatingSession && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-xl text-brand-navy">Buat Sesi Presensi Baru</h3>
              <button onClick={() => setIsCreatingSession(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateSession} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Judul Sesi Presensi</label>
                <input
                  type="text"
                  required
                  value={newSession.title}
                  onChange={(e) => setNewSession({ ...newSession, title: e.target.value })}
                  placeholder="Contoh: Presensi Seminar Nasional SI-FEST"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nama Acara / Kegiatan</label>
                <input
                  type="text"
                  required
                  value={newSession.eventName}
                  onChange={(e) => setNewSession({ ...newSession, eventName: e.target.value })}
                  placeholder="SI-FEST 2026"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tanggal</label>
                  <input
                    type="date"
                    required
                    value={newSession.date}
                    onChange={(e) => setNewSession({ ...newSession, date: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Lokasi</label>
                  <input
                    type="text"
                    required
                    value={newSession.location}
                    onChange={(e) => setNewSession({ ...newSession, location: e.target.value })}
                    placeholder="Auditorium"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Waktu Mulai</label>
                  <input
                    type="text"
                    value={newSession.startTime}
                    onChange={(e) => setNewSession({ ...newSession, startTime: e.target.value })}
                    placeholder="08:30"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Waktu Selesai</label>
                  <input
                    type="text"
                    value={newSession.endTime}
                    onChange={(e) => setNewSession({ ...newSession, endTime: e.target.value })}
                    placeholder="12:00"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsCreatingSession(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy"
                >
                  Terbitkan Sesi & Generate Token
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Input Manual */}
      {isManualModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-lg text-brand-navy">Catat Presensi Manual</h3>
              <button onClick={() => setIsManualModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleManualSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nama Mahasiswa</label>
                <input
                  type="text"
                  required
                  value={manualEntry.studentName}
                  onChange={(e) => setManualEntry({ ...manualEntry, studentName: e.target.value })}
                  placeholder="Nama lengkap"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">NIM Mahasiswa</label>
                <input
                  type="text"
                  required
                  value={manualEntry.nim}
                  onChange={(e) => setManualEntry({ ...manualEntry, nim: e.target.value })}
                  placeholder="220101001"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Status Kehadiran</label>
                <select
                  value={manualEntry.status}
                  onChange={(e) => setManualEntry({ ...manualEntry, status: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                >
                  <option value="Hadir">Hadir</option>
                  <option value="Izin">Izin</option>
                  <option value="Sakit">Sakit</option>
                </select>
              </div>

              <div className="pt-3 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsManualModalOpen(false)}
                  className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary"
                >
                  Simpan Presensi
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
