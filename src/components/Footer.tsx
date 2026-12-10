import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../types';
import { hotelContacts } from '../data/hotelData';
import { MapPin, Globe, ExternalLink, X } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { language, setLanguage, t } = useLanguage();
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const languages: { code: Language; label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'om', label: 'Afaan Oromoo' },
    { code: 'am', label: 'አማርኛ' },
  ];

  return (
    <footer className="bg-[#092829] text-stone-300 border-t border-[#0F3D3E] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/10">
          {/* Brand & Logo */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/winta-logo.png"
                alt="Winta Hotel Logo"
                className="h-10 w-auto rounded border border-[#C59B27]/50 object-contain"
              />
              <div>
                <div className="font-serif text-xl font-bold tracking-wider text-white">
                  WINTA HOTEL
                </div>
                <div className="text-[11px] uppercase tracking-widest text-[#C59B27] font-semibold">
                  HARAR, ETHIOPIA
                </div>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed max-w-sm">
              {t('footer.tagline')}
            </p>

            <div className="pt-2 text-xs text-stone-300 space-y-1">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C59B27] shrink-0 mt-0.5" />
                <span>{hotelContacts.address}</span>
              </div>
              <div className="text-[11px] text-[#F3E7C4] pl-5">
                {hotelContacts.addressDetail}
              </div>
            </div>

            <div className="pt-3">
              <div className="flex items-center gap-1.5 text-xs text-stone-300 mb-2">
                <Globe className="w-3.5 h-3.5 text-[#C59B27]" />
                <span className="uppercase tracking-wider font-semibold">{t('footer.langLabel')}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {languages.map((item) => (
                  <button
                    key={item.code}
                    onClick={() => setLanguage(item.code)}
                    className={`px-2.5 py-1 text-xs rounded transition-colors cursor-pointer ${
                      language === item.code
                        ? 'bg-[#C59B27] text-[#092829] font-bold'
                        : 'bg-white/10 text-stone-300 hover:bg-white/20 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F3E7C4]">
              {t('footer.quickLinks')}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => onNavigate('rooms')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.rooms')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('dining')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.dining')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('experiences')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.experiences')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('about')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.about')}
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('contact')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  {t('nav.contact')}
                </button>
              </li>
            </ul>
          </div>

          {/* Harar Highlights */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F3E7C4]">
              {t('footer.culture')}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-stone-300">
              <li>Harar Jugol Walled City</li>
              <li>Ras Mekonnen Statue</li>
              <li>Traditional Hyena Feeding</li>
              <li>Arthur Rimbaud Cultural Center</li>
              <li>Babile Valley &amp; Market</li>
              <li>Dire Dawa Airport Transfers</li>
            </ul>
          </div>

          {/* Direct Contacts */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#F3E7C4]">
              {t('footer.contact')}
            </h4>
            <div className="space-y-2 text-xs sm:text-sm">
              <div>
                <p className="text-[11px] text-stone-400">{t('footer.phonesLabel')}</p>
                {hotelContacts.phones.map((phone, idx) => (
                  <a
                    key={idx}
                    href={`tel:${phone.raw}`}
                    className="block text-stone-200 hover:text-white transition-colors font-medium"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>

              <div className="pt-1">
                <p className="text-[11px] text-stone-400">{t('footer.emailsLabel')}</p>
                {hotelContacts.emails.map((email, idx) => (
                  <a
                    key={idx}
                    href={`mailto:${email}`}
                    className="block text-stone-200 hover:text-white transition-colors truncate"
                  >
                    {email}
                  </a>
                ))}
              </div>

              <div className="pt-2">
                <a
                  href={hotelContacts.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-[#F3E7C4] hover:text-white transition-colors underline"
                >
                  <span>{t('footer.facebook')}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-stone-400">
          <div className="text-center md:text-left space-y-1">
            <p>{t('footer.copyright')}</p>
            <p className="text-[11px] text-stone-400 max-w-xl">
              {t('footer.disclaimer')}
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs text-stone-400 shrink-0">
            <button
              onClick={() => setLegalModal('privacy')}
              className="hover:text-stone-200 transition-colors cursor-pointer"
            >
              {t('footer.privacy')}
            </button>
            <span>·</span>
            <button
              onClick={() => setLegalModal('terms')}
              className="hover:text-stone-200 transition-colors cursor-pointer"
            >
              {t('footer.terms')}
            </button>
          </div>
        </div>
      </div>

      {legalModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="relative bg-white text-[#1E293B] rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200">
            <button
              onClick={() => setLegalModal(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 text-slate-600 transition-colors cursor-pointer"
              aria-label={t('rooms.close')}
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="font-serif text-xl font-bold text-[#0F3D3E] mb-3">
              {legalModal === 'privacy' ? t('footer.privacy') : t('footer.terms')}
            </h3>

            <div className="text-xs text-slate-600 space-y-2.5 max-h-60 overflow-y-auto leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    Guest details provided through stay requests or contact messages (including your name, email address, and telephone number) are used solely by Winta Hotel reception to respond to your inquiry and prepare for your arrival in Harar.
                  </p>
                  <p>
                    Your contact details are never shared with unrelated third parties.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    Stay requests submitted online are verified directly with our reception desk to ensure accurate seasonal rates and room availability.
                  </p>
                  <p>
                    Please contact Winta Hotel directly if you require early arrival, late departure, or airport transfer arrangements from Dire Dawa.
                  </p>
                </>
              )}
            </div>

            <div className="mt-5 pt-3 border-t border-slate-100 flex justify-end">
              <button
                onClick={() => setLegalModal(null)}
                className="px-4 py-2 bg-[#0F3D3E] text-white text-xs font-semibold rounded-lg hover:bg-[#092829] transition-colors cursor-pointer"
              >
                {t('rooms.close')}
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
