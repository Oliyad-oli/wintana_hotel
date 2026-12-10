import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { MapPin, Utensils, Compass, ArrowRight } from 'lucide-react';
import { hotelFrontImage, hotelTerraceImage, cafeBalconyImage } from '../data/hotelData';

interface WelcomeSectionProps {
  onExploreRooms: () => void;
  onExploreDining: () => void;
}

export const WelcomeSection: React.FC<WelcomeSectionProps> = ({
  onExploreRooms,
  onExploreDining,
}) => {
  const { t } = useLanguage();

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Narrative */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C59B27]">
              <span>Winta Hotel</span>
              <span aria-hidden="true">·</span>
              <span>{t('welcome.kicker')}</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F3D3E] leading-[1.15] text-balance">
              {t('welcome.title')}
            </h2>

            <p className="text-base sm:text-lg text-slate-700 leading-relaxed font-normal">
              {t('welcome.p1')}
            </p>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {t('welcome.p2')}
            </p>

            {/* Core Guest Highlights */}
            <div className="pt-4 space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                <div className="p-2.5 rounded-lg bg-[#FAF8F5] text-[#0F3D3E] shrink-0 border border-slate-200">
                  <MapPin className="w-5 h-5 text-[#C59B27]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1E293B]">{t('welcome.feature1.title')}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{t('welcome.feature1.desc')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                <div className="p-2.5 rounded-lg bg-[#FAF8F5] text-[#0F3D3E] shrink-0 border border-slate-200">
                  <Utensils className="w-5 h-5 text-[#C59B27]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1E293B]">{t('welcome.feature2.title')}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{t('welcome.feature2.desc')}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                <div className="p-2.5 rounded-lg bg-[#FAF8F5] text-[#0F3D3E] shrink-0 border border-slate-200">
                  <Compass className="w-5 h-5 text-[#C59B27]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1E293B]">{t('welcome.feature3.title')}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 mt-0.5">{t('welcome.feature3.desc')}</p>
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={onExploreRooms}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F3D3E] hover:text-[#092829] transition-colors group cursor-pointer"
              >
                <span>{t('welcome.cta')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform text-[#C59B27]" />
              </button>

              <span className="text-slate-300">·</span>

              <button
                onClick={onExploreDining}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0F3D3E] transition-colors cursor-pointer"
              >
                <span>{t('welcome.secondaryCta')}</span>
              </button>
            </div>
          </div>

          {/* Right Column: Real Winta Hotel Photo Collage */}
          <div className="lg:col-span-6 relative">
            <div className="grid grid-cols-12 gap-4 items-center">
              <div className="col-span-7 rounded-2xl overflow-hidden shadow-lg border border-slate-200/80 group bg-white">
                <img
                  src={hotelFrontImage}
                  alt="Winta Hotel main front facade"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-[380px] object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
                />
                <div className="p-3 bg-white text-xs text-slate-600 flex items-center justify-between border-t border-slate-100">
                  <span className="font-medium text-[#1E293B]">{t('gallery.front')}</span>
                  <span className="text-[11px] text-[#C59B27] font-semibold">Harar</span>
                </div>
              </div>

              <div className="col-span-5 space-y-4">
                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200/80 group bg-white">
                  <img
                    src={hotelTerraceImage}
                    alt="Winta Hotel outdoor garden terrace seating"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-[180px] object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
                  />
                  <div className="p-2.5 bg-white text-xs text-slate-700 font-medium border-t border-slate-100">
                    {t('gallery.terrace')}
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden shadow-md border border-slate-200/80 group bg-white">
                  <img
                    src={cafeBalconyImage}
                    alt="Winta Hotel upper balconies and sign"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-[140px] object-cover group-hover:scale-103 transition-transform duration-700 ease-out"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
