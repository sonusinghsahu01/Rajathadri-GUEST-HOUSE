import React from 'react';
import { ROOMS_DATA, HOTEL_PHONE, HOTEL_WHATSAPP_NUMBER } from '../data/roomsData';
import { Room } from '../types';
import { Users, Wind, Sparkles, Flame, Bath } from 'lucide-react';
import { RoomImage } from './RoomImage';

interface RoomCardsProps {
  onOpenBookingModal: (roomTitle?: string) => void;
}

export const RoomCards: React.FC<RoomCardsProps> = ({ onOpenBookingModal }) => {
  const getWhatsAppRoomUrl = (roomTitle: string) => {
    const text = encodeURIComponent(`Hello Rajathadri Guest House, I want to check room availability and price for "${roomTitle}" near Dharmasthala Temple.`);
    return `https://wa.me/${HOTEL_WHATSAPP_NUMBER}?text=${text}`;
  };

  return (
    <section id="rooms" className="py-8 sm:py-14 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-2.5 sm:space-y-3">
          <div className="inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-stone-100 text-stone-800 border border-stone-200 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Luxury Accommodations</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Our Rooms & Family Suites
          </h2>
          <div className="w-12 sm:w-16 h-0.5 bg-[#C9A227] mx-auto rounded-full" />
          <p className="text-stone-600 text-xs sm:text-base leading-relaxed">
            Spacious, air-conditioned rooms & pilgrim suites designed for supreme comfort, just a 3-minute walk from Shri Kshetra Dharmasthala Temple entrance.
          </p>
        </div>

        {/* Room Cards Grid */}
        <div className="mt-6 sm:mt-10 lg:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4 sm:gap-6 lg:gap-10">
          {ROOMS_DATA.map((room: Room) => (
            <div
              key={room.id}
              className="w-full bg-white rounded-[24px] p-4 sm:p-5 border border-stone-200/90 shadow-xs sm:shadow-sm hover:shadow-xl hover:border-[#C9A227]/60 transition-all duration-300 flex flex-col group"
            >
              {/* Single Editable Room Image Component (width 100%, aspect 16/10, border-radius 18px, object-fit cover) */}
              <RoomImage
                src={room.image}
                alt={`${room.title} - Rajathadri Guest House Dharmasthala`}
              />

              {/* Room Content - Separate Section Below Image */}
              <div className="pt-4 sm:pt-5 pb-1 px-0 sm:px-1 flex flex-col justify-between flex-1 space-y-4 sm:space-y-6">
                <div className="space-y-3 sm:space-y-4">
                  {/* Title & Optional Popular Tag */}
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-stone-900 group-hover:text-[#C9A227] transition-colors leading-snug">
                      {room.title}
                    </h3>
                    {room.popularTag && (
                      <span className="bg-[#F8F5EF] text-[#C9A227] border border-[#C9A227]/40 text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1 shrink-0">
                        <Sparkles className="w-3 h-3 text-[#C9A227]" />
                        {room.popularTag}
                      </span>
                    )}
                  </div>

                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    {room.description}
                  </p>

                  {/* Feature Badges Grid: Guest Capacity, Attached Bathroom, AC/Non-AC, 24x7 Hot Water */}
                  <div className="pt-1 sm:pt-2 grid grid-cols-2 gap-2 sm:gap-2.5">
                    <div className="flex items-center gap-2 bg-[#F8F5EF] p-2.5 sm:p-3 rounded-[12px] border border-stone-200/80 text-xs text-stone-800 font-semibold">
                      <div className="p-1.5 rounded-lg bg-white text-[#C9A227] shrink-0 shadow-2xs">
                        <Users className="w-3.5 h-3.5" />
                      </div>
                      <span className="truncate">{room.guestCapacity}</span>
                    </div>

                    <div className="flex items-center gap-2 bg-[#F8F5EF] p-2.5 sm:p-3 rounded-[12px] border border-stone-200/80 text-xs text-stone-800 font-semibold">
                      <div className="p-1.5 rounded-lg bg-white text-[#C9A227] shrink-0 shadow-2xs">
                        <Bath className="w-3.5 h-3.5" />
                      </div>
                      <span className="truncate">Attached Bathroom</span>
                    </div>

                    <div className="flex items-center gap-2 bg-[#F8F5EF] p-2.5 sm:p-3 rounded-[12px] border border-stone-200/80 text-xs text-stone-800 font-semibold">
                      <div className="p-1.5 rounded-lg bg-white text-[#C9A227] shrink-0 shadow-2xs">
                        <Wind className="w-3.5 h-3.5" />
                      </div>
                      <span className="truncate">{room.acType === 'ac' ? 'AC Climate Control' : 'Non-AC Room'}</span>
                    </div>

                    <div className="flex items-center gap-2 bg-[#F8F5EF] p-2.5 sm:p-3 rounded-[12px] border border-stone-200/80 text-xs text-stone-800 font-semibold">
                      <div className="p-1.5 rounded-lg bg-white text-[#C9A227] shrink-0 shadow-2xs">
                        <Flame className="w-3.5 h-3.5" />
                      </div>
                      <span className="truncate">24×7 Hot Water</span>
                    </div>
                  </div>

                </div>

                {/* Primary WhatsApp & Secondary Call Action Buttons */}
                <div className="pt-3 border-t border-stone-100 space-y-2.5">
                  <a
                    href={getWhatsAppRoomUrl(room.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full max-w-[520px] mx-auto h-[52px] px-4 rounded-[16px] bg-[#C9A227] hover:bg-[#A67C00] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-[#C9A227]/20 transition-all hover:scale-[1.01] cursor-pointer"
                  >
                    <span>✨ Check Room Availability & Price</span>
                  </a>

                  <a
                    href={`tel:${HOTEL_PHONE}`}
                    className="w-full max-w-[520px] mx-auto h-[52px] px-4 rounded-[16px] bg-[#6A1B2E] hover:bg-[#4A1020] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.01] cursor-pointer"
                  >
                    <span>📞 Call Now</span>
                  </a>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
