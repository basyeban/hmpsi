'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ShieldCheck, ArrowRight, Sparkles, QrCode } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);

    // Check auth status
    const token = localStorage.getItem('hmpsi_token');
    const userJson = localStorage.getItem('hmpsi_user');
    if (token && userJson) {
      try {
        setCurrentUser(JSON.parse(userJson));
      } catch (e) {}
    }

    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  const navLinks = [
    { name: 'Beranda', href: '/' },
    { name: 'Tentang', href: '/tentang' },
    { name: 'Program Kerja', href: '/program-kerja' },
    { name: 'Kalender', href: '/kalender' },
    { name: 'Galeri', href: '/galeri' },
    { name: 'Struktur', href: '/struktur' },
    { name: 'Kontak', href: '/kontak' },
  ];

  const isCurrent = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100' : 'bg-white border-b border-slate-100'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Identity */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-brand-navy to-brand-primary flex items-center justify-center text-white font-bold text-xl shadow-md shadow-brand-navy/15 group-hover:scale-105 transition-transform">
              <span className="tracking-tighter">SI</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-heading font-extrabold text-xl tracking-tight text-brand-navy">
                  HMPSI <span className="text-brand-cyan">Digital</span>
                </span>
                <span className="hidden sm:inline-flex px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full bg-brand-ice text-brand-primary">
                  2026/2027
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium">Sistem Manajemen Organisasi Terpadu</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              const active = isCurrent(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    active
                      ? 'text-brand-primary bg-brand-ice/70 font-semibold'
                      : 'text-brand-slate/80 hover:text-brand-primary hover:bg-slate-50'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/presensi-qr"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-brand-primary bg-brand-ice/80 hover:bg-brand-ice rounded-lg border border-brand-primary/10 transition-colors"
            >
              <QrCode className="w-3.5 h-3.5 text-brand-cyan" />
              <span>Presensi QR</span>
            </Link>

            {currentUser ? (
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-navy rounded-lg shadow-sm hover:shadow transition-all"
              >
                <ShieldCheck className="w-4 h-4 text-brand-cyan" />
                <span>Buka Dashboard</span>
              </Link>
            ) : (
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-brand-primary hover:bg-brand-navy rounded-lg shadow-sm hover:shadow transition-all"
              >
                <span>Login Pengurus</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/presensi-qr"
              className="p-2 text-brand-primary bg-brand-ice rounded-lg"
              title="Presensi QR"
            >
              <QrCode className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-brand-primary hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 space-y-2 animate-in slide-in-from-top-3">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-base font-medium ${
                isCurrent(link.href)
                  ? 'text-brand-primary bg-brand-ice font-semibold'
                  : 'text-brand-slate hover:bg-slate-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            <Link
              href="/presensi-qr"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-brand-primary bg-brand-ice"
            >
              <QrCode className="w-4 h-4" />
              <span>Input Presensi Mahasiswa</span>
            </Link>
            {currentUser ? (
              <Link
                href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-brand-primary"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>Dashboard ({currentUser.role})</span>
              </Link>
            ) : (
              <Link
                href="/login"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-brand-primary"
              >
                <span>Login Pengurus</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
