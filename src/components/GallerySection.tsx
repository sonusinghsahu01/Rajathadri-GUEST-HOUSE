import React, { useState } from 'react';
import { X, ZoomIn, Sparkles } from 'lucide-react';

interface GalleryItem {
  id: string;
  category: string;
  title: string;
  image: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'exterior',
    title: 'Rajathadri Guest House Exterior Facade',
    image: '/src/assets/images/hero_guest_house_1784868100551.jpg',
  },
  {
    id: 'gal-2',
    category: 'reception',
    title: 'Guest Reception & Help Desk',
    image: '/src/assets/images/regenerated_image_1784891893018.webp',
  },
  {
    id: 'gal-3',
    category: 'rooms',
    title: 'Clean 2 Bed AC Room',
    image: '/src/assets/images/regenerated_image_1784891897432.webp',
  },
  {
    id: 'gal-4',
    category: 'rooms',
    title: '3 Bed Family AC Room',
    image: '/src/assets/images/regenerated_image_1784891900192.webp',
  },
  {
    id: 'gal-5',
    category: 'rooms',
    title: '4 Bed Family Suite',
    image: '/src/assets/images/regenerated_image_1784891904493.webp',
  },
  {
    id: 'gal-6',
    category: 'group',
    title: 'Spacious Group Hall',
    image: '/src/assets/images/group_hall_stay_1784868127717.jpg',
  },
  {
    id: 'gal-7',
    category: 'bathrooms',
    title: 'Hygienic Attached Bathroom',
    image: '/src/assets/images/regenerated_image_1784891910537.webp',
  },
  {
    id: 'gal-8',
    category: 'temple',
    title: 'Shri Kshetra Dharmasthala Temple (300m away)',
    image: '/src/assets/images/regenerated_image_1784891913923.webp',
  }
];

export const GallerySection: React.FC = () => {
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-8 sm:py-14 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2 sm:space-y-3 mb-6 sm:mb-10">
          <div className="inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-stone-100 text-stone-800 border border-stone-200 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em]">
            <Sparkles className="w-3.5 h-3.5 text-[#C9A227]" />
            <span>Visual Tour</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight">
            Guest House Gallery
          </h2>
          <div className="w-12 sm:w-16 h-0.5 bg-[#C9A227] mx-auto rounded-full" />
        </div>

        {/* Simple Premium Grid Without Text */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-5">
          {GALLERY_ITEMS.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group relative h-36 sm:h-56 lg:h-72 rounded-xl sm:rounded-2xl lg:rounded-3xl overflow-hidden cursor-pointer border border-stone-200/80 shadow-xs hover:shadow-xl hover:border-[#C9A227]/60 transition-all duration-300 bg-stone-100"
            >
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              {/* Subtle hover overlay with zoom icon */}
              <div className="absolute inset-0 bg-stone-950/20 group-hover:bg-stone-950/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100 duration-300">
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/90 text-stone-900 flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
                  <ZoomIn className="w-4 h-4 sm:w-5 sm:h-5 text-stone-900" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxImage && (
          <div
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-stone-950/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-stone-200"
            >
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-stone-900 text-white flex items-center justify-center hover:bg-stone-800 transition-colors border border-stone-700"
              >
                <X className="w-5 h-5" />
              </button>
              
              <img
                src={lightboxImage.image}
                alt={lightboxImage.title}
                referrerPolicy="no-referrer"
                className="w-full max-h-[80vh] object-contain bg-stone-950"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
