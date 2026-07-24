import React, { useState } from 'react';
import { FAQ_DATA } from '../data/faqData';
import { ChevronDown, Search, HelpCircle, MessageSquare } from 'lucide-react';
import { HOTEL_WHATSAPP_NUMBER } from '../data/roomsData';

export const FAQSection: React.FC = () => {
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categories = [
    'all',
    'Booking & Availability',
    'Temple Distance',
    'Check-in & Check-out',
    'Rooms & Amenities',
    'Group Stay',
    'Facilities & Parking',
    'Payment Options',
    'Cancellation & Refund'
  ];

  const filteredFaqs = FAQ_DATA.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      item.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="faq" className="py-8 sm:py-16 md:py-24 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FF9933]/15 text-[#FF9933] text-xs font-bold uppercase tracking-[0.2em] border border-[#FF9933]/30">
            <HelpCircle className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Frequently Asked Questions</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#2D1B08] tracking-tight">
            Guest Information & Frequently Asked Questions
          </h2>
          <p className="text-stone-600 text-xs sm:text-base max-w-2xl mx-auto">
            Everything you need to know about booking rooms, check-in, parking, AC facilities, and temple distance at Rajathadri Guest House.
          </p>
        </div>

        {/* Search Bar */}
        <div className="mt-6 sm:mt-8 relative max-w-xl mx-auto">
          <Search className="w-5 h-5 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search questions (e.g. check-in, hot water, parking)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-full border border-[#D4AF37]/30 text-xs sm:text-sm focus:ring-2 focus:ring-[#D4AF37] focus:border-[#D4AF37] outline-hidden bg-[#FAF9F6] text-[#2D1B08]"
          />
        </div>

        {/* Category Pills */}
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-[#2D1B08] text-[#D4AF37] border border-[#D4AF37]/40 shadow-xs'
                  : 'bg-[#FAF9F6] text-[#2D1B08] border border-stone-200 hover:border-[#D4AF37]/30'
              }`}
            >
              {cat === 'all' ? 'All Topics' : cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="mt-6 sm:mt-8 space-y-3">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-8 text-stone-500 text-sm">
              No matching questions found. Try searching with different keywords.
            </div>
          ) : (
            filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-[#FAF9F6] rounded-2xl border border-[#D4AF37]/20 overflow-hidden transition-all duration-200 shadow-xs hover:border-[#D4AF37]/50"
                >
                  <button
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="w-full px-4 sm:px-6 py-3.5 sm:py-4 text-left flex items-center justify-between gap-3 font-serif font-bold text-[#2D1B08] text-sm sm:text-lg hover:text-[#D4AF37] transition-colors"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-4 sm:px-6 pb-4 pt-1 text-stone-600 text-xs sm:text-sm leading-relaxed border-t border-[#D4AF37]/15">
                      <p>{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Direct Help Card */}
        <div className="mt-8 sm:mt-12 p-6 sm:p-8 bg-[#2D1B08] text-white rounded-3xl border border-[#D4AF37]/40 text-center space-y-4 shadow-xl">
          <h3 className="font-serif text-lg sm:text-xl font-bold text-[#D4AF37]">
            Have Additional Inquiries?
          </h3>
          <p className="text-xs sm:text-sm text-[#FAF9F6]/80 max-w-md mx-auto">
            Our reception desk is available 24×7 to assist with room availability and booking queries.
          </p>
          <a
            href={`https://wa.me/${HOTEL_WHATSAPP_NUMBER}?text=Hello%20Rajathadri%20Guest%20House,%20I%20have%20a%20question%20about%20room%20stay.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full max-w-[520px] mx-auto h-[52px] px-4 rounded-[16px] bg-[#C9A227] hover:bg-[#A67C00] text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-[#C9A227]/20 transition-all hover:scale-[1.01] cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 fill-current" />
            <span>Ask Us on WhatsApp (+91 74776 93209)</span>
          </a>
        </div>

      </div>
    </section>
  );
};
