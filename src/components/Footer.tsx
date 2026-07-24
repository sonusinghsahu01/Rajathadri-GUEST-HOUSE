import React from 'react';
import { NavTab, LegalPageKey } from '../types';
import { HOTEL_PHONE, HOTEL_WHATSAPP_NUMBER, HOTEL_ADDRESS } from '../data/roomsData';
import { 
  MapPin, 
  Phone, 
  Shield, 
  FileText, 
  RotateCcw, 
  ClipboardList, 
  Hotel, 
  AlertTriangle,
  ChevronRight
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onSelectTab: (tab: NavTab) => void;
  onOpenLegalModal: (pageKey: LegalPageKey) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectTab,
  onOpenLegalModal
}) => {
  const legalCards: { key: LegalPageKey; label: string; icon: React.ReactNode }[] = [
    { key: 'privacy', label: 'Privacy Policy', icon: <Shield className="w-4 h-4 text-[#C9A227] shrink-0" /> },
    { key: 'terms', label: 'Terms & Conditions', icon: <FileText className="w-4 h-4 text-[#C9A227] shrink-0" /> },
    { key: 'refund', label: 'Refund & Cancellation Policy', icon: <RotateCcw className="w-4 h-4 text-[#C9A227] shrink-0" /> },
    { key: 'booking', label: 'Booking Policy', icon: <ClipboardList className="w-4 h-4 text-[#C9A227] shrink-0" /> },
    { key: 'rules', label: 'Guest House Rules', icon: <Hotel className="w-4 h-4 text-[#C9A227] shrink-0" /> },
    { key: 'disclaimer', label: 'Disclaimer', icon: <AlertTriangle className="w-4 h-4 text-[#C9A227] shrink-0" /> },
  ];

  return (
    <footer className="bg-white text-stone-800 pt-10 sm:pt-16 pb-24 sm:pb-12 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-stone-200">
          
          {/* Column 1: Brand & Quick Links */}
          <div className="md:col-span-4 space-y-6">
            <BrandLogo 
              onClick={() => onSelectTab('home')}
              compactFooter={true}
            />

            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed max-w-sm">
              Luxury accommodations located just 300 meters from Shri Kshetra Dharmasthala Temple Entrance. Clean AC & Non-AC rooms for families and pilgrims.
            </p>

            {/* Quick Links */}
            <div className="space-y-2 pt-1">
              <h4 className="font-serif font-bold text-[#C9A227] text-sm uppercase tracking-wider">
                Quick Links
              </h4>
              <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm font-semibold text-stone-700">
                <button 
                  onClick={() => onSelectTab('home')} 
                  className="flex items-center gap-1.5 hover:text-[#C9A227] transition-colors py-1 text-left cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#C9A227]" />
                  <span>Home</span>
                </button>
                <button 
                  onClick={() => onSelectTab('rooms')} 
                  className="flex items-center gap-1.5 hover:text-[#C9A227] transition-colors py-1 text-left cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#C9A227]" />
                  <span>Rooms</span>
                </button>
                <button 
                  onClick={() => onSelectTab('gallery')} 
                  className="flex items-center gap-1.5 hover:text-[#C9A227] transition-colors py-1 text-left cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#C9A227]" />
                  <span>Gallery</span>
                </button>
                <button 
                  onClick={() => onSelectTab('contact')} 
                  className="flex items-center gap-1.5 hover:text-[#C9A227] transition-colors py-1 text-left cursor-pointer"
                >
                  <ChevronRight className="w-3.5 h-3.5 text-[#C9A227]" />
                  <span>Contact</span>
                </button>
              </div>
            </div>
          </div>

          {/* Column 2: Legal Information */}
          <div className="md:col-span-5 space-y-4">
            <h4 className="font-serif font-bold text-[#C9A227] text-sm sm:text-base uppercase tracking-wider">
              Legal Information
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {legalCards.map((card) => (
                <button
                  key={card.key}
                  onClick={() => onOpenLegalModal(card.key)}
                  className="bg-[#F8F5EF] hover:bg-stone-100 p-3 rounded-[14px] border border-stone-200/80 shadow-xs hover:shadow-md hover:border-[#C9A227]/50 transition-all flex items-center gap-2.5 text-left text-xs font-semibold text-stone-800 cursor-pointer group"
                >
                  <div className="p-1.5 rounded-lg bg-white group-hover:scale-105 transition-transform shadow-2xs">
                    {card.icon}
                  </div>
                  <span className="truncate group-hover:text-[#C9A227] transition-colors">{card.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Column 3: Contact */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-serif font-bold text-[#C9A227] text-sm sm:text-base uppercase tracking-wider">
              Contact
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-stone-700 font-medium">
              <a 
                href={`tel:${HOTEL_PHONE}`}
                className="bg-[#F8F5EF] p-3 rounded-[14px] border border-stone-200/80 shadow-xs hover:shadow-md flex items-center gap-2.5 text-stone-900 font-bold hover:text-[#C9A227] transition-all cursor-pointer"
              >
                <div className="p-1.5 rounded-lg bg-white shadow-2xs text-[#6A1B2E]">
                  <Phone className="w-4 h-4" />
                </div>
                <span>+91 74776 93209</span>
              </a>

              <div className="bg-[#F8F5EF] p-3 rounded-[14px] border border-stone-200/80 shadow-xs flex items-start gap-2.5">
                <div className="p-1.5 rounded-lg bg-white shadow-2xs text-[#C9A227] shrink-0 mt-0.5">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-stone-900">Rajathadri Guest House</p>
                  <p className="text-stone-600 text-xs">Dharmasthala, Karnataka</p>
                  <p className="text-[11px] text-[#C9A227] font-semibold mt-1">📍 300m Walk to Temple</p>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-6 text-center text-xs text-stone-500 font-medium">
          <p>© 2026 Rajathadri Guest House. All Rights Reserved.</p>
        </div>

      </div>
    </footer>
  );
};

