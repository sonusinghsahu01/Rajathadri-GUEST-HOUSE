import React from 'react';
import { 
  MapPin, 
  Users, 
  Sparkles, 
  Bath, 
  Wind, 
  Fan, 
  Building2, 
  Flame, 
  Car, 
  BedDouble, 
  ShieldCheck, 
  Clock, 
  Headset,
  Wifi,
  Tv,
  Zap
} from 'lucide-react';

export const Facilities: React.FC = () => {
  const facilityList = [
    {
      icon: MapPin,
      title: 'Near Dharmasthala Temple',
      description: 'Prime location just 300 meters (3 min walk) from the main temple entrance gate and Annapoorna dining hall.',
      badge: 'Walkable'
    },
    {
      icon: Users,
      title: 'Family Friendly Environment',
      description: 'Peaceful, safe, and wholesome atmosphere specifically suited for families, elderly pilgrims, and children.',
      badge: 'Safe Stay'
    },
    {
      icon: Sparkles,
      title: 'Clean & Hygienic Rooms',
      description: 'Daily housekeeping, spotless bedsheets, fresh towels, and sanitized floors maintained to luxury standards.',
      badge: 'Sanitized'
    },
    {
      icon: Bath,
      title: 'Attached Private Bathroom',
      description: 'Every room is equipped with an attached clean ceramic bathroom with modern sanitary fittings.',
      badge: 'Private'
    },
    {
      icon: Wind,
      title: 'AC (Hot Air) Rooms',
      description: 'Modern split air conditioners featuring Hot Air technology to keep you comfortable in all weather.',
      badge: 'Climate Control'
    },
    {
      icon: Fan,
      title: 'Well-Ventilated Non-AC Rooms',
      description: 'High-speed ceiling fans and airy layout for budget-conscious pilgrims seeking comfort.',
      badge: 'Budget Friendly'
    },
    {
      icon: Building2,
      title: 'Spacious Group Halls',
      description: 'Large 5+ to 12+ bed halls with multiple attached washrooms ideal for tour groups and joint families.',
      badge: 'Group Stay'
    },
    {
      icon: Flame,
      title: '24×7 Hot & Cold Water',
      description: 'Continuous hot water supply powered by solar and instant electric geysers for early morning temple baths.',
      badge: '24×7 Hot Water'
    },
    {
      icon: Car,
      title: 'Free Private Parking',
      description: 'Spacious on-site parking bay with 24x7 CCTV coverage for cars, SUVs, tempo travellers, and tourist buses.',
      badge: 'CCTV Guarded'
    },
    {
      icon: BedDouble,
      title: 'Comfortable Orthopedic Beds',
      description: 'High-density comfortable mattresses and plush pillows ensuring a deep, restorative sleep after long travel.',
      badge: 'Plush Linen'
    },
    {
      icon: ShieldCheck,
      title: 'Hygienic Environment',
      description: 'Strict adherence to cleanliness protocols, clean drinking water, and zero tolerance for smoking/alcohol.',
      badge: 'Pilgrim Pure'
    },
    {
      icon: Clock,
      title: 'Easy Express Check-in',
      description: 'Hassle-free 24-hour reception assistance so you can settle in immediately upon arrival.',
      badge: 'Fast Desk'
    },
    {
      icon: Headset,
      title: 'Instant WhatsApp Booking Assistance',
      description: 'Instant room reservation vouchers and direct support via WhatsApp (+91 74776 93209).',
      badge: 'Instant Pass'
    },
    {
      icon: Wifi,
      title: 'Free High-Speed Wi-Fi',
      description: 'Complimentary wireless internet available across all room corridors and lobby area.',
      badge: 'Free Wi-Fi'
    },
    {
      icon: Tv,
      title: 'LED TV with Regional Channels',
      description: 'Flat screen TVs in rooms with Kannada, Hindi, and English news and devotional channels.',
      badge: 'Entertainment'
    },
    {
      icon: Zap,
      title: '24×7 Power Backup Generator',
      description: 'Automatic backup generator ensuring un-interrupted power supply for lights, fans, and Wi-Fi.',
      badge: 'Power Guaranteed'
    }
  ];

  return (
    <section id="facilities" className="py-8 sm:py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FF9933]/15 text-[#FF9933] text-xs font-bold uppercase tracking-[0.2em] border border-[#FF9933]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Guest Comfort & Amenities</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-[#2D1B08] tracking-tight">
            Facilities at Rajathadri Guest House
          </h2>
          <p className="text-stone-600 text-xs sm:text-base">
            Designed for your ultimate comfort, spiritual peace, and convenience during your stay near Shri Kshetra Dharmasthala Temple.
          </p>
        </div>

        {/* Facilities Grid */}
        <div className="mt-6 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {facilityList.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-[#FAF9F6] p-6 rounded-3xl border border-[#D4AF37]/20 hover:border-[#D4AF37]/50 transition-all duration-300 shadow-xs hover:shadow-md flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#2D1B08] text-[#D4AF37] flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#FF9933]/15 text-[#FF9933] px-2.5 py-0.5 rounded-full border border-[#FF9933]/30">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-bold text-[#2D1B08] group-hover:text-[#D4AF37] transition-colors">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-stone-600 text-xs sm:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
