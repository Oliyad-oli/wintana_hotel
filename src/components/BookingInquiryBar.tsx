import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { Calendar, Users, Bed, Search, AlertCircle } from 'lucide-react';

interface BookingInquiryBarProps {
  onSearch: (criteria: {
    checkIn: string;
    checkOut: string;
    adults: number;
    children: number;
    roomType: string;
  }) => void;
}

export const BookingInquiryBar: React.FC<BookingInquiryBarProps> = ({ onSearch }) => {
  const { t } = useLanguage();

  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  const dayAfter = new Date(today);
  dayAfter.setDate(dayAfter.getDate() + 3);

  const formatDateStr = (d: Date) => d.toISOString().split('T')[0];

  const [checkIn, setCheckIn] = useState(formatDateStr(tomorrow));
  const [checkOut, setCheckOut] = useState(formatDateStr(dayAfter));
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [roomType, setRoomType] = useState('all');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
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

    onSearch({
      checkIn,
      checkOut,
      adults,
      children,
      roomType,
    });
  };

  return (
    <div className="relative -mt-10 z-20 max-w-6xl mx-auto px-4 sm:px-8">
      <div className="bg-white rounded-xl shadow-xl border border-[#0F3D3E]/12 p-4 sm:p-6 lg:p-7">
        <div className="mb-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base sm:text-lg font-serif font-semibold text-[#0F3D3E]">
              {t('booking.title')}
            </h2>
            <p className="text-xs text-slate-600">
              {t('booking.disclaimer')}
            </p>
          </div>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-4 items-end">
          <div>
            <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-[#C59B27]" />
              <span>{t('booking.checkIn')}</span>
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => {
                setCheckIn(e.target.value);
                setErrorMessage(null);
              }}
              min={formatDateStr(new Date())}
              className="w-full text-xs sm:text-sm font-medium px-3 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] transition-colors text-[#1E293B]"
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
              onChange={(e) => {
                setCheckOut(e.target.value);
                setErrorMessage(null);
              }}
              min={checkIn || formatDateStr(new Date())}
              className="w-full text-xs sm:text-sm font-medium px-3 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] transition-colors text-[#1E293B]"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Bed className="w-3.5 h-3.5 text-[#C59B27]" />
              <span>{t('booking.roomType')}</span>
            </label>
            <select
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              className="w-full text-xs sm:text-sm font-medium px-3 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] transition-colors cursor-pointer text-[#1E293B]"
            >
              <option value="all">{t('booking.room.all')}</option>
              <option value="single-room">{t('booking.room.single')}</option>
              <option value="double-room">{t('booking.room.double')}</option>
              <option value="family-room">{t('booking.room.family')}</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1E293B] uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-[#C59B27]" />
              <span>{t('booking.guests')}</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              <select
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
                className="w-full text-xs sm:text-sm font-medium px-2 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] cursor-pointer text-[#1E293B]"
                aria-label={t('booking.adults')}
              >
                <option value={1}>1 {t('booking.adults')}</option>
                <option value={2}>2 {t('booking.adults')}</option>
                <option value={3}>3 {t('booking.adults')}</option>
                <option value={4}>4 {t('booking.adults')}</option>
              </select>

              <select
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
                className="w-full text-xs sm:text-sm font-medium px-2 py-2.5 bg-[#FAF8F5] border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#0F3D3E]/20 focus:border-[#0F3D3E] cursor-pointer text-[#1E293B]"
                aria-label={t('booking.children')}
              >
                <option value={0}>0 {t('booking.children')}</option>
                <option value={1}>1 {t('booking.children')}</option>
                <option value={2}>2 {t('booking.children')}</option>
                <option value={3}>3 {t('booking.children')}</option>
              </select>
            </div>
          </div>

          <div className="sm:col-span-2 lg:col-span-1">
            <button
              type="submit"
              className="w-full py-3 px-4 bg-[#C59B27] hover:bg-[#d6ac37] text-[#092829] text-xs sm:text-sm font-semibold rounded-lg transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <Search className="w-4 h-4 text-[#092829]" />
              <span className="whitespace-nowrap">{t('booking.submit')}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
