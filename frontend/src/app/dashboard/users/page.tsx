'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { UserCheck, Shield, KeyRound, CheckCircle2, XCircle } from 'lucide-react';

export default function UsersDashboardPage() {
  const [users, setUsers] = useState<any[]>([]);

  const loadUsers = async () => {
    try {
      const data = await api.getUsers();
      setUsers(data || []);
    } catch (err) {}
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleRoleChange = async (userId: string, newRole: string) => {
    try {
      await api.updateUserRole(userId, newRole);
      loadUsers();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleToggleActive = async (userId: string) => {
    try {
      await api.toggleUserActive(userId);
      loadUsers();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Hak Akses & Akun</span>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy">Manajemen Pengguna</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Pengaturan akun fungsionaris HMPSI, role akses (Admin, Sekretaris, Bendahara), dan status aktifasi.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-brand-soft border-b border-slate-100 text-slate-500 uppercase font-bold text-[10px]">
              <tr>
                <th className="py-3.5 px-5">Nama Pengguna</th>
                <th className="py-3.5 px-5">Email Akun</th>
                <th className="py-3.5 px-5">Role Akses</th>
                <th className="py-3.5 px-5">Status Akun</th>
                <th className="py-3.5 px-5">Login Terakhir</th>
                <th className="py-3.5 px-5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {users.map((u) => (
                <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-5 font-bold text-brand-navy text-sm">{u.fullName}</td>
                  <td className="py-4 px-5 text-slate-500 font-mono">{u.email}</td>
                  <td className="py-4 px-5">
                    <select
                      value={u.role}
                      onChange={(e) => handleRoleChange(u.id, e.target.value)}
                      className="px-2.5 py-1 rounded-lg border border-slate-200 text-xs font-bold bg-white focus:outline-none focus:border-brand-primary"
                    >
                      <option value="ADMIN">ADMIN</option>
                      <option value="SEKRETARIS">SEKRETARIS</option>
                      <option value="BENDAHARA">BENDAHARA</option>
                    </select>
                  </td>
                  <td className="py-4 px-5">
                    <span
                      className={`px-2.5 py-1 text-[10px] font-bold rounded-md ${
                        u.isActive ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {u.isActive ? 'Aktif' : 'Non-Aktif'}
                    </span>
                  </td>
                  <td className="py-4 px-5 text-slate-400 text-[11px]">
                    {u.lastLogin ? new Date(u.lastLogin).toLocaleString('id-ID') : '-'}
                  </td>
                  <td className="py-4 px-5 text-right">
                    <button
                      onClick={() => handleToggleActive(u.id)}
                      className="text-xs font-semibold text-brand-primary hover:underline"
                    >
                      {u.isActive ? 'Nonaktifkan' : 'Aktifkan'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
