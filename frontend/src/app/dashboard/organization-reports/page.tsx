'use client';

import React, { useEffect, useState } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight, 
  Calendar, 
  Users, 
  ShieldAlert, 
  Download,
  Clock,
  Layers,
  PieChart as PieChartIcon
} from 'lucide-react';
import { api } from '@/services/api';
import { 
  IncomingLetter,
  OutgoingLetter, 
  AttendanceSession, 
  FinancialTransaction, 
  Period 
} from '@/types';

export default function OrganizationReportsPage() {
  const [incomingLetters, setIncomingLetters] = useState<IncomingLetter[]>([]);
  const [outgoingLetters, setOutgoingLetters] = useState<OutgoingLetter[]>([]);
  const [sessions, setSessions] = useState<AttendanceSession[]>([]);
  const [transactions, setTransactions] = useState<FinancialTransaction[]>([]);
  const [activePeriod, setActivePeriod] = useState<Period | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [incData, outData, sesData, transData, perData] = await Promise.all([
          api.getIncomingLetters().catch(() => []),
          api.getOutgoingLetters().catch(() => []),
          api.getAttendanceSessions().catch(() => []),
          api.getTransactions().catch(() => []),
          api.getActivePeriod().catch(() => null),
        ]);
        setIncomingLetters(incData || []);
        setOutgoingLetters(outData || []);
        setSessions(sesData || []);
        setTransactions(transData || []);
        setActivePeriod(perData || null);
      } catch (err) {
        console.error('Failed to load report data:', err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const totalLetters = incomingLetters.length + outgoingLetters.length;
  const totalIncome = transactions
    .filter((t: any) => t.type === 'Pemasukan' || t.type === 'income')
    .reduce((sum, t: any) => sum + Number(t.amount || 0), 0);
  const totalExpense = transactions
    .filter((t: any) => t.type === 'Pengeluaran' || t.type === 'expense')
    .reduce((sum, t: any) => sum + Number(t.amount || 0), 0);
  const currentBalance = totalIncome - totalExpense;

  const totalSessions = sessions.length;
  const activeSessions = sessions.filter((s) => s.status === 'open').length;

  const formatIDR = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(val);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-royal-50 text-royal-700 rounded-xl">
              <PieChartIcon className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold font-heading text-slate-900 tracking-tight">
                Laporan & Tata Kelola Organisasi
              </h1>
              <p className="text-sm text-slate-500 mt-0.5">
                Ringkasan eksekutif read-only lintas divisi untuk pengawasan kepengurusan{' '}
                <span className="font-semibold text-royal-700">
                  {activePeriod?.cabinetName || 'HMPSI'} ({activePeriod?.name || '2025/2026'})
                </span>
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 text-sm font-medium rounded-lg hover:bg-slate-50 transition shadow-sm"
          >
            <Download className="w-4 h-4 text-slate-500" />
            Cetak / Ekspor PDF
          </button>
        </div>
      </div>

      {/* Notice Banner */}
      <div className="p-4 bg-blue-50/60 border border-blue-200/80 rounded-xl flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="text-xs text-blue-900 leading-relaxed">
          <strong>Prinsip Tata Kelola (PRD v1.2 Bagian 27.8):</strong> Administrator bertindak sebagai pengawas tata kelola dan eksekutif organisasi. Halaman ini menyajikan data terkonsolidasi dari divisi operasional (Sekretariat dan Kebendaharaan) secara transparan tanpa mengubah data secara langsung.
        </div>
      </div>

      {/* Executive KPI Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Kas & Keuangan */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-bl-full pointer-events-none -mr-4 -mt-4 opacity-70"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Kas & Keuangan</span>
            <div className="p-2 bg-emerald-100/70 text-emerald-700 rounded-lg">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 font-heading">
            {formatIDR(currentBalance)}
          </div>
          <div className="text-xs text-slate-500 mt-1 mb-4">Saldo Kas Berjalan Organisasi</div>
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
            <div className="flex items-center gap-1.5 text-emerald-600 font-medium">
              <ArrowDownRight className="w-4 h-4" />
              <span>Masuk: {formatIDR(totalIncome)}</span>
            </div>
            <div className="flex items-center gap-1.5 text-rose-600 font-medium">
              <ArrowUpRight className="w-4 h-4" />
              <span>Keluar: {formatIDR(totalExpense)}</span>
            </div>
          </div>
        </div>

        {/* Administrasi Persuratan */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full pointer-events-none -mr-4 -mt-4 opacity-70"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Arsip Persuratan</span>
            <div className="p-2 bg-blue-100/70 text-blue-700 rounded-lg">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 font-heading">
            {totalLetters} <span className="text-sm font-normal text-slate-500">Berkas</span>
          </div>
          <div className="text-xs text-slate-500 mt-1 mb-4">Total Surat Masuk & Keluar Tercatat</div>
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
            <div className="text-slate-600">
              <span className="font-semibold text-slate-800">{incomingLetters.length}</span> Surat Masuk
            </div>
            <div className="text-slate-600">
              <span className="font-semibold text-slate-800">{outgoingLetters.length}</span> Surat Keluar
            </div>
          </div>
        </div>

        {/* Presensi Kegiatan */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-24 h-24 bg-purple-50 rounded-bl-full pointer-events-none -mr-4 -mt-4 opacity-70"></div>
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Aktivitas Presensi</span>
            <div className="p-2 bg-purple-100/70 text-purple-700 rounded-lg">
              <CheckCircle2 className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-black text-slate-900 font-heading">
            {totalSessions} <span className="text-sm font-normal text-slate-500">Sesi</span>
          </div>
          <div className="text-xs text-slate-500 mt-1 mb-4">Agenda Kegiatan dengan Sesi Presensi</div>
          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-100 text-xs">
            <div className="text-slate-600">
              <span className="font-semibold text-emerald-600">{activeSessions}</span> Sesi Aktif
            </div>
            <div className="text-slate-600">
              <span className="font-semibold text-slate-800">{totalLetters}</span> Arsip Terverifikasi
            </div>
          </div>
        </div>
      </div>

      {/* Two Column Section: Persuratan & Keuangan Recent Stream */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Correspondence Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900">Arsip Persuratan Terkini</h2>
              <p className="text-xs text-slate-500">Dikelola oleh Sekretariat HMPSI</p>
            </div>
            <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full">
              Read-Only
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {incomingLetters.slice(0, 3).map((l) => (
              <div key={l.id} className="py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{l.subject}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                    <span className="font-mono text-[11px] text-slate-600">{l.letterNumber}</span>
                    <span>•</span>
                    <span>{l.sender}</span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <span className="inline-block px-2 py-0.5 text-[11px] font-semibold rounded-md bg-blue-50 text-blue-700 border border-blue-200">
                    Masuk
                  </span>
                  <div className="text-[10px] text-slate-400 mt-1">{l.letterDate}</div>
                </div>
              </div>
            ))}
            {outgoingLetters.slice(0, 2).map((l) => (
              <div key={l.id} className="py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{l.subject}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                    <span className="font-mono text-[11px] text-slate-600">{l.letterNumber}</span>
                    <span>•</span>
                    <span>{l.recipient}</span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <span className="inline-block px-2 py-0.5 text-[11px] font-semibold rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Keluar
                  </span>
                  <div className="text-[10px] text-slate-400 mt-1">{l.date}</div>
                </div>
              </div>
            ))}
            {totalLetters === 0 && (
              <p className="text-xs text-slate-400 py-4 text-center">Belum ada data persuratan.</p>
            )}
          </div>
        </div>

        {/* Financial Flow Summary */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-base font-bold text-slate-900">Histori Transaksi Keuangan</h2>
              <p className="text-xs text-slate-500">Dikelola oleh Bendahara HMPSI</p>
            </div>
            <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full">
              Read-Only
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {transactions.slice(0, 5).map((t) => (
              <div key={t.id} className="py-3 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-slate-800 truncate">{t.description}</p>
                  <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                    <span className="capitalize">{t.category}</span>
                    <span>•</span>
                    <span>{t.date}</span>
                  </div>
                </div>
                <div className="shrink-0 text-right">
                  <span
                    className={`text-sm font-bold ${
                      t.type === 'income' ? 'text-emerald-600' : 'text-rose-600'
                    }`}
                  >
                    {t.type === 'income' ? '+' : '-'} {formatIDR(Number(t.amount))}
                  </span>
                  <div className="text-[10px] text-slate-400 mt-0.5 capitalize">{t.paymentMethod}</div>
                </div>
              </div>
            ))}
            {transactions.length === 0 && (
              <p className="text-xs text-slate-400 py-4 text-center">Belum ada transaksi tercatat.</p>
            )}
          </div>
        </div>
      </div>

      {/* Attendance Activity Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-base font-bold text-slate-900">Agenda & Monitoring Sesi Presensi</h2>
            <p className="text-xs text-slate-500">Rekap kehadiran fungsionaris dan peserta kegiatan</p>
          </div>
          <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-medium rounded-full">
            Read-Only
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
              <tr>
                <th className="px-4 py-3 rounded-l-lg">Nama Kegiatan</th>
                <th className="px-4 py-3">Tanggal & Waktu</th>
                <th className="px-4 py-3">Lokasi</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 rounded-r-lg">Kode Akses</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sessions.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3 font-medium text-slate-800">{s.title}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">{s.date} • {s.startTime} - {s.endTime}</td>
                  <td className="px-4 py-3 text-xs text-slate-600">{s.location || '-'}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-block px-2 py-0.5 text-xs font-medium rounded-full ${
                        s.status === 'open'
                          ? 'bg-emerald-50 text-emerald-700'
                          : s.status === 'closed'
                          ? 'bg-slate-100 text-slate-600'
                          : 'bg-amber-50 text-amber-700'
                      }`}
                    >
                      {s.status === 'open' ? 'Berjalan' : s.status === 'closed' ? 'Selesai' : 'Terjadwal'}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-royal-700 font-semibold">
                    {s.qrCode || s.code || '-'}
                  </td>
                </tr>
              ))}
              {sessions.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-xs text-slate-400">
                    Belum ada sesi presensi yang dibuat oleh Sekretaris.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
