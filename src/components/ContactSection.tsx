import React from 'react';
import { HOTEL_PHONE, HOTEL_WHATSAPP_NUMBER } from '../data/roomsData';
import { MapPin, Phone, MessageSquare } from 'lucide-react';

export const ContactSection: React.FC = () => {
  const whatsappUrl = `https://wa.me/${HOTEL_WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Rajathadri Guest House, I want to check room availability and price near Dharmasthala Temple.')}`;

  return (
    <section id="contact" className="py-8 sm:py-14 md:py-20 bg-stone-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 sm:space-y-8">
        
        {/* Section Title */}
        <div className="space-y-2 sm:space-y-3">
          <span className="text-stone-800 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] bg-white px-3.5 py-1 rounded-full border border-stone-200">
            Contact & Location
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Rajathadri Guest House
          </h2>
          <div className="w-12 sm:w-16 h-0.5 bg-[#C9A227] mx-auto rounded-full" />
          <p className="text-stone-600 text-xs sm:text-base font-medium">
            Dharmasthala, Karnataka (300m walk to Shri Kshetra Temple)
          </p>
        </div>

        {/* Info Card */}
        <div className="bg-white p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-3xl border border-stone-200 shadow-xs sm:shadow-sm space-y-5 sm:space-y-8 max-w-2xl mx-auto">
          
          <div className="space-y-1.5 sm:space-y-2">
            <div className="flex items-center justify-center gap-1.5 text-stone-500 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
              <MapPin className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>Address</span>
            </div>
            <p className="text-stone-800 font-semibold text-xs sm:text-lg">
              Near Main Temple Road, Dharmasthala, Karnataka - 574216
            </p>
          </div>

          <div className="space-y-1.5 sm:space-y-2 border-t border-stone-100 pt-4 sm:pt-6">
            <div className="flex items-center justify-center gap-1.5 text-stone-500 text-[11px] sm:text-xs font-bold uppercase tracking-wider">
              <Phone className="w-3.5 h-3.5 text-[#C9A227]" />
              <span>Phone & WhatsApp</span>
            </div>
            <a
              href={`tel:${HOTEL_PHONE}`}
              className="text-stone-900 font-serif font-bold text-xl sm:text-3xl hover:text-[#C9A227] transition-colors block"
            >
              +91 74776 93209
            </a>
          </div>

          {/* Large Action Buttons */}
          <div className="pt-2 sm:pt-4 flex flex-col sm:flex-row gap-3 justify-center max-w-[520px] mx-auto">
            <a
              href={whatsappUrl}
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
    </section>
  );
};

