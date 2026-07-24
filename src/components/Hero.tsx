import React from 'react';
import { HOTEL_PHONE, HOTEL_WHATSAPP_NUMBER } from '../data/roomsData';
import { MapPin, Bed, Flame, Users } from 'lucide-react';

interface HeroProps {
  onOpenBookingModal: (roomTitle?: string) => void;
  onExploreRooms: () => void;
}

export const Hero: React.FC<HeroProps> = () => {
  const getWhatsAppUrl = () => {
    const text = encodeURIComponent('Hello Rajathadri Guest House, I want to check room availability and price near Shri Kshetra Dharmasthala Temple.');
    return `https://wa.me/${HOTEL_WHATSAPP_NUMBER}?text=${text}`;
  };

  return (
    <section id="home" className="relative bg-[#FAF9F6] text-stone-900 py-8 lg:py-14 min-h-0 sm:min-h-[80vh] flex items-center overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Split Screen Layout: Left 45% Content, Right 55% Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-center">
          
          {/* Left Column (Content) */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6 lg:space-y-8 order-2 lg:order-1">
            
            {/* Top Badge */}
            <div className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-[#F8F5EF] text-stone-900 border border-[#C9A227]/40 text-[11px] sm:text-xs lg:text-sm font-semibold rounded-full shadow-xs">
              <span className="text-[#C9A227] font-bold text-xs sm:text-sm">📍</span>
              <span>Just 300 Meters from Shri Kshetra Dharmasthala Temple</span>
            </div>

            {/* Headline & Subtitle */}
            <div className="space-y-1 sm:space-y-2">
              <h1 className="text-2xl sm:text-4xl lg:text-6xl font-serif font-bold text-stone-900 tracking-tight leading-[1.15]">
                RAJATHADRI GUEST HOUSE
              </h1>
              <p className="text-base sm:text-xl lg:text-2xl font-serif text-[#C9A227] font-bold tracking-wide">
                Dharmasthala Online Room Booking
              </p>
            </div>

            {/* Description */}
            <p className="text-stone-700 text-xs sm:text-base lg:text-lg leading-relaxed font-sans max-w-xl">
              Comfortable AC (Hot Air) & Non-AC Rooms for families, pilgrims, and groups. Located just 300 meters from Shri Kshetra Dharmasthala Temple. Contact us on WhatsApp to check room availability and receive the latest room pricing.
            </p>

            {/* Redesigned Premium Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-0.5 max-w-[520px] mx-auto lg:mx-0">
              {/* Primary Gold WhatsApp Button */}
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full max-w-[520px] mx-auto h-[52px] px-4 bg-[#C9A227] hover:bg-[#A67C00] text-white font-bold rounded-[16px] flex items-center justify-center gap-2 shadow-md shadow-[#C9A227]/20 transition-all hover:scale-[1.01] text-xs sm:text-sm cursor-pointer"
              >
                <span>✨ Check Room Availability & Price</span>
              </a>

              {/* Secondary Deep Maroon Call Button */}
              <a
                href={`tel:${HOTEL_PHONE}`}
                className="w-full max-w-[520px] mx-auto h-[52px] px-4 bg-[#6A1B2E] hover:bg-[#4A1020] text-white font-bold rounded-[16px] flex items-center justify-center gap-2 shadow-md transition-all hover:scale-[1.01] text-xs sm:text-sm cursor-pointer"
              >
                <span>📞 Call Now</span>
              </a>
            </div>

            {/* 4 Feature Cards */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3.5 pt-1">
              <div className="bg-white p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border border-stone-200/80 shadow-xs flex items-center gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-[#F8F5EF] text-[#C9A227] shrink-0">
                  <MapPin className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A227]" />
                </div>
                <span className="text-[11px] sm:text-sm font-semibold text-stone-800 leading-tight">300m from Temple</span>
              </div>

              <div className="bg-white p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border border-stone-200/80 shadow-xs flex items-center gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-[#F8F5EF] text-[#C9A227] shrink-0">
                  <Bed className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A227]" />
                </div>
                <span className="text-[11px] sm:text-sm font-semibold text-stone-800 leading-tight">AC & Non-AC Rooms</span>
              </div>

              <div className="bg-white p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border border-stone-200/80 shadow-xs flex items-center gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-[#F8F5EF] text-[#C9A227] shrink-0">
                  <Flame className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A227]" />
                </div>
                <span className="text-[11px] sm:text-sm font-semibold text-stone-800 leading-tight">24×7 Hot Water</span>
              </div>

              <div className="bg-white p-2.5 sm:p-3.5 rounded-xl sm:rounded-2xl border border-stone-200/80 shadow-xs flex items-center gap-2 sm:gap-3">
                <div className="p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-[#F8F5EF] text-[#C9A227] shrink-0">
                  <Users className="w-4 h-4 sm:w-5 sm:h-5 text-[#C9A227]" />
                </div>
                <span className="text-[11px] sm:text-sm font-semibold text-stone-800 leading-tight">Family Friendly</span>
              </div>
            </div>

          </div>

          {/* Right Column (Image) */}
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative rounded-[18px] sm:rounded-[24px] overflow-hidden shadow-lg lg:shadow-2xl border border-stone-200 group">
              <img
                src="/src/assets/images/hero_guest_house_1784868100551.jpg"
                alt="Rajathadri Guest House Dharmasthala"
                referrerPolicy="no-referrer"
                className="w-full h-[200px] sm:h-[320px] lg:h-[520px] object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/30 via-transparent to-transparent pointer-events-none" />
              
              {/* Corner Badge */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-5 sm:left-5 sm:right-5 bg-white/95 backdrop-blur-md p-2.5 sm:p-4 rounded-xl sm:rounded-2xl shadow-lg border border-stone-200 flex items-center justify-between">
                <div>
                  <h3 className="font-serif font-bold text-stone-900 text-xs sm:text-base leading-tight">Rajathadri Guest House</h3>
                  <p className="text-[10px] sm:text-xs text-stone-600">Shri Kshetra Dharmasthala</p>
                </div>
                <span className="px-2.5 py-0.5 sm:px-3 sm:py-1 bg-[#F8F5EF] text-[#C9A227] border border-[#C9A227]/30 text-[10px] sm:text-xs font-bold rounded-full shrink-0">
                  Verified Stay
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

