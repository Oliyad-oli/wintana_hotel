import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { galleryImages } from '../data/hotelData';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const { t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handlePrev = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex - 1 + galleryImages.length) % galleryImages.length);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((selectedIndex + 1) % galleryImages.length);
  };

  return (
    <section className="py-20 lg:py-24 bg-white text-[#1E293B] border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C59B27] mb-2">
            <span>Winta Hotel</span>
            <span aria-hidden="true">·</span>
            <span>{t('gallery.kicker')}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F3D3E] leading-tight text-balance">
            {t('gallery.title')}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-3 font-normal leading-relaxed">
            {t('gallery.description')}
          </p>
        </div>

        {/* Clean Responsive Photo Mosaic */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((img, idx) => (
            <button
              key={img.src}
              onClick={() => setSelectedIndex(idx)}
              className={`group relative overflow-hidden rounded-xl border border-slate-200 bg-[#FAF8F5] text-left cursor-pointer ${
                idx === 0 ? 'col-span-2 row-span-2 aspect-[4/3] sm:aspect-auto sm:h-full' : 'aspect-[4/3]'
              }`}
            >
              <img
                src={img.src}
                alt={t(img.captionKey)}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#092829]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3.5">
                <span className="text-xs font-medium text-white">
                  {t(img.captionKey)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedIndex(null)}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label={t('rooms.close')}
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={handlePrev}
            className="absolute left-3 sm:left-6 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full flex flex-col items-center">
            <img
              src={galleryImages[selectedIndex].src}
              alt={t(galleryImages[selectedIndex].captionKey)}
              className="max-h-[78vh] w-auto max-w-full rounded-xl shadow-2xl object-contain"
            />
            <p className="text-sm font-medium text-[#F3E7C4] mt-4 text-center">
              {t(galleryImages[selectedIndex].captionKey)}
            </p>
          </div>

          <button
            onClick={handleNext}
            className="absolute right-3 sm:right-6 p-3 rounded-full bg-white/10 hover:bg-white/25 text-white transition-colors cursor-pointer"
            aria-label="Next photo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};
