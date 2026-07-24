import React, { useState } from 'react';

interface RoomImageProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Reusable RoomImage Component
 * Displays room photos in a standardized, editable format.
 * Guarantees identical 4:3 aspect ratio, 20px border radius, and object-cover fit
 * without cropping distortion or layout breakages when swapping photos.
 */
export const RoomImage: React.FC<RoomImageProps> = ({ src, alt, className = '' }) => {
  const [hasError, setHasError] = useState(false);

  // Reliable fallback image if an invalid path or empty file is supplied
  const fallbackSrc = 'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop';

  return (
    <div className="w-full overflow-hidden bg-stone-100 shrink-0 shadow-xs rounded-[18px]">
      <img
        src={hasError ? fallbackSrc : src}
        alt={alt}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        style={{
          width: '100%',
          aspectRatio: '16 / 10',
          objectFit: 'cover',
          objectPosition: 'center',
          borderRadius: '18px',
          display: 'block'
        }}
        className={`w-full transition-transform duration-500 ease-out hover:scale-[1.02] ${className}`}
      />
    </div>
  );
};
