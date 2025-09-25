import React, { useEffect, useState, useRef } from 'react';
import placeholder from '../assets/site_logo.png';
import { RiArrowLeftSLine, RiArrowRightSLine } from 'react-icons/ri';

const HeroCarousel = ({ images = [] , interval = 4000 }) => {
  // ...existing code...
  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    start();
    return stop;
  }, [index]);

  const start = () => {
    stop();
    timerRef.current = setTimeout(() => {
      setIndex((i) => (i + 1) % images.length);
    }, interval);
  };

  const stop = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const prev = () => setIndex((i) => (i - 1 + images.length) % images.length);
  const next = () => setIndex((i) => (i + 1) % images.length);

  if (!images || images.length === 0) return null;

  return (
    <div ref={containerRef} className="relative w-full h-60 md:h-[420px] bg-neutral-100 overflow-hidden rounded-xl pointer-events-none">
      {images.map((img, i) => (
        <div key={i} className={`absolute inset-0 transition-opacity duration-700 ${i === index ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}>
          {img.type === 'video' ? (
            <video src={img.src} className="w-full h-full object-cover" autoPlay={i === index} muted loop playsInline />
          ) : (
            <img
              src={img.src}
              alt={`slide-${i}`}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={(e) => {
                try { e.currentTarget.onerror = null; e.currentTarget.src = placeholder; } catch (err) {}
              }}
            />
          )}
        </div>
      ))}

      {/* Autoplay-only: controls and dots intentionally removed to prevent user interaction */}
    </div>
  );
};

export default HeroCarousel;
