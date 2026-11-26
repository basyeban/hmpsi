'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { api } from '@/services/api';
import { WorkProgram } from '@/types';
import { Calendar, MapPin, User, Filter, Search, Sparkles, X } from 'lucide-react';

export default function ProgramKerjaPage() {
  const [programs, setPrograms] = useState<WorkProgram[]>([]);
  const [selectedDivision, setSelectedDivision] = useState<string>('Semua');
  const [selectedStatus, setSelectedStatus] = useState<string>('Semua');
  const [selectedProgram, setSelectedProgram] = useState<WorkProgram | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadPrograms() {
      try {
        const data = await api.getPrograms();
        setPrograms(data || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadPrograms();
  }, []);

  const divisions = ['Semua', 'Litbang', 'PSDM', 'Infokom', 'Humas', 'Sekretariat'];
  const statuses = ['Semua', 'Direncanakan', 'Berlangsung', 'Selesai'];

  const filteredPrograms = programs.filter((p) => {
    const matchDiv = selectedDivision === 'Semua' || p.division.toLowerCase().includes(selectedDivision.toLowerCase());
    const matchStatus = selectedStatus === 'Semua' || p.status.toLowerCase() === selectedStatus.toLowerCase();
    return matchDiv && matchStatus;
  });

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-brand-soft py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-ice text-brand-primary uppercase tracking-wider">
              Agenda & Inisiatif
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-navy tracking-tight">
              Program Kerja HMPSI
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Daftar seluruh program kerja kabinet aktif dengan sasaran capaian, linimasa pelaksanaan, dan transparansi progres.
            </p>
          </div>

          {/* Filters Bar */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-wrap items-center justify-between gap-4">
            {/* Division Filter */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-400 mr-2 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5" />
                Divisi:
              </span>
              {divisions.map((div) => (
                <button
                  key={div}
                  onClick={() => setSelectedDivision(div)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedDivision === div
                      ? 'bg-brand-primary text-white shadow-xs'
                      : 'bg-brand-soft text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {div}
                </button>
              ))}
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 mr-1">Status:</span>
              {statuses.map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedStatus(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedStatus === st
                      ? 'bg-brand-navy text-white shadow-xs'
                      : 'bg-brand-soft text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Program Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPrograms.map((prog) => (
              <div
                key={prog.id}
                onClick={() => setSelectedProgram(prog)}
                className="bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-lg transition-all overflow-hidden flex flex-col cursor-pointer group"
              >
                <div className="h-48 relative overflow-hidden bg-slate-100">
                  <img
                    src={prog.posterUrl || '/assets/banner.png'}
                    alt={prog.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-white/95 text-brand-navy shadow-xs">
                      {prog.division}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span
                      className={`px-2.5 py-1 text-xs font-semibold rounded-full shadow-xs ${
                        prog.status === 'Berlangsung'
                          ? 'bg-amber-100 text-amber-800'
                          : prog.status === 'Selesai'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-brand-ice text-brand-primary'
                      }`}
                    >
                      {prog.status}
                    </span>
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-heading font-bold text-lg text-brand-navy group-hover:text-brand-primary transition-colors line-clamp-2">
                      {prog.name}
                    </h3>
                    <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">{prog.description}</p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-slate-100 text-xs text-slate-500">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
                      <span>{prog.startDate} s.d. {prog.endDate}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
                      <span className="truncate">{prog.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-brand-cyan shrink-0" />
                      <span className="truncate">PJ: {prog.personInCharge}</span>
                    </div>

                    {/* Progress */}
                    <div className="space-y-1 pt-1">
                      <div className="flex justify-between text-[11px] font-medium">
                        <span>Progres Pelaksanaan</span>
                        <span className="text-brand-primary font-bold">{prog.progressPercent}%</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-brand-primary to-brand-cyan rounded-full transition-all"
                          style={{ width: `${prog.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredPrograms.length === 0 && (
            <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 p-8 space-y-2">
              <p className="text-base font-semibold text-brand-navy">Tidak ada program kerja yang cocok</p>
              <p className="text-xs text-slate-500">Coba ubah filter divisi atau status di atas.</p>
            </div>
          )}
        </div>
      </main>

      {/* Program Detail Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-brand-ice text-brand-primary">
                  {selectedProgram.division}
                </span>
                <h2 className="font-heading font-bold text-2xl text-brand-navy mt-2">{selectedProgram.name}</h2>
              </div>
              <button
                onClick={() => setSelectedProgram(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="rounded-xl overflow-hidden h-60 bg-slate-100">
              <img
                src={selectedProgram.posterUrl || '/assets/banner.png'}
                alt={selectedProgram.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4 text-sm text-slate-600">
              <div>
                <h4 className="font-bold text-brand-navy text-xs uppercase tracking-wider">Deskripsi Kegiatan</h4>
                <p className="mt-1 leading-relaxed">{selectedProgram.description}</p>
              </div>

              <div>
                <h4 className="font-bold text-brand-navy text-xs uppercase tracking-wider">Tujuan Program</h4>
                <p className="mt-1 leading-relaxed">{selectedProgram.purpose || '-'}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 p-4 rounded-xl bg-brand-soft border border-slate-100 text-xs">
                <div>
                  <span className="text-slate-400 font-bold block">Jadwal Pelaksanaan</span>
                  <span className="font-semibold text-brand-navy">{selectedProgram.startDate} s.d. {selectedProgram.endDate}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block">Lokasi</span>
                  <span className="font-semibold text-brand-navy">{selectedProgram.location}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block">Penanggung Jawab</span>
                  <span className="font-semibold text-brand-navy">{selectedProgram.personInCharge}</span>
                </div>
                <div>
                  <span className="text-slate-400 font-bold block">Status Pelaksanaan</span>
                  <span className="font-semibold text-brand-primary">{selectedProgram.status}</span>
                </div>
              </div>

              {selectedProgram.documentationNotes && (
                <div>
                  <h4 className="font-bold text-brand-navy text-xs uppercase tracking-wider">Catatan & Dokumentasi</h4>
                  <p className="mt-1 text-xs text-slate-500 bg-slate-50 p-3 rounded-lg border border-slate-100">
                    {selectedProgram.documentationNotes}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setSelectedProgram(null)}
                className="px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 transition-colors"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
