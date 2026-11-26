'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { api } from '@/services/api';
import { Image as ImageIcon, X, Calendar, Tag } from 'lucide-react';

export default function GaleriPage() {
  const [gallery, setGallery] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [lightboxItem, setLightboxItem] = useState<any>(null);

  useEffect(() => {
    async function loadGallery() {
      try {
        const data = await api.getGallery();
        setGallery(data || []);
      } catch (err) {}
    }
    loadGallery();
  }, []);

  const categories = ['Semua', 'Internal', 'Workshop', 'Pengabdian'];

  const filteredGallery = gallery.filter((item) => {
    if (selectedCategory === 'Semua') return true;
    return item.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-brand-soft py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-brand-ice text-brand-primary uppercase tracking-wider">
              Dokumentasi & Memori
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-brand-navy tracking-tight">
              Galeri Kegiatan HMPSI
            </h1>
            <p className="text-slate-600 text-base leading-relaxed">
              Arsip visual kegiatan seminar, workshop coding, rapat kerja, dan pengabdian masyarakat fungsionaris HMPSI.
            </p>
          </div>

          {/* Category Filter */}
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

          {/* Grid Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => setLightboxItem(item)}
                className="bg-white rounded-2xl border border-slate-100 shadow-xs hover:shadow-lg transition-all overflow-hidden cursor-pointer group flex flex-col"
              >
                <div className="h-60 relative overflow-hidden bg-slate-100">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-brand-navy/90 text-white shadow-xs">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-heading font-bold text-base text-brand-navy group-hover:text-brand-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">{item.description}</p>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[11px] text-slate-400">
                    <span>{item.album}</span>
                    <span>{item.date}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxItem(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-h-[60vh] bg-black">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="w-full h-full object-contain max-h-[60vh] mx-auto"
              />
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 text-white hover:bg-black/90"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-2">
              <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-brand-ice text-brand-primary">
                {lightboxItem.category} &bull; {lightboxItem.album}
              </span>
              <h3 className="font-heading font-bold text-xl text-brand-navy">{lightboxItem.title}</h3>
              <p className="text-sm text-slate-600">{lightboxItem.description}</p>
              <p className="text-xs text-slate-400 pt-2">Tanggal: {lightboxItem.date}</p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}
