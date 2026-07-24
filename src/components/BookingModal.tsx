import React, { useState } from 'react';
import { ROOMS_DATA, HOTEL_PHONE, HOTEL_WHATSAPP_NUMBER } from '../data/roomsData';
import { BookingFormData } from '../types';
import { X, CalendarCheck, MessageSquare, CheckCircle2, ShieldCheck, Sparkles, Phone } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preSelectedRoomTitle?: string;
}

export const BookingModal: React.FC<BookingModalProps> = ({
  isOpen,
  onClose,
  preSelectedRoomTitle
}) => {
  if (!isOpen) return null;

  const [selectedRoomTitle, setSelectedRoomTitle] = useState(
    preSelectedRoomTitle || ROOMS_DATA[0].title
  );

  const [formData, setFormData] = useState<BookingFormData>({
    roomType: selectedRoomTitle,
    checkInDate: new Date().toISOString().split('T')[0],
    checkOutDate: (() => {
      const d = new Date();
      d.setDate(d.getDate() + 1);
      return d.toISOString().split('T')[0];
    })(),
    guestsCount: 2,
    fullName: '',
    phone: '',
    email: '',
    specialRequests: '',
    paymentPreference: 'whatsapp'
  });

  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [generatedBookingId, setGeneratedBookingId] = useState('');

  // Calculate nights
  const calculateNights = () => {
    const start = new Date(formData.checkInDate);
    const end = new Date(formData.checkOutDate);
    const diff = (end.getTime() - start.getTime()) / (1000 * 3600 * 24);
    return diff > 0 ? Math.ceil(diff) : 1;
  };

  const nights = calculateNights();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const uniqueId = `RGT-${Math.floor(100000 + Math.random() * 900000)}`;
    setGeneratedBookingId(uniqueId);
    setBookingConfirmed(true);
  };

  const handleSendToWhatsApp = () => {
    const message = `*ROOM AVAILABILITY & BOOKING INQUIRY - RAJATHADRI GUEST HOUSE, DHARMASTHALA*

*Inquiry ID:* ${generatedBookingId || 'RGT-INQUIRY'}
*Guest Name:* ${formData.fullName}
*Phone:* ${formData.phone}
*Room Category:* ${selectedRoomTitle}
*Check-In:* ${formData.checkInDate}
*Check-Out:* ${formData.checkOutDate} (${nights} Night${nights > 1 ? 's' : ''})
*Guests:* ${formData.guestsCount}
*Special Request:* ${formData.specialRequests || 'None'}

Please confirm room availability and price near Shri Kshetra Dharmasthala Temple.`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/${HOTEL_WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white rounded-3xl max-w-2xl w-full my-auto overflow-hidden shadow-2xl border border-amber-200 relative animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header Bar */}
        <div className="bg-[#2D1B08] text-white p-5 sm:p-6 flex items-center justify-between border-b border-[#D4AF37]/30">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/20 border border-[#D4AF37]/40 text-[#D4AF37] flex items-center justify-center font-bold">
              <MessageSquare className="w-5 h-5 fill-current" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg sm:text-xl text-[#FAF9F6]">
                Check Availability & Price
              </h3>
              <p className="text-[#FF9933] text-xs">
                Rajathadri Guest House, Dharmasthala
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {bookingConfirmed ? (
          /* Confirmation Screen */
          <div className="p-6 sm:p-8 space-y-6">
            <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-center space-y-3">
              <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto animate-bounce" />
              <div className="inline-block bg-emerald-100 text-emerald-900 text-xs font-bold px-3 py-1 rounded-full border border-emerald-300">
                Inquiry ID: {generatedBookingId}
              </div>
              <h4 className="font-serif font-bold text-emerald-950 text-xl">
                Inquiry Details Ready!
              </h4>
              <p className="text-xs sm:text-sm text-stone-600 max-w-md mx-auto">
                Thank you <strong className="text-stone-900">{formData.fullName}</strong>. Please send your inquiry directly to our WhatsApp desk for instant room availability & price details.
              </p>
            </div>

            {/* Summary Voucher Card */}
            <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200 space-y-3 text-xs sm:text-sm text-stone-800">
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500 font-medium">Room Requested:</span>
                <span className="font-bold text-[#2D1B08]">{selectedRoomTitle}</span>
              </div>
              <div className="flex justify-between border-b border-stone-200 pb-2">
                <span className="text-stone-500 font-medium">Check-In / Out:</span>
                <span className="font-semibold">{formData.checkInDate} to {formData.checkOutDate} ({nights} Night)</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500 font-medium">Total Guests:</span>
                <span className="font-semibold">{formData.guestsCount} Guests</span>
              </div>
            </div>

            {/* WhatsApp CTA Action */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleSendToWhatsApp}
                className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 transition-all hover:scale-[1.01]"
              >
                <MessageSquare className="w-5 h-5 fill-current" />
                <span>🟢 Send Inquiry to WhatsApp (+91 74776 93209)</span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={`tel:${HOTEL_PHONE}`}
                  className="py-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-[#2D1B08] font-bold text-xs flex items-center justify-center gap-1.5 border border-stone-200"
                >
                  <Phone className="w-4 h-4 text-[#D4AF37]" />
                  <span>📞 Call Desk Now</span>
                </a>

                <button
                  onClick={onClose}
                  className="py-3 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* Form Screen */
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-5">
            
            {/* Room Category Selection */}
            <div>
              <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1.5">
                Select Room Category
              </label>
              <select
                value={selectedRoomTitle}
                onChange={(e) => {
                  setSelectedRoomTitle(e.target.value);
                  setFormData({ ...formData, roomType: e.target.value });
                }}
                className="w-full px-3.5 py-3 rounded-xl border border-stone-300 text-sm font-semibold focus:ring-2 focus:ring-[#D4AF37] outline-hidden bg-stone-50"
              >
                {ROOMS_DATA.map((rm) => (
                  <option key={rm.id} value={rm.title}>
                    {rm.title} ({rm.guestCapacity})
                  </option>
                ))}
              </select>
            </div>

            {/* Dates Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">
                  Check-In Date
                </label>
                <input
                  type="date"
                  required
                  value={formData.checkInDate}
                  onChange={(e) => setFormData({ ...formData, checkInDate: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm font-semibold focus:ring-2 focus:ring-[#D4AF37] outline-hidden bg-stone-50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">
                  Check-Out Date
                </label>
                <input
                  type="date"
                  required
                  value={formData.checkOutDate}
                  onChange={(e) => setFormData({ ...formData, checkOutDate: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm font-semibold focus:ring-2 focus:ring-[#D4AF37] outline-hidden bg-stone-50"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">
                  Guests Count
                </label>
                <select
                  value={formData.guestsCount}
                  onChange={(e) => setFormData({ ...formData, guestsCount: Number(e.target.value) })}
                  className="w-full px-3 py-2.5 rounded-xl border border-stone-300 text-xs sm:text-sm font-semibold focus:ring-2 focus:ring-[#D4AF37] outline-hidden bg-stone-50"
                >
                  {[1, 2, 3, 4, 5, 6, 8, 10, 12].map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? 'Guest' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Guest Personal Info */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-[#D4AF37] outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">
                  Mobile / WhatsApp Number
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-[#D4AF37] outline-hidden"
                />
              </div>
            </div>

            {/* Special Request */}
            <div>
              <label className="block text-xs font-bold text-stone-800 uppercase tracking-wider mb-1">
                Special Notes (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. Ground floor / Late night check-in"
                value={formData.specialRequests}
                onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-[#D4AF37] outline-hidden"
              />
            </div>

            {/* Form Submit Buttons */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5 fill-current" />
              <span>🟢 Continue to WhatsApp for Price & Availability</span>
            </button>

          </form>
        )}

      </div>
    </div>
  );
};
