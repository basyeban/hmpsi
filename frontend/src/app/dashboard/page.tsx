'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { api } from '@/services/api';
import {
  Briefcase,
  Calendar,
  Users,
  DollarSign,
  QrCode,
  Mail,
  FileText,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Archive
} from 'lucide-react';

export default function DashboardOverviewPage() {
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [finance, setFinance] = useState<any>(null);
  const [programs, setPrograms] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [incomingLetters, setIncomingLetters] = useState<any[]>([]);
  const [outgoingLetters, setOutgoingLetters] = useState<any[]>([]);
  const [sessions, setSessions] = useState<any[]>([]);
  const [auditLogs, setAuditLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userJson = localStorage.getItem('hmpsi_user');
    if (userJson) {
      try {
        setCurrentUser(JSON.parse(userJson));
      } catch (e) {}
    }

    async function loadStats() {
      try {
        const [finRes, progRes, evtRes, incRes, outRes, sessRes, logRes] = await Promise.allSettled([
          api.getFinanceOverview(),
          api.getPrograms(),
          api.getEvents(),
          api.getIncomingLetters(),
          api.getOutgoingLetters(),
          api.getAttendanceSessions(),
          api.getAuditLogs(),
        ]);

        if (finRes.status === 'fulfilled') setFinance(finRes.value);
        if (progRes.status === 'fulfilled') setPrograms(progRes.value || []);
        if (evtRes.status === 'fulfilled') setEvents(evtRes.value || []);
        if (incRes.status === 'fulfilled') setIncomingLetters(incRes.value || []);
        if (outRes.status === 'fulfilled') setOutgoingLetters(outRes.value || []);
        if (sessRes.status === 'fulfilled') setSessions(sessRes.value || []);
        if (logRes.status === 'fulfilled') setAuditLogs(logRes.value || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadStats();
  }, []);

  const role = currentUser?.role || 'ADMIN';

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-brand-navy via-brand-primary to-brand-navy text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 diagonal-accent opacity-20 pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/10 text-brand-cyan">
              Workspace &bull; {role}
            </span>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-white">
              Selamat Datang, {currentUser?.fullName || 'Pengurus HMPSI'}
            </h1>
            <p className="text-slate-300 text-xs sm:text-sm max-w-xl">
              Sistem manajemen terpadu HMPSI Digital periode 2026/2027. Kelola data administrasi, presensi digital,
              keuangan kas, dan rekam jejak organisasi Anda secara efisien.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="px-4 py-2.5 rounded-xl text-xs font-semibold text-brand-navy bg-white hover:bg-slate-100 shadow-sm transition-all"
            >
              Buka Website Publik
            </Link>
          </div>
        </div>
      </div>

      {/* ROLE 1: ADMIN OVERVIEW (Full Organization Summary) */}
      {role === 'ADMIN' && (
        <div className="space-y-8">
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Program Kerja</span>
                <div className="w-8 h-8 rounded-lg bg-brand-ice flex items-center justify-center text-brand-primary">
                  <Briefcase className="w-4 h-4" />
                </div>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-brand-navy">{programs.length}</p>
                <p className="text-xs text-slate-500 mt-1">
                  {programs.filter((p) => p.status === 'Berlangsung').length} proker sedang berjalan
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Agenda Kegiatan</span>
                <div className="w-8 h-8 rounded-lg bg-brand-ice flex items-center justify-center text-brand-primary">
                  <Calendar className="w-4 h-4" />
                </div>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-brand-navy">{events.length}</p>
                <p className="text-xs text-slate-500 mt-1">
                  {events.filter((e) => e.status === 'Mendatang').length} agenda mendatang
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Presensi Sesi</span>
                <div className="w-8 h-8 rounded-lg bg-brand-ice flex items-center justify-center text-brand-primary">
                  <QrCode className="w-4 h-4" />
                </div>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-brand-navy">{sessions.length}</p>
                <p className="text-xs text-slate-500 mt-1">
                  {sessions.filter((s) => s.isActive).length} sesi presensi aktif
                </p>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Saldo Kas Kasir</span>
                <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <DollarSign className="w-4 h-4" />
                </div>
              </div>
              <div>
                <p className="text-2xl font-extrabold text-brand-navy">
                  Rp {Number(finance?.balances?.currentBalance || 12250000).toLocaleString('id-ID')}
                </p>
                <p className="text-xs text-emerald-600 font-semibold mt-1">Kas Terverifikasi</p>
              </div>
            </div>
          </div>

          {/* 2 Column Section: Recent Activities & Audit Trail */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7 bg-white p-6 sm:p-7 rounded-3xl border border-slate-100 shadow-xs space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-bold text-lg text-brand-navy">Program Kerja Utama</h3>
                  <p className="text-xs text-slate-500">Linimasa progres aktivitas kabinet aktif</p>
                </div>
                <Link
                  href="/dashboard/work-programs"
                  className="text-xs font-bold text-brand-primary hover:underline flex items-center gap-1"
                >
                  <span>Kelola</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-4">
                {programs.slice(0, 3).map((prog) => (
                  <div key={prog.id} className="p-4 rounded-xl bg-brand-soft border border-slate-100 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-brand-navy">{prog.name}</span>
                      <span className="text-xs font-bold text-brand-cyan">{prog.progressPercent}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-brand-primary rounded-full"
                        style={{ width: `${prog.progressPercent}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[11px] text-slate-500 pt-1">
                      <span>Divisi: {prog.division}</span>
                      <span>Status: {prog.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Audit Logs Column */}
            <div className="lg:col-span-5 bg-white p-6 sm:p-7 rounded-3xl border border-slate-100 shadow-xs space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heading font-bold text-lg text-brand-navy">Audit Trail Terbaru</h3>
                  <p className="text-xs text-slate-500">Aktivitas perubahan data sistem</p>
                </div>
                <Link
                  href="/dashboard/audit-logs"
                  className="text-xs font-bold text-brand-primary hover:underline flex items-center gap-1"
                >
                  <span>Lihat Semua</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="space-y-3">
                {auditLogs.slice(0, 4).map((log) => (
                  <div key={log.id} className="p-3.5 rounded-xl border border-slate-100 bg-white text-xs space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-brand-navy">{log.userName}</span>
                      <span className="text-[10px] text-slate-400">
                        {new Date(log.timestamp).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB
                      </span>
                    </div>
                    <p className="text-slate-600 line-clamp-2 leading-relaxed">{log.summary}</p>
                    <span className="inline-block px-1.5 py-0.5 text-[9px] font-bold rounded bg-slate-100 text-slate-600">
                      {log.module} &bull; {log.action}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ROLE 2: SEKRETARIS OVERVIEW (Administration Workspace) */}
      {role === 'SEKRETARIS' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Surat Masuk</span>
              <p className="text-2xl font-extrabold text-brand-navy">{incomingLetters.length}</p>
              <p className="text-xs text-slate-500">Surat masuk tercatat</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Surat Keluar</span>
              <p className="text-2xl font-extrabold text-brand-navy">{outgoingLetters.length}</p>
              <p className="text-xs text-slate-500">Nomor surat resmi terbit</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Sesi Presensi QR</span>
              <p className="text-2xl font-extrabold text-brand-navy">{sessions.length}</p>
              <p className="text-xs text-slate-500">Sesi absensi kegiatan</p>
            </div>
            <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Notulensi Rapat</span>
              <p className="text-2xl font-extrabold text-brand-navy">1</p>
              <p className="text-xs text-slate-500">Rapat pleno & koordinasi</p>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-xl text-brand-navy">Aksi Administrasi Cepat</h3>
                <p className="text-xs text-slate-500">Pintasan tugas operasional sekretaris</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Link
                href="/dashboard/correspondence"
                className="p-5 rounded-2xl border border-slate-200 hover:border-brand-primary hover:bg-brand-ice/40 transition-all space-y-2 group"
              >
                <Mail className="w-6 h-6 text-brand-primary group-hover:scale-105 transition-transform" />
                <h4 className="font-bold text-sm text-brand-navy">Penerbitan Surat Keluar</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Generate nomor surat otomatis format resmi dan unduh arsip permohonan/tugas.
                </p>
              </Link>

              <Link
                href="/dashboard/attendance"
                className="p-5 rounded-2xl border border-slate-200 hover:border-brand-primary hover:bg-brand-ice/40 transition-all space-y-2 group"
              >
                <QrCode className="w-6 h-6 text-brand-cyan group-hover:scale-105 transition-transform" />
                <h4 className="font-bold text-sm text-brand-navy">Buat Sesi Presensi QR</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Buka sesi absensi barcode/token kegiatan dan rekap kehadiran mahasiswa.
                </p>
              </Link>

              <Link
                href="/dashboard/meeting-notes"
                className="p-5 rounded-2xl border border-slate-200 hover:border-brand-primary hover:bg-brand-ice/40 transition-all space-y-2 group"
              >
                <FileText className="w-6 h-6 text-brand-primary group-hover:scale-105 transition-transform" />
                <h4 className="font-bold text-sm text-brand-navy">Input Notulensi Rapat</h4>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Catat hasil keputusan pleno, daftar hadir, dan tindak lanjut program.
                </p>
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ROLE 3: BENDAHARA OVERVIEW (Treasury Workspace) */}
      {role === 'BENDAHARA' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Pemasukan</span>
              <p className="text-2xl font-extrabold text-emerald-600">
                Rp {Number(finance?.balances?.totalIncome || 18450000).toLocaleString('id-ID')}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-emerald-600">
                <TrendingUp className="w-4 h-4" />
                <span>Dana Rektorat & Sponsor Masuk</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Pengeluaran</span>
              <p className="text-2xl font-extrabold text-rose-600">
                Rp {Number(finance?.balances?.totalExpense || 11200000).toLocaleString('id-ID')}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-rose-600">
                <TrendingDown className="w-4 h-4" />
                <span>Operasional & Proker</span>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xs space-y-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Saldo Akhir Kas</span>
              <p className="text-2xl font-extrabold text-brand-navy">
                Rp {Number(finance?.balances?.currentBalance || 12250000).toLocaleString('id-ID')}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-brand-cyan">
                <ShieldCheck className="w-4 h-4" />
                <span>Akuntabel & Terverifikasi</span>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xs space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-heading font-bold text-xl text-brand-navy">Tindakan Cepat Bendahara</h3>
                <p className="text-xs text-slate-500">Pengelolaan pembukuan kas dan transparansi</p>
              </div>
              <Link
                href="/dashboard/finance"
                className="px-4 py-2 rounded-xl text-xs font-semibold text-white bg-brand-primary"
              >
                Buka Kas Lengkap
              </Link>
            </div>

            <div className="p-4 rounded-2xl bg-brand-soft border border-slate-100 text-xs text-slate-600 leading-relaxed">
              <span className="font-bold text-brand-navy block mb-1">Prinsip Strict Anti-Delete Transaksi (PRD 13.6):</span>
              Seluruh transaksi kas yang telah diinput tidak dapat dihapus secara permanen. Apabila terjadi kekeliruan
              pencatatan kuitansi, lakukan pembatalan (VOID) dengan mencantumkan alasan verifikasi resmi.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
