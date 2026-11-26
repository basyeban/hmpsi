'use client';

import React, { useState, useEffect } from 'react';
import { api } from '@/services/api';
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Plus,
  Download,
  AlertCircle,
  FileCheck,
  ShieldCheck,
  Filter,
  Search,
  X,
  Ban,
  CheckCircle2,
  Calendar,
  Layers
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts';

export default function FinanceDashboardPage() {
  const [overview, setOverview] = useState<any>(null);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [voidModalTx, setVoidModalTx] = useState<any>(null);
  const [voidReason, setVoidReason] = useState('');
  const [loading, setLoading] = useState(true);

  // New transaction form
  const [newTx, setNewTx] = useState({
    date: new Date().toISOString().split('T')[0],
    type: 'INCOME', // INCOME | EXPENSE
    category: 'Iuran Anggota',
    amount: '',
    description: '',
    programId: '',
    proofUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80',
  });

  const loadFinance = async () => {
    try {
      const data = await api.getFinanceOverview();
      setOverview(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const userJson = localStorage.getItem('hmpsi_user');
    if (userJson) {
      try {
        setCurrentUser(JSON.parse(userJson));
      } catch (e) {}
    }
    loadFinance();
  }, []);

  const handleCreateTx = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.createTransaction({
        ...newTx,
        amount: Number(newTx.amount),
        programId: newTx.programId || null,
      });
      setIsModalOpen(false);
      setNewTx({
        date: new Date().toISOString().split('T')[0],
        type: 'INCOME',
        category: 'Iuran Anggota',
        amount: '',
        description: '',
        programId: '',
        proofUrl: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80',
      });
      loadFinance();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const handleVoidTx = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!voidModalTx) return;
    try {
      await api.cancelTransaction(voidModalTx.id, voidReason);
      setVoidModalTx(null);
      setVoidReason('');
      loadFinance();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const exportCSV = () => {
    if (!overview || !overview.transactions) return;
    const headers = ['ID', 'Tanggal', 'Tipe', 'Kategori', 'Nominal', 'Deskripsi', 'Status', 'Dicatat Oleh'];
    const rows = overview.transactions.map((tx: any) => [
      `"${tx.id}"`,
      `"${tx.date}"`,
      `"${tx.type}"`,
      `"${tx.category}"`,
      tx.amount,
      `"${tx.description}"`,
      `"${tx.status}"`,
      `"${tx.createdBy}"`,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((e: any) => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Laporan_Keuangan_Kas_HMPSI_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const balances = overview?.balances || {
    initialBalance: 5000000,
    totalIncome: 18450000,
    totalExpense: 11200000,
    currentBalance: 12250000,
  };

  const incomeCategories = [
    'Iuran Anggota',
    'Dana Organisasi / Kampus',
    'Sponsor',
    'Donasi & Alumni',
    'Pendaftaran Acara',
    'Lainnya',
  ];

  const expenseCategories = [
    'Program Kerja',
    'Konsumsi',
    'Transportasi & Logistik',
    'Perlengkapan / ATK',
    'Publikasi & Dokumentasi',
    'Administrasi',
    'Lainnya',
  ];

  // Prepare chart data (Monthly overview simulation)
  const chartData = [
    { bulan: 'Agt 2026', Pemasukan: 8000000, Pengeluaran: 2500000 },
    { bulan: 'Sep 2026', Pemasukan: 2450000, Pengeluaran: 1850000 },
    { bulan: 'Okt 2026', Pemasukan: 8000000, Pengeluaran: 6850000 },
    { bulan: 'Nov 2026', Pemasukan: balances.totalIncome - 18450000 + 4000000, Pengeluaran: balances.totalExpense - 11200000 + 3500000 },
  ];

  const filteredTransactions = (overview?.transactions || []).filter((tx: any) => {
    const matchType = typeFilter === 'ALL' || tx.type === typeFilter;
    const matchSearch =
      tx.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tx.category?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchType && matchSearch;
  });

  const isBendahara = currentUser?.role === 'BENDAHARA' || currentUser?.role === 'ADMIN';

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Perbendaharaan & Kas</span>
          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy">
            Dashboard Keuangan & Akuntabilitas Kas
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Pencatatan kas masuk, pengeluaran program kerja, dan rekap saldo keuangan organisasi.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={exportCSV}
            className="px-3.5 py-2 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 flex items-center gap-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>

          {isBendahara && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy shadow-sm transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>Catat Transaksi Baru</span>
            </button>
          )}
        </div>
      </div>

      {/* Saldo Metric Cards (PRD 13.2: Saldo akhir = saldo awal + total pemasukan - total pengeluaran) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Saldo Awal Kas</span>
          <p className="text-2xl font-extrabold text-slate-700">
            Rp {Number(balances.initialBalance).toLocaleString('id-ID')}
          </p>
          <p className="text-[11px] text-slate-400">Saldo kas awal periode kepengurusan</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Pemasukan</span>
          <p className="text-2xl font-extrabold text-emerald-600">
            Rp {Number(balances.totalIncome).toLocaleString('id-ID')}
          </p>
          <div className="flex items-center gap-1.5 text-xs text-emerald-600 font-semibold">
            <TrendingUp className="w-3.5 h-3.5" />
            <span>Iuran, Kampus, Sponsor</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-xs space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Total Pengeluaran</span>
          <p className="text-2xl font-extrabold text-rose-600">
            Rp {Number(balances.totalExpense).toLocaleString('id-ID')}
          </p>
          <div className="flex items-center gap-1.5 text-xs text-rose-600 font-semibold">
            <TrendingDown className="w-3.5 h-3.5" />
            <span>Operasional & Proker</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-brand-navy to-brand-primary text-white p-6 rounded-3xl shadow-md space-y-2">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Saldo Akhir Realtime</span>
          <p className="text-2xl font-extrabold text-white">
            Rp {Number(balances.currentBalance).toLocaleString('id-ID')}
          </p>
          <div className="flex items-center gap-1.5 text-xs text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-brand-cyan" />
            <span>Akuntabilitas Terverifikasi</span>
          </div>
        </div>
      </div>

      {/* Cash Flow Chart & Strict Anti-Delete Rule Notice */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 bg-white p-6 sm:p-7 rounded-3xl border border-slate-100 shadow-xs space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-heading font-bold text-lg text-brand-navy">Visualisasi Arus Kas (Cash Flow)</h3>
              <p className="text-xs text-slate-500">Perbandingan pemasukan vs pengeluaran kas bulanan</p>
            </div>
            <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-brand-ice text-brand-primary">
              2026
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="bulan" tick={{ fontSize: 11, fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis
                  tick={{ fontSize: 11, fill: '#64748b' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(val) => `${val / 1000000}M`}
                />
                <Tooltip
                  formatter={(value: any) => `Rp ${Number(value).toLocaleString('id-ID')}`}
                  contentStyle={{ borderRadius: '12px', fontSize: '12px', borderColor: '#e2e8f0' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="Pemasukan" fill="#168ED0" radius={[6, 6, 0, 0]} />
                <Bar dataKey="Pengeluaran" fill="#ef4444" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Anti-Delete Notice Box */}
        <div className="lg:col-span-4 bg-brand-soft p-6 rounded-3xl border border-slate-200/80 space-y-4">
          <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <FileCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-heading font-bold text-base text-brand-navy">Aturan Histori Transaksi (PRD 13.6)</h4>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Transaksi kas yang tersimpan di sistem tidak boleh dihapus permanen tanpa jejak. Koreksi atau pembatalan
              dilakukan melalui status <span className="font-mono font-bold text-rose-600">VOID</span> dengan
              mencantumkan alasan tertulis demi menjaga audit trail keuangan organisasi.
            </p>
          </div>
          <div className="pt-2 border-t border-slate-200/60 text-xs text-slate-500">
            Disetujui oleh: <span className="font-semibold text-brand-navy">Bendahara HMPSI</span>
          </div>
        </div>
      </div>

      {/* Transaction List & Filter Bar */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border border-slate-100 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-heading font-bold text-lg text-brand-navy">Daftar Transaksi Kas</h3>
            <p className="text-xs text-slate-500">Seluruh riwayat penerimaan dan pengeluaran dana</p>
          </div>

          {/* Type Filter Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setTypeFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                typeFilter === 'ALL' ? 'bg-brand-navy text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Semua
            </button>
            <button
              onClick={() => setTypeFilter('INCOME')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                typeFilter === 'INCOME' ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Pemasukan
            </button>
            <button
              onClick={() => setTypeFilter('EXPENSE')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                typeFilter === 'EXPENSE' ? 'bg-rose-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              Pengeluaran
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari transaksi berdasarkan deskripsi atau kategori..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
          />
        </div>

        {/* Transactions Table */}
        <div className="border border-slate-100 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-brand-soft border-b border-slate-100 text-slate-500 uppercase font-bold text-[10px]">
                <tr>
                  <th className="py-3.5 px-4">Tanggal</th>
                  <th className="py-3.5 px-4">Tipe</th>
                  <th className="py-3.5 px-4">Kategori</th>
                  <th className="py-3.5 px-4">Deskripsi</th>
                  <th className="py-3.5 px-4">Nominal</th>
                  <th className="py-3.5 px-4">Dicatat Oleh</th>
                  <th className="py-3.5 px-4">Status</th>
                  {isBendahara && <th className="py-3.5 px-4 text-right">Aksi</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredTransactions.map((tx: any) => {
                  const isVoid = tx.status === 'VOID';
                  return (
                    <tr key={tx.id} className={`hover:bg-slate-50 transition-colors ${isVoid ? 'opacity-60 bg-slate-50/50' : ''}`}>
                      <td className="py-3.5 px-4 text-slate-500 whitespace-nowrap">{tx.date}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
                            tx.type === 'INCOME' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          {tx.type === 'INCOME' ? 'Masuk' : 'Keluar'}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-brand-navy">{tx.category}</td>
                      <td className="py-3.5 px-4 text-slate-600 max-w-xs leading-relaxed">
                        <p className={isVoid ? 'line-through' : ''}>{tx.description}</p>
                        {isVoid && tx.voidReason && (
                          <span className="text-[10px] text-rose-600 block mt-0.5 italic">
                            Alasan VOID: {tx.voidReason}
                          </span>
                        )}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-sm whitespace-nowrap">
                        <span className={tx.type === 'INCOME' ? 'text-emerald-600' : 'text-rose-600'}>
                          {tx.type === 'INCOME' ? '+' : '-'} Rp {Number(tx.amount).toLocaleString('id-ID')}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500 text-[11px] whitespace-nowrap">{tx.createdBy}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`px-2 py-0.5 text-[10px] font-bold rounded-md ${
                            isVoid ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {tx.status}
                        </span>
                      </td>
                      {isBendahara && (
                        <td className="py-3.5 px-4 text-right">
                          {!isVoid && (
                            <button
                              onClick={() => setVoidModalTx(tx)}
                              className="px-2.5 py-1 text-[11px] font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 rounded-lg transition-colors"
                            >
                              Batal (VOID)
                            </button>
                          )}
                        </td>
                      )}
                    </tr>
                  );
                })}

                {filteredTransactions.length === 0 && (
                  <tr>
                    <td colSpan={8} className="py-12 text-center text-slate-400 text-xs">
                      Tidak ada transaksi yang cocok.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal Input Transaksi */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <h3 className="font-heading font-bold text-xl text-brand-navy">Catat Transaksi Kas Baru</h3>
              <button onClick={() => setIsModalOpen(false)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTx} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tipe Transaksi</label>
                  <select
                    value={newTx.type}
                    onChange={(e) => {
                      const t = e.target.value;
                      setNewTx({
                        ...newTx,
                        type: t,
                        category: t === 'INCOME' ? incomeCategories[0] : expenseCategories[0],
                      });
                    }}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold focus:outline-none focus:border-brand-primary bg-white"
                  >
                    <option value="INCOME">Pemasukan (+)</option>
                    <option value="EXPENSE">Pengeluaran (-)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Kategori</label>
                  <select
                    value={newTx.category}
                    onChange={(e) => setNewTx({ ...newTx, category: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary bg-white"
                  >
                    {(newTx.type === 'INCOME' ? incomeCategories : expenseCategories).map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Nominal (Rupiah)</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={newTx.amount}
                  onChange={(e) => setNewTx({ ...newTx, amount: e.target.value })}
                  placeholder="Contoh: 1500000"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-brand-navy focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Deskripsi / Keperluan</label>
                <input
                  type="text"
                  required
                  value={newTx.description}
                  onChange={(e) => setNewTx({ ...newTx, description: e.target.value })}
                  placeholder="Keterangan transaksi..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-brand-primary"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">Tanggal Transaksi</label>
                <input
                  type="date"
                  required
                  value={newTx.date}
                  onChange={(e) => setNewTx({ ...newTx, date: e.target.value })}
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
                  className="px-5 py-2.5 rounded-xl text-xs font-semibold text-white bg-brand-primary hover:bg-brand-navy"
                >
                  Simpan Transaksi Kas
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Pembatalan (VOID) Transaksi */}
      {voidModalTx && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 space-y-5 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-rose-600">
                <Ban className="w-5 h-5" />
                <h3 className="font-heading font-bold text-lg text-brand-navy">Batalkan Transaksi (VOID)</h3>
              </div>
              <button onClick={() => setVoidModalTx(null)} className="p-2 text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Anda akan membatalkan transaksi senilai{' '}
              <span className="font-bold text-brand-navy">
                Rp {Number(voidModalTx.amount).toLocaleString('id-ID')} ({voidModalTx.description})
              </span>
              . Saldo kas akan otomatis disesuaikan dan pembatalan tercatat di audit trail.
            </p>

            <form onSubmit={handleVoidTx} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase text-slate-600 mb-1">
                  Alasan Pembatalan / Verifikasi
                </label>
                <textarea
                  rows={3}
                  required
                  value={voidReason}
                  onChange={(e) => setVoidReason(e.target.value)}
                  placeholder="Tuliskan alasan pembatalan transaksi..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setVoidModalTx(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 bg-slate-100"
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl text-xs font-semibold text-white bg-rose-600 hover:bg-rose-700"
                >
                  Konfirmasi VOID
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
