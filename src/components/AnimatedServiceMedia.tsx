import React, { useEffect, useRef, useState } from 'react';
import { Compass } from 'lucide-react';

interface AnimatedServiceMediaProps {
  src: string;
  alt: string;
  fallbackGradient: string;
  variant?: 'slow' | 'alt';
  aspectClass?: string;
  className?: string;
  priority?: boolean;
  children?: React.ReactNode;
}

export const AnimatedServiceMedia: React.FC<AnimatedServiceMediaProps> = ({
  src,
  alt,
  fallbackGradient,
  variant = 'slow',
  aspectClass = 'aspect-[16/9]',
  className = '',
  priority = false,
  children
}) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const [imgBroken, setImgBroken] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);

  useEffect(() => {
    setImgBroken(false);
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth > 0) {
      setImgLoaded(true);
    } else {
      setImgLoaded(false);
    }
  }, [src]);

  return (
    <div
      className={`relative w-full overflow-hidden group ${aspectClass} ${className}`}
      style={{ background: fallbackGradient }}
    >
      {!imgBroken ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          fetchPriority={priority ? 'high' : 'auto'}
          referrerPolicy="no-referrer"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgBroken(true)}
          className={`w-full h-full object-cover transition-[transform,opacity] duration-700 group-hover:scale-[1.06] ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          } ${variant === 'alt' ? 'animate-kenburns-alt' : 'animate-kenburns-slow'}`}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-[#f5ede0]">
          <Compass className="w-9 h-9 text-[#d1a847] mb-2" />
          <span className="font-serif-crest text-base text-center">{alt}</span>
        </div>
      )}

      {/* Subtle golden atmospheric light sheen glide across photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 bg-gradient-to-r from-transparent via-[#fceda2]/16 to-transparent animate-gold-sheen"
      />

      {children}
    </div>
  );
};
