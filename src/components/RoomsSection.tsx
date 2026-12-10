import React, { useState } from 'react';
import { useLanguage } from '../i18n/LanguageContext';
import { roomsData } from '../data/hotelData';
import { Room } from '../types';
import { BedDouble, Users, Maximize2, Check, ArrowRight, Eye } from 'lucide-react';
import { RoomDetailModal } from './RoomDetailModal';

interface RoomsSectionProps {
  onInquireRoom: (roomSlug: string) => void;
}

export const RoomsSection: React.FC<RoomsSectionProps> = ({ onInquireRoom }) => {
  const { language, t } = useLanguage();
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const filteredRooms = filterCategory === 'all'
    ? roomsData
    : roomsData.filter((r) => r.slug.includes(filterCategory));

  return (
    <section id="rooms" className="py-20 lg:py-28 bg-[#FAF8F5] text-[#1E293B] border-t border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#C59B27]">
              <span>Winta Hotel</span>
              <span aria-hidden="true">·</span>
              <span>{t('rooms.kicker')}</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#0F3D3E] leading-tight text-balance">
              {t('rooms.title')}
            </h2>
            <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed">
              {t('rooms.description')}
            </p>
          </div>

          <div className="inline-flex items-center gap-1 p-1 bg-white rounded-lg border border-slate-200 shadow-xs self-start md:self-end">
            <button
              onClick={() => setFilterCategory('all')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filterCategory === 'all'
                  ? 'bg-[#0F3D3E] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1E293B]'
              }`}
            >
              {t('rooms.filter.all')}
            </button>
            <button
              onClick={() => setFilterCategory('single')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filterCategory === 'single'
                  ? 'bg-[#0F3D3E] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1E293B]'
              }`}
            >
              {t('rooms.filter.single')}
            </button>
            <button
              onClick={() => setFilterCategory('double')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filterCategory === 'double'
                  ? 'bg-[#0F3D3E] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1E293B]'
              }`}
            >
              {t('rooms.filter.double')}
            </button>
            <button
              onClick={() => setFilterCategory('family')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                filterCategory === 'family'
                  ? 'bg-[#0F3D3E] text-white shadow-xs'
                  : 'text-slate-600 hover:text-[#1E293B]'
              }`}
            >
              {t('rooms.filter.family')}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="group bg-white rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={room.image}
                  alt={room.name[language]}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700 ease-out"
                />
                {room.hasBalcony && (
                  <div className="absolute top-3 left-3 bg-[#0F3D3E]/90 backdrop-blur-xs text-[#F3E7C4] text-[11px] font-semibold px-2.5 py-1 rounded">
                    {t('rooms.badge.balcony')}
                  </div>
                )}
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-2.5">
                    <span className="flex items-center gap-1 text-[#0F3D3E] font-semibold">
                      <BedDouble className="w-3.5 h-3.5 text-[#C59B27]" />
                      {room.bedType[language]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5 text-slate-400" />
                      {room.capacity[language]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="flex items-center gap-1">
                      <Maximize2 className="w-3.5 h-3.5 text-slate-400" />
                      {room.size}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-[#0F3D3E] mb-2 group-hover:text-[#092829] transition-colors">
                    {room.name[language]}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
                    {room.description[language]}
                  </p>

                  <div className="grid grid-cols-2 gap-2 mb-6 pt-3 border-t border-slate-100 text-xs text-slate-700">
                    {room.amenities.slice(0, 4).map((amenity) => (
                      <div key={amenity.key} className="flex items-center gap-1.5 truncate">
                        <Check className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
                        <span className="truncate">{amenity.label[language]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs text-slate-500">{t('rooms.rateLabel')}</span>
                    <span className="text-xs font-semibold text-[#0F3D3E] italic">
                      {room.priceNote[language]}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setSelectedRoom(room)}
                      className="py-2.5 px-3 rounded-lg border border-slate-300 hover:border-slate-400 text-slate-700 hover:text-[#1E293B] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5 text-slate-500" />
                      <span>{t('rooms.viewDetails')}</span>
                    </button>

                    <button
                      onClick={() => onInquireRoom(room.slug)}
                      className="py-2.5 px-3 rounded-lg bg-[#C59B27] hover:bg-[#d6ac37] text-[#092829] text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <span>{t('rooms.requestBooking')}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#092829]" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <RoomDetailModal
        room={selectedRoom}
        onClose={() => setSelectedRoom(null)}
        onInquire={(slug) => {
          setSelectedRoom(null);
          onInquireRoom(slug);
        }}
      />
    </section>
  );
};
