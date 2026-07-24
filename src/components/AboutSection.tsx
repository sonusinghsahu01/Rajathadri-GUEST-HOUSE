import React from 'react';
import { HOTEL_PHONE, HOTEL_WHATSAPP_NUMBER } from '../data/roomsData';
import { HeartHandshake, ShieldCheck, Sparkles, MapPin, Award, CheckCircle, MessageSquare } from 'lucide-react';

export const AboutSection: React.FC<{ onOpenBookingModal: () => void }> = ({ onOpenBookingModal }) => {
  const whatsappUrl = `https://wa.me/${HOTEL_WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Rajathadri Guest House, I want to check room availability and price.')}`;

  return (
    <section id="about" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Image Overlay */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-stone-200 bg-stone-100">
              <img
                src="/src/assets/images/hero_guest_house_1784868100551.jpg"
                alt="Rajathadri Guest House Exterior, Dharmasthala"
                referrerPolicy="no-referrer"
                className="w-full h-[420px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent" />
              
              {/* Badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-stone-200 text-stone-900 flex items-center justify-between">
                <div>
                  <h4 className="font-serif font-bold text-base">Rajathadri Guest House</h4>
                  <p className="text-xs text-stone-600">Dharmasthala Room Booking Desk</p>
                </div>
                <div className="text-right">
                  <span className="font-bold text-[#D4AF37] text-sm block font-serif">300m to Temple</span>
                  <span className="text-[10px] text-emerald-800 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                    100% Verified Stay
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column Story */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-stone-100 text-stone-800 border border-stone-200 text-xs font-bold uppercase tracking-[0.2em]">
              <HeartHandshake className="w-4 h-4 text-[#D4AF37]" />
              <span>About Our Guest House</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-stone-900 leading-tight">
              Welcome to Rajathadri Guest House, Dharmasthala
            </h2>
            <div className="w-16 h-0.5 bg-[#D4AF37] rounded-full" />

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Rajathadri Guest House is a premier accommodation facility situated in the sacred temple town of Shri Kshetra Dharmasthala, Karnataka. Established with a deep commitment to hospitality and pilgrim comfort, we provide clean, affordable, and peaceful lodging located just 300 meters from the main temple complex.
            </p>

            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
              Whether you are traveling as a couple, family, or large pilgrim group, our well-maintained 2 Bed, 3 Bed, 4 Bed AC (Hot Air) and Non-AC rooms along with spacious Group Halls offer the perfect sanctuary for rest, refreshment, and spiritual contemplation.
            </p>

            {/* Core Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80 space-y-1">
                <div className="flex items-center space-x-2 text-stone-900 font-bold text-sm font-serif">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span>Uncompromising Hygiene</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Daily floor sanitization, fresh cotton linen, and pristine attached bathrooms.
                </p>
              </div>

              <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/80 space-y-1">
                <div className="flex items-center space-x-2 text-stone-900 font-bold text-sm font-serif">
                  <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                  <span>24×7 Pilgrim Care</span>
                </div>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Continuous hot water supply, power backup, and fast WhatsApp booking support.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3 items-center">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all hover:scale-105 flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                <span>Check Room Availability & Price</span>
              </a>

              <a
                href={`tel:${HOTEL_PHONE}`}
                className="px-6 py-3.5 rounded-full bg-stone-900 hover:bg-stone-800 text-[#D4AF37] border border-[#D4AF37]/30 font-bold text-xs sm:text-sm transition-all"
              >
                Call Now
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
