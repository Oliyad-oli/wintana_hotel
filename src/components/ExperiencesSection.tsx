import React from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { experiencesData } from '../data/hotelData';
import { Clock, ShieldCheck, ArrowRight, Compass, Info } from 'lucide-react';

interface ExperiencesSectionProps {
  onInquireExperience: (experienceTitle: string) => void;
}

export const ExperiencesSection: React.FC<ExperiencesSectionProps> = ({
  onInquireExperience,
}) => {
  const { language, t } = useLanguage();

  return (
    <section id="experiences" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#1E293B] border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C59B27] mb-2">
            <span>Harar, Ethiopia</span>
            <span aria-hidden="true">·</span>
            <span>{t('experiences.kicker')}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F3D3E] leading-tight text-balance">
            {t('experiences.title')}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-3 font-normal leading-relaxed">
            {t('experiences.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {experiencesData.map((exp) => (
            <div
              key={exp.id}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                  <img
                    src={exp.image}
                    alt={exp.title[language]}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#092829]/90 via-black/30 to-transparent" />

                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-white bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded">
                      {exp.category[language]}
                    </span>

                    <span
                      className={`text-[11px] font-semibold px-2.5 py-1 rounded flex items-center gap-1.5 ${
                        exp.coordinationType === 'hotel_coordinated'
                          ? 'bg-[#0F3D3E] text-[#F3E7C4]'
                          : 'bg-slate-800 text-stone-200'
                      }`}
                    >
                      <ShieldCheck className="w-3.5 h-3.5 text-[#C59B27]" />
                      <span>
                        {exp.coordinationType === 'hotel_coordinated'
                          ? t('experiences.coordinated')
                          : t('experiences.independent')}
                      </span>
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <div className="flex items-center gap-1.5 text-xs text-[#F3E7C4] font-medium mb-1">
                      <Clock className="w-3.5 h-3.5 text-[#C59B27]" />
                      <span>{exp.duration[language]}</span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold leading-snug">
                      {exp.title[language]}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                    {exp.description[language]}
                  </p>

                  <div className="space-y-2 mb-4">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {t('experiences.highlights')}
                    </h4>
                    <ul className="space-y-1.5">
                      {exp.highlights.map((h, idx) => (
                        <li key={idx} className="text-xs text-[#1E293B] flex items-start gap-2">
                          <span className="text-[#C59B27] font-bold">·</span>
                          <span>{h[language]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3 bg-[#FAF8F5] rounded-lg text-xs text-slate-600 border border-slate-200/70 leading-relaxed">
                    <span className="font-semibold text-[#1E293B]">{t('experiences.noteLabel')}</span>
                    {exp.coordinationNote[language]}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-3 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs text-slate-500">{t('experiences.subjectNote')}</span>
                <button
                  onClick={() => onInquireExperience(exp.title[language])}
                  className="py-2.5 px-4 bg-[#0F3D3E] hover:bg-[#092829] text-white text-xs font-semibold rounded-lg transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <Compass className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>{t('experiences.inquire')}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#C59B27]" />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="p-5 rounded-2xl bg-white border border-slate-200 flex items-start gap-3.5 text-xs text-slate-600 leading-relaxed">
          <Info className="w-5 h-5 text-[#C59B27] shrink-0 mt-0.5" />
          <div>
            {t('experiences.disclaimer')}
          </div>
        </div>
      </div>
    </section>
  );
};
