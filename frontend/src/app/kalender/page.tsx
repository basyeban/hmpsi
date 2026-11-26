'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { api } from '@/services/api';
import { Calendar as CalendarIcon, Clock, MapPin, Tag, ChevronRight, X } from 'lucide-react';

export default function KalenderPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [selectedEvent, setSelectedEvent] = useState<any>(null);

  useEffect(() => {
    async function loadEvents() {
      try {
        const data = await api.getEvents({ public: true });
        setEvents(data || []);
      } catch (err) {}
    }
    loadEvents();
  }, []);

  const categories = ['Semua', 'Seminar', 'Workshop', 'Internal', 'Pengabdian'];

  const filteredEvents = events.filter((e) => {
    if (selectedCategory === 'Semua') return true;
    return e.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-brand-soft py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-ice text-brand-primary uppercase tracking-wider">
              Agenda & Timeline
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-navy tracking-tight">
              Kalender Kegiatan HMPSI
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Jadwal pelaksanaan rapat, pelatihan, seminar, dan pengabdian masyarakat mahasiswa Sistem Informasi.
            </p>
          </div>

          {/* Filter Categories */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-brand-primary text-white shadow-sm'
                    : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Events List */}
          <div className="space-y-4 max-w-4xl mx-auto">
            {filteredEvents.map((evt) => (
              <div
                key={evt.id}
                onClick={() => setSelectedEvent(evt)}
                className="bg-white p-6 sm:p-7 rounded-2xl border border-slate-100 shadow-xs hover:shadow-md transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 group"
              >
                <div className="flex items-start gap-4">
                  {/* Date badge */}
                  <div className="w-16 h-16 rounded-xl bg-brand-ice text-brand-primary flex flex-col items-center justify-center shrink-0 border border-brand-primary/10">
                    <span className="text-[10px] uppercase font-bold tracking-wider">
                      {new Date(evt.startDate).toLocaleString('id-ID', { month: 'short' })}
                    </span>
                    <span className="text-xl font-extrabold text-brand-navy">
                      {new Date(evt.startDate).getDate()}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 text-[10px] font-bold uppercase rounded-md bg-brand-soft text-brand-primary border border-slate-200">
                        {evt.category}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">&bull; {evt.division}</span>
                    </div>
                    <h3 className="font-heading font-bold text-lg text-brand-navy group-hover:text-brand-primary transition-colors">
                      {evt.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-1">{evt.description}</p>
                  </div>
                </div>

                <div className="sm:text-right space-y-1 text-xs text-slate-500 shrink-0">
                  <div className="flex items-center sm:justify-end gap-1.5 font-medium">
                    <Clock className="w-3.5 h-3.5 text-brand-cyan" />
                    <span>{new Date(evt.startDate).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB</span>
                  </div>
                  <div className="flex items-center sm:justify-end gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-brand-cyan" />
                    <span>{evt.location}</span>
                  </div>
                </div>
              </div>
            ))}

            {filteredEvents.length === 0 && (
              <div className="text-center py-16 bg-white rounded-2xl border border-slate-100 p-8 space-y-2">
                <p className="text-base font-semibold text-brand-navy">Tidak ada agenda pada kategori ini</p>
                <p className="text-xs text-slate-500">Silakan pilih kategori lainnya.</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Event Detail Modal */}
      {selectedEvent && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl animate-in zoom-in-95">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-brand-ice text-brand-primary">
                  {selectedEvent.category} &bull; {selectedEvent.division}
                </span>
                <h2 className="font-heading font-bold text-2xl text-brand-navy mt-2">{selectedEvent.title}</h2>
              </div>
              <button
                onClick={() => setSelectedEvent(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed">{selectedEvent.description}</p>

            <div className="p-4 rounded-xl bg-brand-soft border border-slate-100 space-y-2 text-xs">
              <div className="flex items-center gap-2">
                <CalendarIcon className="w-4 h-4 text-brand-cyan" />
                <span className="font-medium text-brand-navy">
                  {new Date(selectedEvent.startDate).toLocaleDateString('id-ID', { dateStyle: 'full' })}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-cyan" />
                <span className="font-medium text-brand-navy">
                  Pukul {new Date(selectedEvent.startDate).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-brand-cyan" />
                <span className="font-medium text-brand-navy">{selectedEvent.location}</span>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setSelectedEvent(null)}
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
