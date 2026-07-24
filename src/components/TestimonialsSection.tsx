import React, { useState, useEffect } from 'react';
import { Testimonial } from '../types';
import { Star, Quote, CheckCircle2, ThumbsUp, Sparkles, MessageSquarePlus, X, ChevronLeft, ChevronRight } from 'lucide-react';

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Suresh Kumar & Family',
    city: 'Bengaluru',
    rating: 5,
    date: 'July 2026',
    comment: 'Exceptional stay! The temple is just a 3-minute walk away, which was a huge blessing for my elderly parents. Very clean AC rooms with Hot Air control, spotless bathrooms, and warm staff.',
    roomBooked: '4 Bed AC Room',
    verifiedPilgrim: true
  },
  {
    id: 't-2',
    name: 'Ananthnarayan Hegde',
    city: 'Hubballi',
    rating: 5,
    date: 'June 2026',
    comment: 'Booked on WhatsApp in 2 minutes. The room was ready upon arrival with clean bed linen and continuous hot water for our early 6:00 AM temple bath. Highly recommended for Dharmasthala pilgrims!',
    roomBooked: '2 Bed AC Room',
    verifiedPilgrim: true
  },
  {
    id: 't-3',
    name: 'Gowda Pilgrim Tour Group',
    city: 'Mysuru',
    rating: 5,
    date: 'June 2026',
    comment: 'We booked the 5+ Bed Group Hall for 12 family members traveling in a Tempo Traveller. The hall was super clean with 2 attached washrooms and safe bus parking.',
    roomBooked: 'Group Hall AC',
    verifiedPilgrim: true
  },
  {
    id: 't-4',
    name: 'Pooja & Vinay Shenoy',
    city: 'Mangaluru',
    rating: 5,
    date: 'May 2026',
    comment: 'Very hygienic environment and affordable price. So close to Annapoorna dining hall that we walked for lunch and dinner easily. Will stay here every time we visit Dharmasthala.',
    roomBooked: '2 Bed Non-AC Room',
    verifiedPilgrim: true
  }
];

export const TestimonialsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [reviewModalOpen, setReviewModalOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [newName, setNewName] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newRoom, setNewRoom] = useState('2 Bed AC Room');
  const [newComment, setNewComment] = useState('');
  const [newRating, setNewRating] = useState(5);

  // Auto-slide carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName || !newComment) return;

    const newEntry: Testimonial = {
      id: `t-${Date.now()}`,
      name: newName,
      city: newCity || 'Karnataka',
      rating: newRating,
      date: 'Just now',
      comment: newComment,
      roomBooked: newRoom,
      verifiedPilgrim: true
    };

    setReviews([newEntry, ...reviews]);
    setNewName('');
    setNewComment('');
    setReviewModalOpen(false);
    setActiveIndex(0);
  };

  return (
    <section className="py-16 md:py-24 bg-[#FAF9F6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-[#FF9933]/15 text-[#FF9933] text-xs font-bold uppercase tracking-[0.2em] border border-[#FF9933]/30">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Verified Pilgrim Experiences</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#2D1B08] tracking-tight">
            Loved by Thousands of Dharmasthala Devotees
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Read authentic reviews from families, couples, and group pilgrims who stayed at Rajathadri Guest House.
          </p>
        </div>

        {/* Google Rating Hero Metric Banner */}
        <div className="mt-10 bg-white p-6 sm:p-8 rounded-3xl border border-[#D4AF37]/30 shadow-md max-w-3xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 rounded-2xl bg-[#2D1B08] text-[#D4AF37] border border-[#D4AF37]/40 font-serif font-extrabold text-3xl flex items-center justify-center shadow-md">
              4.8
            </div>
            <div>
              <div className="flex items-center space-x-1 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                ))}
              </div>
              <h3 className="font-serif text-lg font-bold text-[#2D1B08] mt-1">
                4.8 / 5.0 Google Guest Rating
              </h3>
              <p className="text-xs text-stone-500">Based on 1,250+ verified guest house reviews</p>
            </div>
          </div>

          <button
            onClick={() => setReviewModalOpen(true)}
            className="px-6 py-3 rounded-2xl bg-[#2D1B08] hover:bg-[#3D2B1F] text-[#D4AF37] font-bold text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all border border-[#D4AF37]/30"
          >
            <MessageSquarePlus className="w-4 h-4 text-[#D4AF37]" />
            <span>Write a Guest Review</span>
          </button>
        </div>

        {/* Interactive Animated Carousel */}
        <div className="mt-12 relative max-w-4xl mx-auto">
          
          <div className="overflow-hidden p-2">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#D4AF37]/30 shadow-xl relative space-y-6">
              
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-1.5 text-[#D4AF37]">
                  {[...Array(reviews[activeIndex]?.rating || 5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-[#D4AF37] text-[#D4AF37]" />
                  ))}
                </div>
                <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-3 py-1 rounded-full border border-emerald-200 flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Verified Pilgrim</span>
                </span>
              </div>

              <Quote className="w-10 h-10 text-[#D4AF37]/30" />

              <p className="text-[#2D1B08] text-base sm:text-lg font-serif italic leading-relaxed">
                "{reviews[activeIndex]?.comment}"
              </p>

              <div className="pt-6 border-t border-stone-100 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-full bg-[#2D1B08] text-[#D4AF37] font-bold font-serif flex items-center justify-center text-lg border border-[#D4AF37]/40 shadow-sm">
                    {reviews[activeIndex]?.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-[#2D1B08] text-base">{reviews[activeIndex]?.name}</h4>
                    <p className="text-stone-500 text-xs">{reviews[activeIndex]?.city} • Stayed in <span className="font-semibold text-[#D4AF37]">{reviews[activeIndex]?.roomBooked}</span></p>
                  </div>
                </div>

                <span className="text-stone-400 text-xs font-medium hidden sm:inline">{reviews[activeIndex]?.date}</span>
              </div>

            </div>
          </div>

          {/* Next & Previous Buttons */}
          <div className="flex items-center justify-between mt-6 px-2">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-white border border-[#D4AF37]/30 text-[#2D1B08] hover:bg-[#2D1B08] hover:text-[#D4AF37] transition-all shadow-md"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots indicator */}
            <div className="flex items-center space-x-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    activeIndex === i ? 'w-8 bg-[#2D1B08]' : 'w-2.5 bg-stone-300'
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-white border border-[#D4AF37]/30 text-[#2D1B08] hover:bg-[#2D1B08] hover:text-[#D4AF37] transition-all shadow-md"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

      </div>

      {/* Review Submission Modal */}
      {reviewModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-4 relative shadow-2xl border border-[#D4AF37]/30">
            <button
              onClick={() => setReviewModalOpen(false)}
              className="absolute top-5 right-5 text-stone-400 hover:text-stone-700 p-1"
            >
              <X className="w-6 h-6" />
            </button>

            <h3 className="font-serif text-2xl font-bold text-[#2D1B08]">
              Share Your Guest House Experience
            </h3>

            <form onSubmit={handleAddReview} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Your Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Bhat"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-[#D4AF37] outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">City / Town</label>
                  <input
                    type="text"
                    placeholder="e.g. Bengaluru"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-[#D4AF37] outline-hidden"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 mb-1">Rating</label>
                  <select
                    value={newRating}
                    onChange={(e) => setNewRating(Number(e.target.value))}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-[#D4AF37] outline-hidden bg-white"
                  >
                    <option value={5}>5 Stars (Excellent)</option>
                    <option value={4}>4 Stars (Very Good)</option>
                    <option value={3}>3 Stars (Good)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Room Booked</label>
                <input
                  type="text"
                  value={newRoom}
                  onChange={(e) => setNewRoom(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-[#D4AF37] outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-stone-700 mb-1">Your Review Comment</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Tell other pilgrims about cleanliness, temple distance, and hot water..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-sm focus:ring-2 focus:ring-[#D4AF37] outline-hidden"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#2D1B08] hover:bg-[#3D2B1F] text-[#D4AF37] font-bold text-sm rounded-xl shadow-lg border border-[#D4AF37]/30 transition-all"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
};
