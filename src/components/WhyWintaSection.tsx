import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Shield, Car, Wifi, HeartHandshake, BedDouble, CalendarCheck } from 'lucide-react';
import { hararNightGateImage } from '../data/hotelData';

interface WhyWintaSectionProps {
  onBookStay: () => void;
  onExploreRooms: () => void;
}

export const WhyWintaSection: React.FC<WhyWintaSectionProps> = ({
  onBookStay,
  onExploreRooms,
}) => {
  const { t } = useLanguage();

  return (
    <>
      <section className="py-20 lg:py-24 bg-[#FAF8F5] text-[#1E293B] border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C59B27] mb-2">
              <span>Winta Hotel</span>
              <span aria-hidden="true">·</span>
              <span>{t('why.kicker')}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F3D3E] leading-tight text-balance">
              {t('why.title')}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-slate-200 flex items-center justify-center text-[#0F3D3E] mb-5">
                <Shield className="w-6 h-6 text-[#C59B27]" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#0F3D3E] mb-2">
                {t('why.point1.title')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {t('why.point1.desc')}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-slate-200 flex items-center justify-center text-[#0F3D3E] mb-5">
                <Car className="w-6 h-6 text-[#C59B27]" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#0F3D3E] mb-2">
                {t('why.point2.title')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {t('why.point2.desc')}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-slate-200 flex items-center justify-center text-[#0F3D3E] mb-5">
                <Wifi className="w-6 h-6 text-[#C59B27]" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#0F3D3E] mb-2">
                {t('why.point3.title')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {t('why.point3.desc')}
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-[#FAF8F5] border border-slate-200 flex items-center justify-center text-[#0F3D3E] mb-5">
                <HeartHandshake className="w-6 h-6 text-[#C59B27]" />
              </div>
              <h3 className="font-serif text-lg font-bold text-[#0F3D3E] mb-2">
                {t('why.point4.title')}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                {t('why.point4.desc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA Banner with Harar Night Gate Photo */}
      <section className="relative py-24 lg:py-32 bg-[#092829] text-white overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={hararNightGateImage}
            alt="Historic Harar city gate illuminated at night"
            referrerPolicy="no-referrer"
            loading="lazy"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#092829] via-[#0F3D3E]/90 to-[#092829]/75" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8 text-center">
          <span className="text-xs uppercase tracking-widest text-[#F3E7C4] font-semibold mb-3 block">
            Harar, Ethiopia
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#FAF8F5] mb-6 leading-tight text-balance">
            {t('cta.title')}
          </h2>
          <p className="text-base sm:text-lg text-stone-200 max-w-2xl mx-auto mb-10 leading-relaxed font-normal text-pretty">
            {t('cta.description')}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
            <button
              onClick={onBookStay}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#C59B27] hover:bg-[#d6ac37] text-[#092829] text-sm font-semibold rounded-lg transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <CalendarCheck className="w-4 h-4 text-[#092829]" />
              <span>{t('cta.btnBook')}</span>
            </button>

            <button
              onClick={onExploreRooms}
              className="w-full sm:w-auto px-7 py-3.5 bg-white/10 hover:bg-white/20 border border-white/35 text-white text-sm font-semibold rounded-lg transition-all backdrop-blur-xs flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
            >
              <BedDouble className="w-4 h-4 text-[#C59B27]" />
              <span>{t('cta.btnRooms')}</span>
            </button>
          </div>
        </div>
      </section>
    </>
  );
};
