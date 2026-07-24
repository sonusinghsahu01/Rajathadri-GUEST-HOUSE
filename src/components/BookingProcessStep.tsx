import React from 'react';
import { BedDouble, MessageSquare, CheckCircle, CreditCard, Ticket, Smile } from 'lucide-react';

export const BookingProcessStep: React.FC<{ onOpenBookingModal: () => void }> = ({ onOpenBookingModal }) => {
  const steps = [
    {
      num: '01',
      icon: BedDouble,
      title: 'Choose Room',
      desc: 'Select from 2 Bed, 3 Bed, 4 Bed or 5+ Bed Group Halls (AC / Non-AC).'
    },
    {
      num: '02',
      icon: MessageSquare,
      title: 'Contact on WhatsApp',
      desc: 'Send your dates & guest details to +91 74776 93209 in 1 click.'
    },
    {
      num: '03',
      icon: CheckCircle,
      title: 'Confirm Availability',
      desc: 'Receive immediate room status and rate quote from reception.'
    },
    {
      num: '04',
      icon: CreditCard,
      title: 'Complete Booking',
      desc: 'Secure your room with flexible UPI/GPay/PhonePe or Pay at Check-in.'
    },
    {
      num: '05',
      icon: Ticket,
      title: 'Receive Confirmation',
      desc: 'Get your digital WhatsApp booking voucher and check-in pass.'
    },
    {
      num: '06',
      icon: Smile,
      title: 'Enjoy Your Stay',
      desc: 'Arrive in Dharmasthala, check in easily, and enjoy peaceful temple darshan.'
    }
  ];

  return (
    <section className="py-16 bg-stone-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-wider bg-amber-500/20 px-3 py-1 rounded-full border border-amber-400/30">
            6-Step Instant Booking
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white tracking-tight">
            How to Book Your Room Online
          </h2>
          <p className="text-stone-300 text-xs sm:text-sm">
            Simple, fast, and transparent room reservation process in under 2 minutes.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
          {steps.map((s, idx) => {
            const Icon = s.icon;
            return (
              <div
                key={idx}
                className="bg-stone-800/90 border border-stone-700/80 p-5 rounded-2xl relative flex flex-col justify-between hover:border-amber-400/60 transition-all hover:-translate-y-1 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-2xl font-bold font-serif text-amber-400/40 group-hover:text-amber-400 transition-colors">
                      {s.num}
                    </span>
                    <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-300 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="font-serif font-bold text-base text-white mb-1">
                    {s.title}
                  </h3>

                  <p className="text-xs text-stone-300 leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={onOpenBookingModal}
            className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 text-stone-950 font-bold text-sm shadow-lg shadow-amber-500/20 hover:scale-105 transition-all"
          >
            Start Booking Process Now
          </button>
        </div>

      </div>
    </section>
  );
};
