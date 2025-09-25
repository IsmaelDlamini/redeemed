import React, { useEffect, useState, useRef } from 'react';
import placeholder from '../assets/site_logo.png';
import { RiArrowLeftSLine, RiArrowRightSLine } from 'react-icons/ri';

const HeroCarousel = ({ images = [], interval = 4000 }) => {
  // normalize incoming images into slides: { type: 'img'|'video', src: string }
  const slides = (images || []).map((it) => {
    if (!it) return null;
    if (typeof it === 'string') return { type: 'img', src: it };
    if (it.type === 'video' && it.src) return { type: 'video', src: it.src };
    // try common fields
    const src = it.src || it.secure_url || it.secureUrl || it.url || it.image || null;
    if (src) return { type: 'img', src };
    return null;
  }).filter(Boolean);

  const [index, setIndex] = useState(0);
  const timerRef = useRef(null);
  const containerRef = useRef(null);

  const stop = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const start = () => {
    stop();
    if (!slides || slides.length <= 1) return;
    timerRef.current = setTimeout(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, interval);
  };

  // reset index if slides count shrinks
  useEffect(() => {
    if (!slides || slides.length === 0) {
      setIndex(0);
      stop();
      return;
    }
    if (index >= slides.length) setIndex(0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slides.length]);

  // schedule autoplay on every index change so it keeps looping
  useEffect(() => {
    stop();
    if (!slides || slides.length <= 1) return;
    timerRef.current = setTimeout(() => {
      setIndex((i) => (i + 1) % slides.length);
    }, interval);
    return () => stop();
  }, [index, slides.length, interval]);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  if (!slides || slides.length === 0) return null;

  return (
    <div ref={containerRef} className="relative w-full h-60 md:h-[420px] bg-neutral-100 overflow-hidden rounded-xl">
      {slides.map((img, i) => (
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

      {/* Keep controls hidden by default; pointer-events enabled so keyboard/screen readers can interact if needed */}
    </div>
  );
};

export default HeroCarousel;
