import React, { useState, useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { hotelContacts, roomsData } from '../data/hotelData';
import { X, Calendar, Users, Bed, CheckCircle2, Phone, MessageSquare, AlertCircle, ArrowRight } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  initialRoomType?: string;
  initialCriteria?: {
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
  };
  onClose: () => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  initialRoomType = 'single-room',
  initialCriteria,
  onClose,
}) => {
  const { language, t } = useLanguage();

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(dayAfter.getDate() + 3);
  const formatDateStr = (d: Date) => d.toISOString().split('T')[0];

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [roomType, setRoomType] = useState(initialRoomType === 'all' ? 'single-room' : initialRoomType);
  const [checkIn, setCheckIn] = useState(initialCriteria?.checkIn || formatDateStr(tomorrow));
  const [checkOut, setCheckOut] = useState(initialCriteria?.checkOut || formatDateStr(dayAfter));
  const [adults, setAdults] = useState(initialCriteria?.adults || 2);
  const [children, setChildren] = useState(initialCriteria?.children || 0);

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [specialRequests, setSpecialRequests] = useState('');

  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [referenceId, setReferenceId] = useState<string>('');

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setErrorMessage(null);
      setRoomType(initialRoomType === 'all' ? 'single-room' : initialRoomType);
      if (initialCriteria) {
        setCheckIn(initialCriteria.checkIn);
        setCheckOut(initialCriteria.checkOut);
        setAdults(initialCriteria.adults);
        setChildren(initialCriteria.children);
      }
    }
  }, [isOpen, initialRoomType, initialCriteria]);

  if (!isOpen) return null;

  const handleStep1Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const inDate = new Date(checkIn);
    const outDate = new Date(checkOut);
    const now = new Date();
    now.setHours(0, 0, 0, 0);

    if (inDate < now) {
      setErrorMessage(t('contact.form.errDatesPast'));
      return;
    }
    if (outDate <= inDate) {
      setErrorMessage(t('contact.form.errDatesOrder'));
      return;
    }

    setStep(2);
  };

  const handleStep2Submit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || !email.trim() || !phone.trim()) {
      setErrorMessage(t('contact.form.errRequired'));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage(t('contact.form.errEmail'));
      return;
    }

    const randNum = Math.floor(1000 + Math.random() * 9000);
    setReferenceId(`WIN-${randNum}`);
    setStep(3);
  };

  const selectedRoomObj = roomsData.find((r) => r.slug === roomType) || roomsData[0];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="relative bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
        <div className="bg-[#0F3D3E] text-white p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full text-stone-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            aria-label={t('modal.inquiry.close')}
          >
            <X className="w-5 h-5" />
          </button>

          <span className="text-xs uppercase tracking-widest text-[#F3E7C4] font-semibold block mb-1">
            {t('modal.inquiry.subtitle')}
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
            {t('modal.inquiry.title')}
          </h2>

          {step < 3 && (
            <div className="flex items-center gap-2 mt-4 text-xs font-semibold">
              <span className={`px-2.5 py-1 rounded ${step === 1 ? 'bg-[#C59B27] text-[#092829]' : 'bg-white/20 text-white'}`}>
                1. {t('modal.inquiry.step1')}
              </span>
              <span className="text-stone-400">→</span>
              <span className={`px-2.5 py-1 rounded ${step === 2 ? 'bg-[#C59B27] text-[#092829]' : 'bg-white/20 text-white'}`}>
                2. {t('modal.inquiry.step2')}
              </span>
            </div>
          )}
        </div>

        <div className="p-6 sm:p-8">
          {errorMessage && (
            <div className="mb-5 p-3.5 bg-red-50 border border-red-200 text-red-700 text-xs rounded-xl flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {step === 1 && (
            <form onSubmit={handleStep1Submit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                  <Bed className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>{t('booking.roomType')}</span>
                </label>
                <select
                  value={roomType}
                  onChange={(e) => setRoomType(e.target.value)}
                  className="w-full text-xs sm:text-sm font-medium px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] transition-colors cursor-pointer text-[#1E293B]"
                >
                  {roomsData.map((r) => (
                    <option key={r.id} value={r.slug}>
                      {r.name[language]} ({r.capacity[language]})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C59B27]" />
                    <span>{t('booking.checkIn')}</span>
                  </label>
                  <input
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    min={formatDateStr(new Date())}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] text-[#1E293B]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C59B27]" />
                    <span>{t('booking.checkOut')}</span>
                  </label>
                  <input
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    min={checkIn || formatDateStr(new Date())}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] text-[#1E293B]"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#C59B27]" />
                    <span>{t('booking.adults')}</span>
                  </label>
                  <select
                    value={adults}
                    onChange={(e) => setAdults(Number(e.target.value))}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] text-[#1E293B]"
                  >
                    <option value={1}>1 {t('booking.adults')}</option>
                    <option value={2}>2 {t('booking.adults')}</option>
                    <option value={3}>3 {t('booking.adults')}</option>
                    <option value={4}>4 {t('booking.adults')}</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#C59B27]" />
                    <span>{t('booking.children')}</span>
                  </label>
                  <select
                    value={children}
                    onChange={(e) => setChildren(Number(e.target.value))}
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] text-[#1E293B]"
                  >
                    <option value={0}>0 {t('booking.children')}</option>
                    <option value={1}>1 {t('booking.children')}</option>
                    <option value={2}>2 {t('booking.children')}</option>
                    <option value={3}>3 {t('booking.children')}</option>
                  </select>
                </div>
              </div>

              <div className="p-3 bg-[#FAF8F5] rounded-lg text-xs text-slate-600 border border-slate-200/70">
                <span className="font-semibold text-[#1E293B]">{t('modal.inquiry.roomLabel')}: </span>
                {selectedRoomObj.name[language]} ({selectedRoomObj.bedType[language]})
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-[#1E293B] cursor-pointer"
                >
                  {t('modal.inquiry.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#C59B27] hover:bg-[#d6ac37] text-[#092829] text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>{t('modal.inquiry.continue')}</span>
                  <ArrowRight className="w-4 h-4 text-[#092829]" />
                </button>
              </div>
            </form>
          )}

          {step === 2 && (
            <form onSubmit={handleStep2Submit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5">
                  {t('contact.form.fullName')} *
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Samuel Tadesse"
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] text-[#1E293B]"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5">
                    {t('contact.form.email')} *
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] text-[#1E293B]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5">
                    {t('contact.form.phone')} *
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+251 9..."
                    className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] text-[#1E293B]"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5">
                  {t('modal.inquiry.specialReq')}
                </label>
                <textarea
                  rows={3}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Arrival time, airport pickup request, upper floor..."
                  className="w-full text-xs sm:text-sm px-3.5 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] text-[#1E293B]"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-[#FAF8F5] border border-[#0F3D3E]/15 text-xs text-slate-600 leading-relaxed">
                {t('modal.inquiry.note')}
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-[#1E293B] cursor-pointer"
                >
                  ← {t('modal.inquiry.back')}
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[#C59B27] hover:bg-[#d6ac37] text-[#092829] text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center gap-2 cursor-pointer shadow-xs"
                >
                  <span>{t('modal.inquiry.submit')}</span>
                </button>
              </div>
            </form>
          )}

          {step === 3 && (
            <div className="text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#0F3D3E] text-[#F3E7C4] mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-7 h-7 text-[#C59B27]" />
              </div>

              <h3 className="font-serif text-2xl font-bold text-[#0F3D3E]">
                {t('modal.inquiry.successTitle')}
              </h3>

              <div className="p-4 rounded-xl bg-[#FAF8F5] border border-slate-200 inline-block text-left text-xs space-y-1.5 w-full max-w-md mx-auto">
                <div className="flex justify-between border-b border-slate-200 pb-1">
                  <span className="text-slate-500">{t('modal.inquiry.refCode')}:</span>
                  <span className="font-mono font-bold text-[#0F3D3E]">{referenceId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{t('modal.inquiry.roomLabel')}:</span>
                  <span className="font-semibold text-[#1E293B]">{selectedRoomObj.name[language]}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{t('modal.inquiry.datesLabel')}:</span>
                  <span className="font-medium text-[#1E293B]">{checkIn} – {checkOut}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">{t('modal.inquiry.guestLabel')}:</span>
                  <span className="font-medium text-[#1E293B]">{fullName} ({phone})</span>
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
                {t('modal.inquiry.nextStep')}
              </p>

              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`tel:${hotelContacts.phones[0].raw}`}
                  className="w-full sm:w-auto px-5 py-2.5 bg-[#0F3D3E] hover:bg-[#092829] text-white text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C59B27]" />
                  <span>{t('modal.inquiry.directCall')}</span>
                </a>

                <a
                  href={hotelContacts.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-5 py-2.5 bg-[#C59B27] hover:bg-[#d6ac37] text-[#092829] text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{t('modal.inquiry.whatsapp')}</span>
                </a>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-4 py-2.5 border border-slate-300 text-slate-700 text-xs font-semibold rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  {t('modal.inquiry.close')}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
