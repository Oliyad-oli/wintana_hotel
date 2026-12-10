import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { hotelContacts } from '../data/hotelData';
import { Phone, Mail, MapPin, MessageSquare, Send, CheckCircle2, AlertCircle } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    preferredContact: 'phone',
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.fullName.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError(t('contact.form.errRequired'));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setError(t('contact.form.errEmail'));
      return;
    }

    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#1E293B] border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="max-w-3xl mb-14">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C59B27] mb-2">
            <span>Winta Hotel</span>
            <span aria-hidden="true">·</span>
            <span>{t('contact.kicker')}</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F3D3E] leading-tight text-balance">
            {t('contact.title')}
          </h2>
          <p className="text-base sm:text-lg text-slate-600 mt-3 font-normal leading-relaxed">
            {t('contact.description')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Channels */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 rounded-xl bg-[#FAF8F5] text-[#0F3D3E] shrink-0 border border-slate-200">
                  <MapPin className="w-5 h-5 text-[#C59B27]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1E293B]">{t('contact.info.addressTitle')}</h3>
                  <p className="text-xs sm:text-sm text-slate-700 mt-1 leading-relaxed">
                    {hotelContacts.address}
                  </p>
                  <p className="text-xs text-[#C59B27] font-medium mt-1">
                    {hotelContacts.addressDetail}
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="flex items-start gap-3.5 mb-3">
                <div className="p-2.5 rounded-xl bg-[#FAF8F5] text-[#0F3D3E] shrink-0 border border-slate-200">
                  <Phone className="w-5 h-5 text-[#C59B27]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1E293B]">{t('contact.info.phoneTitle')}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{t('contact.info.phoneSub')}</p>
                </div>
              </div>

              <div className="space-y-2 pl-11">
                {hotelContacts.phones.map((phone, idx) => (
                  <a
                    key={idx}
                    href={`tel:${phone.raw}`}
                    className="flex items-center justify-between text-xs sm:text-sm font-medium text-[#1E293B] hover:text-[#0F3D3E] transition-colors py-1 border-b border-slate-100 last:border-0"
                  >
                    <span>{phone.display}</span>
                    {phone.primary && (
                      <span className="text-[10px] bg-[#FAF8F5] text-[#0F3D3E] border border-[#0F3D3E]/20 font-semibold px-2 py-0.5 rounded">
                        {t('contact.info.primaryBadge')}
                      </span>
                    )}
                  </a>
                ))}
              </div>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="p-2.5 rounded-xl bg-emerald-50 text-[#0F3D3E] shrink-0 border border-emerald-200">
                    <MessageSquare className="w-5 h-5 text-[#0F3D3E]" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-[#1E293B]">{t('contact.info.whatsappTitle')}</h3>
                    <p className="text-xs text-slate-500">+251 91 574 0050</p>
                  </div>
                </div>

                <a
                  href={hotelContacts.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-[#0F3D3E] hover:bg-[#092829] text-white text-xs font-semibold rounded-lg transition-colors cursor-pointer shrink-0 shadow-xs"
                >
                  {t('contact.info.whatsappBtn')}
                </a>
              </div>
            </div>

            <div className="p-6 bg-white rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="flex items-start gap-3.5 mb-3">
                <div className="p-2.5 rounded-xl bg-[#FAF8F5] text-[#0F3D3E] shrink-0 border border-slate-200">
                  <Mail className="w-5 h-5 text-[#C59B27]" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-[#1E293B]">{t('contact.info.emailTitle')}</h3>
                  <p className="text-xs text-slate-500 mt-0.5">{t('contact.info.emailSub')}</p>
                </div>
              </div>

              <div className="space-y-1.5 pl-11">
                {hotelContacts.emails.map((email, idx) => (
                  <a
                    key={idx}
                    href={`mailto:${email}?subject=Guest%20Inquiry%20-%20Winta%20Hotel`}
                    className="block text-xs sm:text-sm text-slate-700 hover:text-[#0F3D3E] font-medium transition-colors truncate"
                  >
                    {email}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Inquiry Form */}
          <div className="lg:col-span-7 bg-white p-7 sm:p-9 rounded-2xl border border-slate-200/90 shadow-sm">
            <h3 className="font-serif text-2xl font-bold text-[#0F3D3E] mb-1">
              {t('contact.form.title')}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mb-6">
              {t('contact.form.sub')}
            </p>

            {error && (
              <div className="mb-5 p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {submitted ? (
              <div className="p-6 bg-[#FAF8F5] border border-[#0F3D3E]/20 rounded-2xl text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#0F3D3E] text-[#F3E7C4] mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-[#C59B27]" />
                </div>
                <h4 className="font-serif text-xl font-bold text-[#0F3D3E]">
                  {t('contact.form.successTitle')}
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed max-w-md mx-auto">
                  {t('contact.form.success')}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        email: '',
                        phone: '',
                        subject: '',
                        message: '',
                        preferredContact: 'phone',
                      });
                    }}
                    className="px-4 py-2 text-xs font-semibold text-[#0F3D3E] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                  >
                    {t('contact.form.another')}
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5">
                      {t('contact.form.fullName')} *
                    </label>
                    <input
                      type="text"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Abebe Bikila"
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] transition-colors text-[#1E293B]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5">
                      {t('contact.form.email')} *
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@example.com"
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] transition-colors text-[#1E293B]"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5">
                      {t('contact.form.phone')}
                    </label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+251 9..."
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] transition-colors text-[#1E293B]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5">
                      {t('contact.form.preferred')}
                    </label>
                    <select
                      value={formData.preferredContact}
                      onChange={(e) => setFormData({ ...formData, preferredContact: e.target.value })}
                      className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] transition-colors cursor-pointer text-[#1E293B]"
                    >
                      <option value="phone">{t('contact.form.prefPhone')}</option>
                      <option value="whatsapp">{t('contact.form.prefWhatsapp')}</option>
                      <option value="email">{t('contact.form.prefEmail')}</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5">
                    {t('contact.form.subject')}
                  </label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Room Reservation / Dining / Harar Tour"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] transition-colors text-[#1E293B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5">
                    {t('contact.form.message')} *
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your travel dates, room preferences, or any questions..."
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] transition-colors text-[#1E293B]"
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-[#C59B27] hover:bg-[#d6ac37] text-[#092829] text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Send className="w-4 h-4 text-[#092829]" />
                  <span>{t('contact.form.submit')}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
