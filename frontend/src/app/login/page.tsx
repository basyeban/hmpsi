'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Shield, ArrowRight, UserCheck, KeyRound, AlertCircle, ShieldCheck } from 'lucide-react';
import { api } from '@/services/api';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<'ADMIN' | 'SEKRETARIS' | 'BENDAHARA'>('ADMIN');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e?: React.FormEvent, customEmail?: string, customRole?: any) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError('');

    const targetEmail = customEmail || email;
    const targetRole = customRole || role;

    try {
      const res = await api.login(targetEmail, targetRole);
      if (res && res.token) {
        localStorage.setItem('hmpsi_token', res.token);
        localStorage.setItem('hmpsi_user', JSON.stringify(res.user));
        router.push('/dashboard');
      }
    } catch (err: any) {
      setError(err.message || 'Login gagal. Periksa akun Anda.');
    } finally {
      setLoading(false);
    }
  };

  const handleQuickLogin = (quickRole: 'ADMIN' | 'SEKRETARIS' | 'BENDAHARA', defaultEmail: string) => {
    setEmail(defaultEmail);
    setRole(quickRole);
    handleLogin(undefined, defaultEmail, quickRole);
  };

  return (
    <div className="min-h-screen bg-brand-soft flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative background geometry */}
      <div className="absolute inset-0 diagonal-accent opacity-50 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-brand-cyan/10 rounded-full blur-3xl pointer-events-none" />

      <div className="sm:mx-auto sm:w-full sm:max-w-md relative">
        <Link href="/" className="flex items-center justify-center gap-3 mb-6 group">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-navy to-brand-primary flex items-center justify-center text-white font-bold text-xl shadow-md">
            <span>SI</span>
          </div>
          <span className="font-heading font-extrabold text-2xl text-brand-navy">
            HMPSI <span className="text-brand-cyan">Digital</span>
          </span>
        </Link>

        <h2 className="text-center font-heading text-2xl font-bold text-brand-navy">
          Portal Masuk Pengurus
        </h2>
        <p className="mt-2 text-center text-xs text-slate-500">
          Akses workspace administrasi, keuangan, dan manajemen organisasi.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative">
        <div className="bg-white py-8 px-6 sm:px-10 rounded-3xl shadow-xl border border-slate-100 space-y-6">
          {error && (
            <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Quick Login Switcher for 3 Roles */}
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400 block text-center">
              Pilih Role Pengurus (Fast Login)
            </span>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('ADMIN', 'admin@hmpsi.org')}
                className="p-3 rounded-xl border border-slate-200 hover:border-brand-primary hover:bg-brand-ice/50 text-center transition-all group"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-ice text-brand-primary flex items-center justify-center mx-auto mb-1 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-brand-navy block">Admin</span>
                <span className="text-[10px] text-slate-400 block truncate">Ketua Umum</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('SEKRETARIS', 'sekretaris@hmpsi.org')}
                className="p-3 rounded-xl border border-slate-200 hover:border-brand-primary hover:bg-brand-ice/50 text-center transition-all group"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto mb-1 group-hover:scale-105 transition-transform">
                  <UserCheck className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-brand-navy block">Sekretaris</span>
                <span className="text-[10px] text-slate-400 block truncate">Administrasi</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('BENDAHARA', 'bendahara@hmpsi.org')}
                className="p-3 rounded-xl border border-slate-200 hover:border-brand-primary hover:bg-brand-ice/50 text-center transition-all group"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center mx-auto mb-1 group-hover:scale-105 transition-transform">
                  <KeyRound className="w-4 h-4" />
                </div>
                <span className="text-xs font-bold text-brand-navy block">Bendahara</span>
                <span className="text-[10px] text-slate-400 block truncate">Kas & Keuangan</span>
              </button>
            </div>
          </div>

          <div className="relative flex py-2 items-center">
            <div className="flex-grow border-t border-slate-200" />
            <span className="flex-shrink mx-4 text-xs uppercase font-bold text-slate-400">Atau Manual Login</span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Email Pengurus</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="nama@hmpsi.org"
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-primary"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Role Akun</label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as any)}
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-brand-primary bg-white"
              >
                <option value="ADMIN">Admin (Ketua & Wakil)</option>
                <option value="SEKRETARIS">Sekretaris</option>
                <option value="BENDAHARA">Bendahara</option>
              </select>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-xl text-sm font-semibold text-white bg-brand-primary hover:bg-brand-navy transition-all shadow-md flex items-center justify-center gap-2"
            >
              <span>{loading ? 'Memproses...' : 'Masuk ke Dashboard'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="text-center pt-2">
            <Link href="/" className="text-xs font-medium text-brand-cyan hover:underline">
              &larr; Kembali ke Website Publik
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
