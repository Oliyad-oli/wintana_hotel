import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Language } from '../types';
import { Menu, X, CalendarCheck, Globe } from 'lucide-react';

interface HeaderProps {
  onOpenBooking: (roomType?: string) => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onOpenBooking,
  activeSection,
  onNavigate,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'rooms', label: t('nav.rooms') },
    { id: 'dining', label: t('nav.dining') },
    { id: 'experiences', label: t('nav.experiences') },
    { id: 'about', label: t('nav.about') },
    { id: 'contact', label: t('nav.contact') },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(id);
  };

  const languages: { code: Language; label: string; native: string }[] = [
    { code: 'en', label: 'EN', native: 'English' },
    { code: 'om', label: 'OM', native: 'Afaan Oromoo' },
    { code: 'am', label: 'አማ', native: 'አማርኛ' },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0F3D3E]/95 backdrop-blur-md text-white shadow-lg border-b border-[#C59B27]/30 py-3'
            : 'bg-[#0F3D3E] text-white py-3.5 border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Authentic Winta Hotel Logo + Wordmark */}
          <button
            onClick={() => handleLinkClick('home')}
            className="text-left group flex items-center gap-3 shrink-0 cursor-pointer"
            aria-label="Winta Hotel Home"
          >
            <img
              src="/winta-logo.png"
              alt="Winta Hotel Logo"
              className="h-9 sm:h-10 w-auto rounded border border-[#C59B27]/50 shadow-xs object-contain"
            />
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-wider text-white group-hover:text-[#F3E7C4] transition-colors whitespace-nowrap">
              WINTA HOTEL
            </span>
          </button>

          {/* Zone 2: Clean single-line navigation links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-stone-200">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`transition-colors whitespace-nowrap shrink-0 cursor-pointer hover:text-white py-1 relative ${
                  activeSection === link.id
                    ? 'text-[#F3E7C4] font-semibold'
                    : 'text-stone-200'
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C59B27]" />
                )}
              </button>
            ))}
          </nav>

          {/* Zone 3: Language Switcher & Primary CTA */}
          <div className="flex items-center gap-3 sm:gap-4 shrink-0">
            <div
              className="hidden sm:flex items-center gap-1 bg-[#092829] p-1 rounded border border-[#C59B27]/35"
              aria-label="Language Selector"
            >
              <Globe className="w-3.5 h-3.5 text-[#C59B27] ml-1 mr-0.5" />
              {languages.map((item) => (
                <button
                  key={item.code}
                  onClick={() => setLanguage(item.code)}
                  title={item.native}
                  className={`px-2 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    language === item.code
                      ? 'bg-[#C59B27] text-[#092829] font-bold shadow-xs'
                      : 'text-stone-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => onOpenBooking()}
              className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#092829] bg-[#C59B27] hover:bg-[#d6ac37] rounded transition-colors whitespace-nowrap shrink-0 shadow-sm flex items-center gap-2 cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#092829]" />
              <span>{t('nav.book')}</span>
            </button>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-stone-200 hover:text-white rounded hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[64px] z-30 bg-[#0F3D3E] text-white border-b border-[#C59B27]/30 shadow-2xl p-6 transition-all">
          <div className="mb-5 pb-4 border-b border-white/10">
            <p className="text-xs text-[#C59B27] mb-2 uppercase tracking-wider font-semibold">
              {t('footer.langLabel')}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {languages.map((item) => (
                <button
                  key={item.code}
                  onClick={() => setLanguage(item.code)}
                  className={`py-2 px-3 text-xs font-semibold rounded text-center transition-all cursor-pointer ${
                    language === item.code
                      ? 'bg-[#C59B27] text-[#092829]'
                      : 'bg-[#092829] text-stone-300 hover:bg-white/10'
                  }`}
                >
                  <div>{item.label}</div>
                  <div className="text-[10px] font-normal opacity-80">{item.native}</div>
                </button>
              ))}
            </div>
          </div>

          <nav className="flex flex-col gap-3 text-base font-medium">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`text-left py-2 px-1 hover:text-[#F3E7C4] transition-colors border-b border-white/5 cursor-pointer ${
                  activeSection === link.id ? 'text-[#F3E7C4] font-semibold' : 'text-stone-200'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="mt-5 pt-2">
            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-3 text-sm font-semibold text-[#092829] bg-[#C59B27] hover:bg-[#d6ac37] rounded text-center transition-colors shadow-xs cursor-pointer"
            >
              {t('nav.book')}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
