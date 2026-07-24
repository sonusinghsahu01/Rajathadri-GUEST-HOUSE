import React from 'react';
import { TEMPLE_ATTRACTIONS, TEMPLE_DRESS_CODE_RULES } from '../data/templeGuideData';
import { MapPin, Clock, Footprints, ShieldAlert, Sparkles, Navigation } from 'lucide-react';

export const TempleGuideSection: React.FC = () => {
  return (
    <section id="temple" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FF9933]/15 text-[#FF9933] text-xs font-bold uppercase tracking-[0.2em] border border-[#FF9933]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Pilgrim Guide & Nearby Attractions</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2D1B08] tracking-tight">
            Shri Kshetra Dharmasthala Pilgrimage Guide
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Rajathadri Guest House is located right in the heart of Dharmasthala town, offering effortless access to all key spiritual and cultural sites.
          </p>
        </div>

        {/* Attractions Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {TEMPLE_ATTRACTIONS.map((spot) => (
            <div
              key={spot.id}
              className="bg-[#FAF9F6] rounded-3xl overflow-hidden border border-[#D4AF37]/20 shadow-xs hover:shadow-xl hover:border-[#D4AF37]/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-52 overflow-hidden bg-stone-200">
                  <img
                    src={spot.image}
                    alt={spot.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute bottom-3 left-3 bg-[#2D1B08]/90 backdrop-blur-md text-[#D4AF37] text-xs font-bold px-3 py-1 rounded-full border border-[#D4AF37]/30 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{spot.distanceFromGuestHouse} ({spot.walkingTime})</span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-serif text-xl font-bold text-[#2D1B08] group-hover:text-[#D4AF37] transition-colors">
                    {spot.name}
                  </h3>

                  <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    {spot.description}
                  </p>

                  {spot.timings && (
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#2D1B08] bg-white p-2.5 rounded-xl border border-[#D4AF37]/20">
                      <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>Timings: {spot.timings}</span>
                    </div>
                  )}

                  <div className="pt-2 space-y-1">
                    {spot.highlights.map((h, i) => (
                      <div key={i} className="flex items-center gap-1.5 text-xs text-stone-700 font-medium">
                        <Footprints className="w-3.5 h-3.5 text-[#FF9933] shrink-0" />
                        <span>{h}</span>
                      </div>
                    ))}
                  </div>

                </div>
              </div>

              <div className="px-6 pb-6 pt-2">
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(spot.name + ' Dharmasthala')}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-white hover:bg-[#2D1B08] text-[#2D1B08] hover:text-[#D4AF37] border border-[#D4AF37]/30 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-xs"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Map Directions</span>
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Temple Dress Code & Pilgrim Rules */}
        <div className="mt-14 bg-[#2D1B08] text-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-[#D4AF37]/40 relative overflow-hidden">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] flex items-center justify-center shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#D4AF37]">
                Temple Dress Code & Pilgrim Rules
              </h3>
              <p className="text-stone-300 text-xs sm:text-sm">
                Guidelines for entering Shri Kshetra Dharmasthala Manjunatheshwara Temple
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            {TEMPLE_DRESS_CODE_RULES.map((rule, idx) => (
              <div key={idx} className="bg-white/5 backdrop-blur-md p-4 rounded-2xl border border-white/10 flex items-start space-x-3 text-xs sm:text-sm text-[#FAF9F6] leading-relaxed">
                <span className="w-6 h-6 rounded-full bg-[#D4AF37] text-stone-950 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{rule}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
