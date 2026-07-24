import React, { useState } from 'react';
import { NavTab } from '../types';
import { HOTEL_PHONE, HOTEL_WHATSAPP_NUMBER } from '../data/roomsData';
import { Phone, Menu, X, MapPin } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface HeaderProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, onSelectTab }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavTab; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'rooms', label: 'Rooms' },
    { id: 'gallery', label: 'Gallery' },
    { id: 'contact', label: 'Contact' },
  ];

  const handleNavClick = (tab: NavTab) => {
    onSelectTab(tab);
    setMobileMenuOpen(false);
    const element = document.getElementById(tab);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getWhatsAppHeaderUrl = () => {
    const text = encodeURIComponent('Hello Rajathadri Guest House, I want to check room availability and price near Dharmasthala Temple.');
    return `https://wa.me/${HOTEL_WHATSAPP_NUMBER}?text=${text}`;
  };

  return (
    <header className="sticky top-0 z-40 bg-white/98 backdrop-blur-md shadow-xs border-b border-stone-200/70 transition-all">
      {/* Prime Location Strip */}
      <div className="bg-stone-900 text-stone-200 h-7 sm:h-8 px-4 sm:px-5 lg:px-6 text-[11px] font-medium flex items-center">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center space-x-2 truncate">
            <span className="bg-[#C9A227]/20 text-[#C9A227] text-[9px] uppercase font-bold px-2 py-0.5 rounded-full tracking-wider border border-[#C9A227]/30 shrink-0">
              Prime Location
            </span>
            <span className="flex items-center gap-1 text-stone-300 text-[11px] truncate">
              <MapPin className="w-3 h-3 text-[#C9A227] inline shrink-0" />
              <span className="truncate">300 Meters (3 min walk) to Shri Kshetra Dharmasthala Temple Entrance</span>
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-3 text-stone-300 text-[11px] font-semibold shrink-0">
            <a
              href={`tel:${HOTEL_PHONE}`}
              className="hover:text-[#C9A227] transition-colors flex items-center gap-1 text-stone-200"
            >
              <Phone className="w-3 h-3 text-[#C9A227]" /> {HOTEL_PHONE}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-2.5 min-[360px]:px-4 lg:px-6">
        <div className="flex items-center justify-between h-[60px] min-[360px]:h-[64px] lg:h-[80px] gap-1 sm:gap-2">
          
          {/* Logo Branding */}
          <BrandLogo
            onClick={() => handleNavClick('home')}
            className="my-auto py-1"
          />

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = currentTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-stone-900 text-[#C9A227] font-bold shadow-2xs'
                      : 'text-stone-700 hover:text-stone-900 hover:bg-stone-100'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Header Action Buttons (Desktop) */}
          <div className="hidden lg:flex items-center space-x-2">
            <a
              href={getWhatsAppHeaderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="h-[40px] px-[14px] rounded-[14px] text-[13px] font-bold bg-[#C9A227] hover:bg-[#A67C00] text-white flex items-center gap-1.5 shadow-2xs transition-all hover:scale-102"
            >
              <span>✨ Check Availability</span>
            </a>

            <a
              href={`tel:${HOTEL_PHONE}`}
              className="h-[40px] px-[14px] bg-[#6A1B2E] hover:bg-[#4A1020] text-white rounded-[14px] text-[13px] font-bold shadow-2xs flex items-center gap-1.5 transition-all hover:scale-102"
            >
              <span>📞 Call</span>
            </a>
          </div>

          {/* Mobile Right Action Buttons + Hamburger Menu */}
          <div className="flex lg:hidden items-center space-x-1 min-[360px]:space-x-1.5 shrink-0">
            <a
              href={getWhatsAppHeaderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="h-[40px] px-2 min-[360px]:px-3 rounded-[14px] text-[11px] min-[360px]:text-[12px] font-bold bg-[#C9A227] hover:bg-[#A67C00] text-white flex items-center justify-center gap-0.5 min-[360px]:gap-1 shadow-2xs shrink-0 whitespace-nowrap"
            >
              <span>✨ Availability</span>
            </a>

            <a
              href={`tel:${HOTEL_PHONE}`}
              className="h-[40px] px-2 min-[360px]:px-3 rounded-[14px] text-[11px] min-[360px]:text-[12px] font-bold bg-[#6A1B2E] hover:bg-[#4A1020] text-white flex items-center justify-center gap-0.5 min-[360px]:gap-1 shadow-2xs shrink-0 whitespace-nowrap"
            >
              <span>📞 Call</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-[40px] w-[34px] min-[360px]:w-[38px] rounded-[14px] text-stone-800 hover:bg-stone-100 flex items-center justify-center focus:outline-hidden shrink-0"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-4 space-y-2.5 shadow-lg animate-in slide-in-from-top duration-200">
          <div className="grid grid-cols-2 gap-1.5 pb-2.5 border-b border-stone-100">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-center py-2.5 rounded-lg text-xs font-semibold transition-all ${
                  currentTab === item.id
                    ? 'bg-stone-900 text-[#C9A227] font-bold'
                    : 'text-stone-800 bg-stone-50 border border-stone-200/60'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-1 flex flex-col gap-1.5">
            <a
              href={getWhatsAppHeaderUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-[14px] bg-[#C9A227] text-white font-bold text-xs"
            >
              <span>✨ Check Room Availability & Price</span>
            </a>
            <a
              href={`tel:${HOTEL_PHONE}`}
              className="flex items-center justify-center gap-1.5 py-3 px-3 rounded-[14px] bg-[#6A1B2E] text-white font-bold text-xs"
            >
              <span>📞 Call Now</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};

