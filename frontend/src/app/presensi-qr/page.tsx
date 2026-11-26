'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { api } from '@/services/api';
import { QrCode, CheckCircle2, AlertCircle, Sparkles, User, Hash, Clock, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PresensiQRPage() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [selectedSessionId, setSelectedSessionId] = useState<string>('');
  const [qrToken, setQrToken] = useState<string>('');
  const [studentName, setStudentName] = useState<string>('');
  const [nim, setNim] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [result, setResult] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  useEffect(() => {
    // Check if token in URL query
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const tokenQuery = params.get('token');
      if (tokenQuery) setQrToken(tokenQuery);
    }

    async function loadSessions() {
      try {
        const sessList = await api.getAttendanceSessions();
        if (sessList && sessList.length > 0) {
          setSessions(sessList);
          const activeSess = sessList.find((s: any) => s.isActive);
          if (activeSess) {
            setSelectedSessionId(activeSess.id);
            setQrToken(activeSess.qrToken);
          }
        }
      } catch (err) {}
    }
    loadSessions();
  }, []);

  const handleSessionChange = (sessId: string) => {
    setSelectedSessionId(sessId);
    const found = sessions.find((s) => s.id === sessId);
    if (found) {
      setQrToken(found.qrToken);
    }
  };

  const handleCheckIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');
    setResult(null);

    try {
      const res = await api.submitCheckIn({
        sessionId: selectedSessionId || undefined,
        qrToken: qrToken.trim(),
        studentName: studentName.trim(),
        nim: nim.trim(),
        status: 'Hadir',
      });

      setResult(res);
      // Trigger festive celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    } catch (err: any) {
      setErrorMsg(err.message || 'Presensi gagal. Periksa kembali token atau data Anda.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-brand-soft py-16">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-brand-ice text-brand-primary flex items-center justify-center mx-auto shadow-sm">
              <QrCode className="w-7 h-7 text-brand-cyan" />
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
              Presensi Digital Mahasiswa
            </h1>
            <p className="text-slate-600 text-sm">
              Catat kehadiran kegiatan HMPSI melalui validasi token kode QR atau pilih sesi aktif di bawah ini.
            </p>
          </div>

          {/* Card */}
          <div className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-md space-y-6">
            {result ? (
              <div className="py-8 text-center space-y-5 animate-in zoom-in-95">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>
                <div className="space-y-1">
                  <span className="px-3 py-1 rounded-full text-xs font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Status: Berhasil Dicatat
                  </span>
                  <h3 className="font-heading font-bold text-2xl text-brand-navy pt-2">
                    Terima Kasih, {result.record?.studentName}!
                  </h3>
                  <p className="text-sm text-slate-600">
                    NIM: <span className="font-mono font-bold text-brand-navy">{result.record?.nim}</span>
                  </p>
                  <p className="text-xs text-slate-500">
                    Sesi: <span className="font-medium text-brand-primary">{result.record?.sessionTitle}</span>
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-brand-soft border border-slate-100 text-xs text-slate-500">
                  Waktu Presensi: {new Date().toLocaleTimeString('id-ID')} WIB &bull; Sistem Asia/Jakarta
                </div>

                <button
                  onClick={() => {
                    setResult(null);
                    setStudentName('');
                    setNim('');
                  }}
                  className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-brand-primary hover:bg-brand-navy transition-all"
                >
                  Presensi Mahasiswa Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleCheckIn} className="space-y-5">
                {errorMsg && (
                  <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Sesi Presensi Pilihan */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
                    Pilih Sesi Kegiatan Aktif
                  </label>
                  <select
                    value={selectedSessionId}
                    onChange={(e) => handleSessionChange(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-primary bg-white font-medium text-brand-navy"
                  >
                    {sessions.map((sess) => (
                      <option key={sess.id} value={sess.id}>
                        {sess.title} ({sess.date}) {sess.isActive ? '• [BUKA]' : '• [TUTUP]'}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Token QR Input */}
                <div>
                  <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
                    Kode Token QR Kegiatan
                  </label>
                  <input
                    type="text"
                    required
                    value={qrToken}
                    onChange={(e) => setQrToken(e.target.value)}
                    placeholder="Contoh: HMPSI-ATT-982143"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm font-mono focus:outline-none focus:border-brand-primary uppercase"
                  />
                  <p className="text-[11px] text-slate-400 mt-1">Kode token dihasilkan oleh sekretaris pada layar proyektor kegiatan.</p>
                </div>

                {/* Identitas Mahasiswa */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
                      Nama Mahasiswa
                    </label>
                    <input
                      type="text"
                      required
                      value={studentName}
                      onChange={(e) => setStudentName(e.target.value)}
                      placeholder="Nama lengkap Anda"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 uppercase mb-1.5">
                      NIM (Nomor Induk Mahasiswa)
                    </label>
                    <input
                      type="text"
                      required
                      value={nim}
                      onChange={(e) => setNim(e.target.value)}
                      placeholder="Contoh: 220101001"
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-primary"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 rounded-xl text-sm font-bold text-white bg-brand-primary hover:bg-brand-navy shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-cyan" />
                  <span>{loading ? 'Memvalidasi...' : 'Kirim Presensi Sekarang'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
