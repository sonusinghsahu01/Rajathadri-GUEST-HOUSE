import React from 'react';
import { HOTEL_PHONE, HOTEL_WHATSAPP_NUMBER } from '../data/roomsData';
import { 
  MapPin, 
  Heart, 
  Banknote, 
  ShieldCheck, 
  MessageSquare, 
  Smile, 
  Sparkles, 
  CheckCircle,
  Users,
  Award
} from 'lucide-react';

export const WhyChooseUs: React.FC<{ onOpenBookingModal: () => void }> = ({ onOpenBookingModal }) => {
  const reasons = [
    {
      icon: MapPin,
      title: 'Near Shri Kshetra Dharmasthala Temple',
      text: 'Located just 300 meters away — walk easily to morning & night darshan, Annapoorna meals, and temple functions.'
    },
    {
      icon: Heart,
      title: 'Comfortable Family Stay',
      text: 'Specially managed for family comfort, elderly pilgrims, and children with peaceful surroundings.'
    },
    {
      icon: Banknote,
      title: 'Affordable Transparent Pricing',
      text: 'Direct hotel booking tariffs starting at ₹799/night without hidden service charges or middleman commissions.'
    },
    {
      icon: ShieldCheck,
      title: 'Trusted Guest House',
      text: 'Thousands of happy pilgrims trust Rajathadri Guest House every year for top hygiene and reliability.'
    },
    {
      icon: MessageSquare,
      title: 'Fast WhatsApp Booking',
      text: 'Reserve your AC/Non-AC room in 60 seconds with instant WhatsApp pass confirmation sent to your phone.'
    },
    {
      icon: Smile,
      title: '4.8/5 Rated Guest Experience',
      text: 'Warm South Indian hospitality, prompt 24x7 room service, and dedicated pilgrim assistance.'
    },
    {
      icon: Sparkles,
      title: '100% Clean & Hygienic Rooms',
      text: 'Pristine bed linen, daily floor sanitization, and spotless attached bathrooms with hot water.'
    },
    {
      icon: Users,
      title: 'Ideal for Families & Groups',
      text: 'Flexible room sizes (2 Bed, 3 Bed, 4 Bed) and 5+ to 12+ Bed Group Halls with ample parking space.'
    }
  ];

  return (
    <section className="py-8 sm:py-16 md:py-24 bg-[#FAF9F6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column Text & Highlights */}
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FF9933]/15 text-[#FF9933] text-xs font-bold uppercase tracking-[0.2em] border border-[#FF9933]/30">
              <Award className="w-4 h-4 text-[#D4AF37]" />
              <span>Why Pilgrims Prefer Us</span>
            </div>

            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#2D1B08] leading-tight">
              Why Choose Rajathadri Guest House?
            </h2>

            <p className="text-stone-600 text-xs sm:text-base leading-relaxed">
              Visiting Shri Kshetra Dharmasthala is a spiritual journey. At Rajathadri Guest House, we ensure your stay is peaceful, comfortable, and hassle-free so you can focus entirely on your worship.
            </p>

            <div className="p-4 bg-white rounded-2xl border border-[#D4AF37]/30 shadow-xs space-y-2">
              <div className="flex items-center space-x-2 text-[#2D1B08] font-bold text-sm">
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
                <span>300 Meters Walkable to Temple Gate</span>
              </div>
              <p className="text-xs text-stone-600 pl-7">
                No need for expensive auto rickshaws or long commutes. Walk effortlessly to temple darshan anytime.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-3 max-w-[520px] mx-auto lg:mx-0">
              <a
                href={`https://wa.me/${HOTEL_WHATSAPP_NUMBER}?text=Hello%20Rajathadri%20Guest%20House,%20I%20want%20to%20enquire%20about%20booking%20a%20room.`}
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

          {/* Right Column Grid of 8 Advantages */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-3xl bg-white border border-[#D4AF37]/20 shadow-xs hover:shadow-md hover:border-[#D4AF37]/40 transition-all space-y-2"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#2D1B08] text-[#D4AF37] flex items-center justify-center font-bold">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif font-bold text-base text-[#2D1B08]">
                    {item.title}
                  </h3>
                  <p className="text-xs text-stone-600 leading-relaxed">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
