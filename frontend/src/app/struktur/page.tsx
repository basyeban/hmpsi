'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { api } from '@/services/api';
import { StructureMember, Period } from '@/types';
import { Mail, Users, Award, Shield, ChevronRight, Sparkles } from 'lucide-react';

export default function StrukturPage() {
  const [members, setMembers] = useState<StructureMember[]>([]);
  const [periods, setPeriods] = useState<Period[]>([]);
  const [selectedPeriodId, setSelectedPeriodId] = useState<string>('2026-2027');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        setLoading(true);
        const [periodList, memberList] = await Promise.allSettled([
          api.getPeriods(),
          api.getStructure(selectedPeriodId),
        ]);
        if (periodList.status === 'fulfilled') {
          const pers = periodList.value || [];
          setPeriods(pers);
          const active = pers.find((p) => p.status === 'active');
          if (active && !selectedPeriodId) setSelectedPeriodId(active.id);
        }
        if (memberList.status === 'fulfilled') {
          setMembers(memberList.value || []);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [selectedPeriodId]);

  // Grouping members in accordance with PRD v1.2 (39 members total)
  const bphMembers = members.filter((m) => m.division.includes('BPH') || m.position.includes('Ketua Umum') || m.position.includes('Wakil Ketua'));
  const sekretariatMembers = members.filter((m) => m.division.includes('Sekretariat'));
  const kebendaharaanMembers = members.filter((m) => m.division.includes('Kebendaharaan'));
  const psdmMembers = members.filter((m) => m.division.includes('PSDM'));
  const humasMembers = members.filter((m) => m.division.includes('Humas'));
  const infokomMembers = members.filter((m) => m.division.includes('Infokom'));
  const litbangMembers = members.filter((m) => m.division.includes('Litbang'));

  const divisionsList = [
    { name: 'Pengembangan Sumber Daya Mahasiswa (PSDM)', short: 'Divisi PSDM', members: psdmMembers, color: 'border-blue-200 bg-blue-50/30' },
    { name: 'Hubungan Masyarakat (Humas)', short: 'Divisi Humas', members: humasMembers, color: 'border-cyan-200 bg-cyan-50/30' },
    { name: 'Informasi & Komunikasi (Infokom)', short: 'Divisi Infokom', members: infokomMembers, color: 'border-indigo-200 bg-indigo-50/30' },
    { name: 'Penelitian & Pengembangan (Litbang)', short: 'Divisi Litbang', members: litbangMembers, color: 'border-purple-200 bg-purple-50/30' },
  ];

  const currentPeriod = periods.find((p) => p.id === selectedPeriodId) || periods[0];

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-brand-soft py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold bg-brand-ice text-brand-primary uppercase tracking-wider">
              <span>Bagan Kepengurusan</span>
              <span>•</span>
              <span className="text-royal-800">Total {members.length} Pengurus Aktif</span>
            </div>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-navy tracking-tight">
              Struktur Organisasi HMPSI
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Jajaran fungsionaris HMPSI {currentPeriod?.cabinetName ? `— ${currentPeriod.cabinetName}` : ''} yang berdedikasi menggerakkan visi, inovasi, serta tata kelola organisasi.
            </p>

            {/* Period Switcher */}
            <div className="inline-flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs">
              <span className="text-xs font-bold text-slate-400 pl-3">Periode:</span>
              {periods.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPeriodId(p.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all ${
                    selectedPeriodId === p.id
                      ? 'bg-brand-primary text-white shadow-xs'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {p.name} {p.status === 'active' ? '(Aktif)' : ''}
                </button>
              ))}
            </div>
          </div>

          {/* LEVEL 1: PIMPINAN UTAMA BPH (2 Orang) */}
          <section className="space-y-6">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Pucuk Pimpinan</span>
              <h2 className="font-heading font-extrabold text-2xl text-brand-navy">Badan Pengurus Harian (BPH) Inti</h2>
              <p className="text-xs text-slate-500 mt-1">2 Anggota Pimpinan Utama</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {bphMembers.map((member) => (
                <div
                  key={member.id}
                  className="bg-white rounded-3xl border border-slate-200/80 shadow-md p-6 flex flex-col sm:flex-row items-center sm:items-start gap-6 relative overflow-hidden group hover:border-brand-primary/40 transition-all"
                >
                  <div className="w-28 h-32 rounded-2xl overflow-hidden bg-slate-100 shrink-0 shadow-xs border-2 border-brand-ice relative">
                    <img 
                      src={member.photoUrl || '/assets/avatar-placeholder.png'} 
                      alt={member.name} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                    />
                  </div>
                  <div className="space-y-2 text-center sm:text-left flex-1 min-w-0">
                    <span className="inline-block px-3 py-1 text-[11px] font-bold rounded-full bg-brand-ice text-brand-primary">
                      {member.position}
                    </span>
                    <h3 className="font-heading font-bold text-xl text-brand-navy truncate">{member.name}</h3>
                    {member.nim && <p className="text-xs text-slate-400 font-mono">NIM: {member.nim}</p>}
                    <p className="text-xs text-slate-600 leading-relaxed italic">&ldquo;{member.jobDescription}&rdquo;</p>
                    {member.contact && (
                      <p className="text-xs text-brand-cyan pt-1 flex items-center justify-center sm:justify-start gap-1 font-medium">
                        <Mail className="w-3.5 h-3.5" />
                        <span>{member.contact}</span>
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* LEVEL 2: SEKRETARIAT & KEBENDAHARAAN (4 Orang) */}
          <section className="space-y-6">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Tata Kelola & Keuangan</span>
              <h2 className="font-heading font-extrabold text-2xl text-brand-navy">Sekretariat & Kebendaharaan</h2>
              <p className="text-xs text-slate-500 mt-1">4 Fungsionaris Pengelola Administrasi & Keuangan Organisasi</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
              {[...sekretariatMembers, ...kebendaharaanMembers].map((member) => (
                <div
                  key={member.id}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-xs hover:shadow-md transition-all p-5 flex flex-col items-center text-center space-y-3"
                >
                  <div className="w-24 h-28 rounded-2xl overflow-hidden bg-slate-100 shrink-0 border-2 border-brand-ice shadow-xs">
                    <img 
                      src={member.photoUrl || '/assets/avatar-placeholder.png'} 
                      alt={member.name} 
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div className="space-y-1 w-full">
                    <span className="inline-block px-2.5 py-0.5 text-[10px] font-bold uppercase rounded-md bg-brand-soft text-brand-primary">
                      {member.position}
                    </span>
                    <h4 className="font-heading font-bold text-sm text-brand-navy truncate">{member.name}</h4>
                    {member.nim && <p className="text-[11px] text-slate-400 font-mono">NIM: {member.nim}</p>}
                    <p className="text-[11px] font-medium text-brand-cyan">{member.division}</p>
                  </div>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed text-left w-full pt-1 border-t border-slate-100">
                    {member.jobDescription}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* LEVEL 3: DIVISI STRATEGIS (PSDM, HUMAS, INFOKOM, LITBANG = 33 ORANG) */}
          <section className="space-y-12">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-cyan">Pelaksana & Pengembangan</span>
              <h2 className="font-heading font-extrabold text-2xl text-brand-navy">Divisi-Divisi Fungsional</h2>
              <p className="text-xs text-slate-500 mt-1">
                33 Fungsionaris Kepala & Anggota Divisi Pelaksana Program Strategis
              </p>
            </div>

            <div className="space-y-10">
              {divisionsList.map((divGroup) => (
                <div key={divGroup.short} className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
                    <div>
                      <h3 className="font-heading font-bold text-xl text-brand-navy flex items-center gap-2">
                        <span>{divGroup.name}</span>
                      </h3>
                      <p className="text-xs text-slate-500">Menaungi program pengembangan, kegiatan, dan tata kelola bidang</p>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-brand-primary border border-blue-200 self-start sm:self-auto">
                      {divGroup.members.length} Anggota
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                    {divGroup.members.map((member) => (
                      <div
                        key={member.id}
                        className="bg-brand-soft/60 rounded-2xl border border-slate-100 p-4 flex flex-col items-center text-center space-y-2.5 hover:bg-white hover:border-brand-primary/30 hover:shadow-xs transition"
                      >
                        <div className="w-20 h-24 rounded-xl overflow-hidden bg-white shrink-0 border border-slate-200 shadow-2xs">
                          <img
                            src={member.photoUrl || '/assets/avatar-placeholder.png'}
                            alt={member.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="w-full space-y-0.5">
                          <span
                            className={`inline-block px-2 py-0.5 text-[9px] font-bold rounded-md ${
                              member.position.includes('Kepala')
                                ? 'bg-royal-100 text-royal-800 font-extrabold'
                                : 'bg-slate-200/70 text-slate-700'
                            }`}
                          >
                            {member.position}
                          </span>
                          <h4 className="font-heading font-bold text-xs text-brand-navy truncate" title={member.name}>
                            {member.name}
                          </h4>
                          {member.nim && <p className="text-[10px] text-slate-400 font-mono">NIM: {member.nim}</p>}
                        </div>
                        <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed text-left w-full pt-1.5 border-t border-slate-100">
                          {member.jobDescription}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
