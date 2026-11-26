'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import { History, ShieldCheck, Clock, User } from 'lucide-react';

export default function AuditLogsDashboardPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLogs() {
      try {
        const data = await api.getAuditLogs();
        setLogs(data || []);
      } catch (err) {}
      finally {
        setLoading(false);
      }
    }
    loadLogs();
  }, []);

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Keamanan & Jejak Digital (PRD 20)</span>
        <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy">Audit Trail & Log Aktivitas</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Rekaman historis seluruh aksi perubahan data, penerbitan surat, transaksi kas, dan login pengguna.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-7 space-y-4">
        <div className="divide-y divide-slate-100">
          {logs.map((log) => (
            <div key={log.id} className="py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-3 text-xs">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-brand-navy text-sm">{log.userName}</span>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-brand-ice text-brand-primary">
                    {log.role}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-slate-100 text-slate-600">
                    {log.module}
                  </span>
                </div>
                <p className="text-slate-600 leading-relaxed">{log.summary}</p>
              </div>

              <div className="text-slate-400 shrink-0 sm:text-right font-mono text-[11px]">
                {new Date(log.timestamp).toLocaleString('id-ID')}
              </div>
            </div>
          ))}

          {logs.length === 0 && (
            <div className="py-12 text-center text-slate-400 text-xs">
              Belum ada riwayat audit log tercatat.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
