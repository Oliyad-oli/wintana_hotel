import React, { useState, useEffect } from 'react';
import { Room } from '../types';
import { useLanguage } from '../i18n/LanguageContext';
import { X, Check, BedDouble, Users, Maximize2, CalendarCheck, Phone } from 'lucide-react';
import { hotelContacts } from '../data/hotelData';

interface RoomDetailModalProps {
  room: Room | null;
  onClose: () => void;
  onInquire: (roomSlug: string) => void;
}

export const RoomDetailModal: React.FC<RoomDetailModalProps> = ({
  room,
  onClose,
  onInquire,
}) => {
  const { language, t } = useLanguage();
  const [activeImg, setActiveImg] = useState<string>('');

  useEffect(() => {
    if (room) {
      setActiveImg(room.image);
    }
  }, [room]);

  if (!room) return null;

  const displayImage = activeImg || room.image;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6">
      <div className="relative bg-white rounded-2xl max-w-3xl w-full shadow-2xl border border-slate-200 overflow-hidden my-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/50 hover:bg-black/75 text-white transition-colors cursor-pointer"
          aria-label={t('rooms.close')}
        >
          <X className="w-5 h-5" />
        </button>

        {/* Main Image */}
        <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-900">
          <img
            src={displayImage}
            alt={room.name[language]}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover transition-all duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6 text-white">
            <span className="text-xs uppercase tracking-widest text-[#F3E7C4] font-semibold">
              {room.category[language]}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold mt-1 text-white">
              {room.name[language]}
            </h2>
            <div className="flex flex-wrap items-center gap-3 text-xs text-stone-200 mt-2 font-medium">
              <span className="flex items-center gap-1.5">
                <BedDouble className="w-3.5 h-3.5 text-[#C59B27]" />
                {room.bedType[language]}
              </span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#C59B27]" />
                {room.capacity[language]}
              </span>
              <span aria-hidden="true">·</span>
              <span className="flex items-center gap-1.5">
                <Maximize2 className="w-3.5 h-3.5 text-[#C59B27]" />
                {room.size}
              </span>
            </div>
          </div>
        </div>

        {/* Gallery Thumbnails */}
        {room.gallery && room.gallery.length > 1 && (
          <div className="px-6 pt-4 flex items-center gap-2.5 bg-white">
            {room.gallery.map((imgUrl, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImg(imgUrl)}
                className={`w-16 h-12 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                  displayImage === imgUrl
                    ? 'border-[#C59B27] shadow-sm'
                    : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={imgUrl}
                  alt={`${room.name[language]} view ${idx + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-6 max-h-[55vh] overflow-y-auto">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
              {t('rooms.overviewTitle')}
            </h3>
            <p className="text-sm sm:text-base text-[#1E293B] leading-relaxed font-normal">
              {room.longDescription[language]}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
              {t('rooms.amenitiesTitle')}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {room.amenities.map((item) => (
                <div
                  key={item.key}
                  className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#FAF8F5] border border-slate-200/70 text-xs sm:text-sm text-[#1E293B]"
                >
                  <Check className="w-4 h-4 text-[#0F3D3E] shrink-0" />
                  <span>{item.label[language]}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl bg-[#FAF8F5] border border-[#0F3D3E]/12 space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#0F3D3E]">{t('rooms.noteTitle')}:</span>
              <span className="text-[#C59B27] font-bold">{room.priceNote[language]}</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              {t('rooms.noteBody')}
            </p>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 sm:p-6 bg-[#FAF8F5] border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <a
            href={`tel:${hotelContacts.phones[0].raw}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 text-xs font-semibold text-slate-700 hover:text-[#0F3D3E] py-2 px-3 transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#C59B27]" />
            <span>{t('rooms.callDesk')} ({hotelContacts.phones[0].display})</span>
          </a>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="w-1/2 sm:w-auto px-4 py-2.5 text-xs font-semibold text-slate-600 hover:text-[#1E293B] transition-colors cursor-pointer"
            >
              {t('rooms.close')}
            </button>
            <button
              onClick={() => {
                onClose();
                onInquire(room.slug);
              }}
              className="w-1/2 sm:w-auto px-5 py-2.5 bg-[#C59B27] hover:bg-[#d6ac37] text-[#092829] text-xs sm:text-sm font-semibold rounded-lg transition-colors flex items-center justify-center gap-2 shadow-xs cursor-pointer"
            >
              <CalendarCheck className="w-4 h-4 text-[#092829]" />
              <span>{t('rooms.requestBooking')}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
