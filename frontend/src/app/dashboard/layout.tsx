'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Building2,
  CalendarDays,
  Users,
  Briefcase,
  Calendar,
  Image as ImageIcon,
  QrCode,
  Mail,
  FileText,
  Archive,
  DollarSign,
  UserCheck,
  History,
  LogOut,
  ChevronRight,
  Shield,
  Menu,
  X,
  ExternalLink,
  ChevronDown,
  BarChart3
} from 'lucide-react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [roleSwitcherOpen, setRoleSwitcherOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('hmpsi_token');
    const userJson = localStorage.getItem('hmpsi_user');

    if (!token || !userJson) {
      // Default to demo admin for seamless development & review
      const defaultAdmin = {
        id: 'usr-admin',
        fullName: 'Fajar Pratama (Ketua Umum)',
        email: 'admin@hmpsi.org',
        role: 'ADMIN',
      };
      localStorage.setItem('hmpsi_token', 'demo-token-admin');
      localStorage.setItem('hmpsi_user', JSON.stringify(defaultAdmin));
      setCurrentUser(defaultAdmin);
    } else {
      try {
        setCurrentUser(JSON.parse(userJson));
      } catch (e) {
        router.push('/login');
      }
    }
  }, [router]);

  const switchRole = (newRole: 'ADMIN' | 'SEKRETARIS' | 'BENDAHARA') => {
    let userObj: any = {};
    if (newRole === 'ADMIN') {
      userObj = { id: 'usr-admin', fullName: 'Fajar Pratama (Ketua Umum)', email: 'admin@hmpsi.org', role: 'ADMIN' };
    } else if (newRole === 'SEKRETARIS') {
      userObj = { id: 'usr-sekretaris', fullName: 'Dinda Larasati (Sekretaris)', email: 'sekretaris@hmpsi.org', role: 'SEKRETARIS' };
    } else if (newRole === 'BENDAHARA') {
      userObj = { id: 'usr-bendahara', fullName: 'Nabila Putri (Bendahara)', email: 'bendahara@hmpsi.org', role: 'BENDAHARA' };
    }
    localStorage.setItem('hmpsi_token', `demo-token-${newRole.toLowerCase()}`);
    localStorage.setItem('hmpsi_user', JSON.stringify(userObj));
    setCurrentUser(userObj);
    setRoleSwitcherOpen(false);
    router.push('/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('hmpsi_token');
    localStorage.removeItem('hmpsi_user');
    router.push('/login');
  };

  const userRole = currentUser?.role || 'ADMIN';

  // PRD 27.8 & 27.10: Pemisahan Tanggung Jawab & Updated Role Permission Matrix
  // Admin TIDAK memiliki menu operasional Sekretaris & Bendahara
  const navItems = [
    {
      title: 'Ringkasan',
      href: '/dashboard',
      icon: LayoutDashboard,
      roles: ['ADMIN', 'SEKRETARIS', 'BENDAHARA'],
    },
    // Admin Governance Menus
    {
      title: 'Profil Organisasi',
      href: '/dashboard/organization',
      icon: Building2,
      roles: ['ADMIN'],
    },
    {
      title: 'Periode Kepengurusan',
      href: '/dashboard/periods',
      icon: CalendarDays,
      roles: ['ADMIN'],
    },
    {
      title: 'Struktur Pengurus',
      href: '/dashboard/structure',
      icon: Users,
      roles: ['ADMIN'],
    },
    {
      title: 'Program Kerja',
      href: '/dashboard/work-programs',
      icon: Briefcase,
      roles: ['ADMIN'],
    },
    {
      title: 'Kalender Agenda',
      href: '/dashboard/calendar',
      icon: Calendar,
      roles: ['ADMIN'],
    },
    {
      title: 'Galeri Dokumentasi',
      href: '/dashboard/gallery',
      icon: ImageIcon,
      roles: ['ADMIN'],
    },
    // PRD 27.8: Laporan Organisasi (Read-Only Oversight khusus Admin)
    {
      title: 'Laporan Organisasi',
      href: '/dashboard/organization-reports',
      icon: BarChart3,
      roles: ['ADMIN'],
    },
    // Sekretaris Operational Menus
    {
      title: 'Persuratan (In/Out)',
      href: '/dashboard/correspondence',
      icon: Mail,
      roles: ['SEKRETARIS'],
    },
    {
      title: 'Presensi Digital & QR',
      href: '/dashboard/attendance',
      icon: QrCode,
      roles: ['SEKRETARIS'],
    },
    {
      title: 'Notulensi Rapat',
      href: '/dashboard/meeting-notes',
      icon: FileText,
      roles: ['SEKRETARIS'],
    },
    // Bendahara Operational Menus
    {
      title: 'Keuangan & Kas',
      href: '/dashboard/finance',
      icon: DollarSign,
      roles: ['BENDAHARA'],
    },
    // Dokumen & Arsip
    {
      title: 'Arsip Dokumen',
      href: '/dashboard/archives',
      icon: Archive,
      roles: ['ADMIN', 'SEKRETARIS', 'BENDAHARA'],
    },
    // Admin Security & Governance
    {
      title: 'Manajemen Pengguna',
      href: '/dashboard/users',
      icon: UserCheck,
      roles: ['ADMIN'],
    },
    {
      title: 'Audit Logs',
      href: '/dashboard/audit-logs',
      icon: History,
      roles: ['ADMIN'],
    },
  ];

  const allowedNavItems = navItems.filter((item) => item.roles.includes(userRole));

  return (
    // PRD 27.3 & 27.9: Sidebar tidak ikut terscroll bersama konten. Area konten utama memiliki scroll sendiri.
    <div className="h-screen w-screen overflow-hidden bg-brand-soft flex flex-col lg:flex-row">
      {/* SIDEBAR (Royal Navy #102B68) - FIXED VIEWPORT HEIGHT (100vh) */}
      <aside className="hidden lg:flex flex-col w-64 h-screen bg-brand-navy text-white shrink-0 shadow-xl border-r border-slate-800 z-30 select-none">
        {/* Brand Header */}
        <div className="p-6 border-b border-white/10 shrink-0">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand-primary to-brand-cyan flex items-center justify-center font-bold text-lg shadow-sm">
              <span>SI</span>
            </div>
            <div>
              <span className="font-heading font-extrabold text-lg tracking-tight text-white block">
                HMPSI <span className="text-brand-cyan">Digital</span>
              </span>
              <span className="text-[10px] text-slate-300 font-medium block">Workspace {userRole}</span>
            </div>
          </Link>
        </div>

        {/* Navigation list with internal scroll if viewport is extremely short */}
        <div className="flex-1 py-5 px-3 space-y-1 overflow-y-auto overflow-x-hidden">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Menu {userRole}
          </div>
          {allowedNavItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  active
                    ? 'bg-brand-primary text-white shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-brand-cyan' : 'text-slate-400'}`} />
                <span className="truncate">{item.title}</span>
              </Link>
            );
          })}
        </div>

        {/* Bottom bar in sidebar */}
        <div className="p-4 border-t border-white/10 space-y-2 shrink-0">
          <Link
            href="/"
            className="flex items-center justify-between px-3.5 py-2 rounded-lg text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5 text-brand-cyan" />
              <span>Lihat Website Publik</span>
            </span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold text-rose-300 hover:text-rose-100 hover:bg-rose-500/10 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Keluar Sesi</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA - INDEPENDENT SCROLL CONTAINER */}
      <div className="flex-1 h-screen flex flex-col min-w-0 overflow-hidden">
        {/* TOPBAR (PINNED) */}
        <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-4 sm:px-8 shrink-0 z-20 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:bg-slate-100"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="hidden sm:flex items-center gap-2">
              <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-brand-ice text-brand-primary">
                Periode Aktif 2026/2027
              </span>
              <span className="text-xs text-slate-400 font-medium">&bull; Asia/Jakarta (WIB)</span>
            </div>
          </div>

          {/* User profile & Fast Role Switcher */}
          <div className="flex items-center gap-4">
            <div className="relative">
              <button
                onClick={() => setRoleSwitcherOpen(!roleSwitcherOpen)}
                className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 transition-all text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-ice flex items-center justify-center text-brand-primary font-bold text-xs">
                  {userRole.charAt(0)}
                </div>
                <div className="hidden md:block">
                  <p className="text-xs font-bold text-brand-navy leading-tight">{currentUser?.fullName}</p>
                  <p className="text-[10px] text-brand-cyan font-bold uppercase">{userRole}</p>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {/* Role switcher menu */}
              {roleSwitcherOpen && (
                <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 animate-in zoom-in-95">
                  <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Ganti Role Demo
                  </div>
                  <button
                    onClick={() => switchRole('ADMIN')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between ${
                      userRole === 'ADMIN' ? 'bg-brand-ice text-brand-primary font-bold' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span>Admin (Ketua Umum)</span>
                    {userRole === 'ADMIN' && <span className="text-xs text-brand-cyan">&check;</span>}
                  </button>
                  <button
                    onClick={() => switchRole('SEKRETARIS')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between ${
                      userRole === 'SEKRETARIS' ? 'bg-brand-ice text-brand-primary font-bold' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span>Sekretaris (Administrasi)</span>
                    {userRole === 'SEKRETARIS' && <span className="text-xs text-brand-cyan">&check;</span>}
                  </button>
                  <button
                    onClick={() => switchRole('BENDAHARA')}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold flex items-center justify-between ${
                      userRole === 'BENDAHARA' ? 'bg-brand-ice text-brand-primary font-bold' : 'hover:bg-slate-50'
                    }`}
                  >
                    <span>Bendahara (Keuangan)</span>
                    {userRole === 'BENDAHARA' && <span className="text-xs text-brand-cyan">&check;</span>}
                  </button>
                  <div className="border-t border-slate-100 mt-1 pt-1">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-3 py-2 rounded-lg text-xs font-semibold text-rose-600 hover:bg-rose-50"
                    >
                      Keluar
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Mobile menu drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-brand-navy text-white px-4 py-4 space-y-1">
            {allowedNavItems.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold ${
                    active ? 'bg-brand-primary text-white' : 'text-slate-300'
                  }`}
                >
                  <Icon className="w-4 h-4 text-brand-cyan" />
                  <span>{item.title}</span>
                </Link>
              );
            })}
          </div>
        )}

        {/* INDEPENDENT SCROLL CONTAINER FOR MAIN PAGE */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 overscroll-contain">
          {children}
        </main>
      </div>
    </div>
  );
}
