import React from 'react';
import { HOTEL_PHONE, HOTEL_WHATSAPP_NUMBER } from '../data/roomsData';
import { Phone, MessageSquare } from 'lucide-react';

interface StickyActionButtonsProps {
  onOpenBookingModal: () => void;
}

export const StickyActionButtons: React.FC<StickyActionButtonsProps> = ({ onOpenBookingModal }) => {
  return (
    <>
      {/* Sticky Bottom Mobile Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 sm:hidden bg-white/95 backdrop-blur-md border-t border-stone-200 p-2.5 shadow-2xl flex items-center justify-between gap-2.5">
        <a
          href={`https://wa.me/${HOTEL_WHATSAPP_NUMBER}?text=Hello%20Rajathadri%20Guest%20House,%20I%20want%20to%20check%20room%20availability%20and%20price.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[1.4] h-[52px] px-3 rounded-[16px] bg-[#C9A227] active:bg-[#A67C00] text-white font-bold text-xs flex items-center justify-center gap-1 shadow-md shadow-[#C9A227]/20 text-center leading-tight cursor-pointer"
        >
          <span>✨ Check Availability & Price</span>
        </a>

        <a
          href={`tel:${HOTEL_PHONE}`}
          className="flex-1 h-[52px] px-3 rounded-[16px] bg-[#6A1B2E] active:bg-[#4A1020] text-white font-bold text-xs flex items-center justify-center gap-1 text-center leading-tight shrink-0 shadow-md cursor-pointer"
        >
          <span>📞 Call Now</span>
        </a>
      </div>
    </>
  );
};
