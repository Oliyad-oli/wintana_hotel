import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { hotelExteriorImage } from '../data/hotelData';
import { ArrowDown, CalendarCheck, BedDouble } from 'lucide-react';

interface HeroSectionProps {
  onBookStay: () => void;
  onExploreRooms: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onBookStay,
  onExploreRooms,
}) => {
  const { t } = useLanguage();

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center bg-[#092829] text-white overflow-hidden">
      {/* Real Winta Hotel Building Exterior */}
      <div className="absolute inset-0 z-0">
        <img
          src={hotelExteriorImage}
          alt="Winta Hotel building exterior in Harar, Ethiopia"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        {/* Measured contrast scrim for crisp legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#092829] via-[#0F3D3E]/80 to-[#092829]/55" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 py-20 text-center">
        <div className="inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-widest text-[#F3E7C4] font-medium mb-4">
          <span>Winta Hotel</span>
          <span aria-hidden="true">·</span>
          <span>{t('hero.badge')}</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#FAF8F5] mb-6 max-w-4xl mx-auto leading-[1.12] text-balance">
          {t('hero.title')}
        </h1>

        <p className="text-base sm:text-lg text-stone-200 font-normal max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
          {t('hero.description')}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
          <button
            onClick={onBookStay}
            className="w-full sm:w-auto px-7 py-3.5 text-sm font-semibold text-[#092829] bg-[#C59B27] hover:bg-[#d6ac37] hover:shadow-lg rounded transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 shadow-md shrink-0 whitespace-nowrap"
          >
            <CalendarCheck className="w-4 h-4 text-[#092829]" />
            <span>{t('hero.cta.book')}</span>
          </button>

          <button
            onClick={onExploreRooms}
            className="w-full sm:w-auto px-6 py-3.5 text-sm font-semibold text-[#FAF8F5] bg-white/10 hover:bg-white/20 border border-white/35 hover:border-white/70 rounded transition-all duration-200 cursor-pointer flex items-center justify-center gap-2 backdrop-blur-sm shrink-0 whitespace-nowrap"
          >
            <BedDouble className="w-4 h-4 text-[#C59B27]" />
            <span>{t('hero.cta.rooms')}</span>
          </button>
        </div>

        <div className="mt-14 hidden sm:flex flex-col items-center gap-2 text-xs text-stone-300 opacity-85">
          <span>{t('hero.scroll')}</span>
          <ArrowDown className="w-4 h-4 animate-bounce text-[#C59B27]" />
        </div>
      </div>
    </section>
  );
};
