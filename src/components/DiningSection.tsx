import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { diningItems, restaurantImage } from '../data/hotelData';
import { Coffee, UtensilsCrossed, Croissant, Sparkles, Info } from 'lucide-react';

interface DiningSectionProps {
  onInquireDining: () => void;
}

export const DiningSection: React.FC<DiningSectionProps> = ({ onInquireDining }) => {
  const { language, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<'all' | 'ethiopian' | 'bakery' | 'beverage'>('all');

  const filteredItems = activeTab === 'all'
    ? diningItems
    : diningItems.filter((item) => item.category === activeTab);

  return (
    <section id="dining" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#1E293B] border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C59B27] mb-2">
            <span>Winta Hotel</span>
            <span aria-hidden="true">·</span>
            <span>{t('dining.kicker')}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F3D3E] leading-tight text-balance">
            {t('dining.title')}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-3 font-normal leading-relaxed">
            {t('dining.description')}
          </p>
        </div>

        {/* Feature Banner: Real Winta Restaurant Hall */}
        <div className="relative rounded-3xl overflow-hidden shadow-xl mb-16 border border-slate-200">
          <div className="aspect-[16/9] sm:aspect-[21/9] w-full bg-slate-900 relative">
            <img
              src={restaurantImage}
              alt="Winta Restaurant interior dining room with carved wooden chairs"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#092829]/95 via-[#0F3D3E]/55 to-transparent" />

            <div className="absolute bottom-6 sm:bottom-10 left-6 sm:left-10 right-6 sm:right-10 text-white max-w-2xl">
              <span className="text-xs uppercase tracking-widest text-[#F3E7C4] font-semibold flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#C59B27]" />
                {t('dining.bannerKicker')}
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl font-bold mt-1 text-white">
                {t('dining.bannerTitle')}
              </h3>
              <p className="text-xs sm:text-sm text-stone-200 mt-2 font-normal leading-relaxed hidden sm:block">
                {t('dining.bannerDesc')}
              </p>
            </div>
          </div>
        </div>

        {/* 3 Dining Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-14">
          <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-slate-200 flex items-center justify-center text-[#0F3D3E] mb-4">
              <UtensilsCrossed className="w-5 h-5 text-[#C59B27]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#0F3D3E] mb-2">
              {t('dining.restaurant.title')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t('dining.restaurant.desc')}
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-slate-200 flex items-center justify-center text-[#0F3D3E] mb-4">
              <Croissant className="w-5 h-5 text-[#C59B27]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#0F3D3E] mb-2">
              {t('dining.bakery.title')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t('dining.bakery.desc')}
            </p>
          </div>

          <div className="bg-white p-7 rounded-2xl border border-slate-200/80 shadow-xs">
            <div className="w-10 h-10 rounded-xl bg-[#FAF8F5] border border-slate-200 flex items-center justify-center text-[#0F3D3E] mb-4">
              <Coffee className="w-5 h-5 text-[#C59B27]" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#0F3D3E] mb-2">
              {t('dining.coffee.title')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              {t('dining.coffee.desc')}
            </p>
          </div>
        </div>

        {/* Selected Menu Showcase */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-6">
            <div>
              <h3 className="text-lg font-serif font-bold text-[#0F3D3E]">
                {t('dining.menuTitle')}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {t('dining.menuSub')}
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#FAF8F5] rounded-lg border border-slate-200/60">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  activeTab === 'all'
                    ? 'bg-[#0F3D3E] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#1E293B]'
                }`}
              >
                {t('dining.tab.all')}
              </button>
              <button
                onClick={() => setActiveTab('ethiopian')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  activeTab === 'ethiopian'
                    ? 'bg-[#0F3D3E] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#1E293B]'
                }`}
              >
                {t('dining.tab.ethiopian')}
              </button>
              <button
                onClick={() => setActiveTab('bakery')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  activeTab === 'bakery'
                    ? 'bg-[#0F3D3E] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#1E293B]'
                }`}
              >
                {t('dining.tab.bakery')}
              </button>
              <button
                onClick={() => setActiveTab('beverage')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                  activeTab === 'beverage'
                    ? 'bg-[#0F3D3E] text-white shadow-xs'
                    : 'text-slate-600 hover:text-[#1E293B]'
                }`}
              >
                {t('dining.tab.beverage')}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl bg-[#FAF8F5] border border-slate-200/70 hover:border-slate-300 transition-colors"
              >
                <div className="flex items-start justify-between gap-2 mb-1.5">
                  <h4 className="text-sm font-bold text-[#1E293B]">
                    {item.name[language]}
                  </h4>
                  <span className="text-[11px] font-semibold text-[#0F3D3E] bg-white border border-slate-200 px-2 py-0.5 rounded shrink-0">
                    {item.tag[language]}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed font-normal">
                  {item.description[language]}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <Info className="w-4 h-4 text-[#C59B27] shrink-0" />
              <span>{t('dining.notice')}</span>
            </div>

            <button
              onClick={onInquireDining}
              className="px-5 py-2.5 bg-[#C59B27] hover:bg-[#d6ac37] text-[#092829] text-xs font-semibold rounded-lg transition-colors cursor-pointer shrink-0 shadow-xs"
            >
              {t('dining.cta')}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
