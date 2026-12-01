'use client';

import React, { useState, useEffect, useSyncExternalStore } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { HERO_SLIDES } from '@/data/content';
import { useModal } from '@/components/ModalContext';

const subscribeReducedMotion = (onStoreChange: () => void) => {
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
  mq.addEventListener('change', onStoreChange);
  return () => mq.removeEventListener('change', onStoreChange);
};
const getReducedMotionSnapshot = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const getReducedMotionServerSnapshot = () => false;

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
  const { openDonateModal } = useModal();

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [current, reducedMotion]);

  const goPrev = () =>
    setCurrent((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  const goNext = () => setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);

  return (
    <section className="relative overflow-hidden bg-forest-950 text-sand-50 h-[660px] sm:h-[620px]">
      {HERO_SLIDES.map((slide, idx) => {
        const isActive = idx === current;
        const HeadingTag = isActive ? 'h1' : 'h2';
        return (
          <div
            key={slide.title}
            aria-hidden={!isActive}
            inert={!isActive || undefined}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              isActive
                ? 'opacity-100 visible z-10'
                : 'opacity-0 invisible pointer-events-none z-0'
            }`}
          >
            {/* Background image with Ken Burns on active */}
            <Image
              src={slide.img}
              alt=""
              fill
              sizes="100vw"
              priority={idx === 0}
              style={slide.imgPosition ? { objectPosition: slide.imgPosition } : undefined}
              className={`object-cover ${isActive ? 'kenburns' : ''}`}
            />
            {/* Dual gradient overlays for readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-forest-950 via-forest-950/80 to-forest-950/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-transparent to-transparent" />

            {/* Slide Content */}
            <div className="relative h-full mx-auto max-w-7xl px-5 sm:px-16 lg:px-8 pb-24 sm:pb-12 flex items-center">
              <div className="max-w-xl">
                <p className="uppercase tracking-[0.2em] text-olive-400 text-xs font-semibold mb-4 sm:mb-5">
                  {slide.eyebrow}
                </p>
                <HeadingTag className="font-display text-3xl sm:text-5xl lg:text-6xl leading-[1.08] mb-5 sm:mb-6">
                  {slide.title}
                </HeadingTag>
                <p className="text-sand-100/85 text-base sm:text-lg leading-relaxed mb-7 sm:mb-9">
                  {slide.text}
                </p>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  {slide.primary.href === '#donate' ? (
                    <button
                      type="button"
                      onClick={() => openDonateModal()}
                      className="rounded-full bg-clay-500 hover:bg-clay-600 text-white text-sm sm:text-base font-semibold px-6 py-3 sm:px-7 sm:py-3.5 transition-colors cursor-pointer shadow-md"
                    >
                      {slide.primary.label}
                    </button>
                  ) : slide.primary.href ? (
                    <a
                      href={slide.primary.href}
                      className="rounded-full bg-clay-500 hover:bg-clay-600 text-white text-sm sm:text-base font-semibold px-6 py-3 sm:px-7 sm:py-3.5 transition-colors cursor-pointer shadow-md"
                    >
                      {slide.primary.label}
                    </a>
                  ) : (
                    <Link
                      href={slide.primary.to || '/'}
                      className="rounded-full bg-clay-500 hover:bg-clay-600 text-white text-sm sm:text-base font-semibold px-6 py-3 sm:px-7 sm:py-3.5 transition-colors cursor-pointer shadow-md"
                    >
                      {slide.primary.label}
                    </Link>
                  )}
                  <Link
                    href={slide.secondary.to}
                    className="rounded-full border border-sand-50/30 hover:border-sand-50/60 text-sand-50 text-sm sm:text-base font-semibold px-6 py-3 sm:px-7 sm:py-3.5 transition-colors"
                  >
                    {slide.secondary.label}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Desktop/Tablet Side Prev Arrow */}
      <button
        type="button"
        aria-label="Previous slide"
        onClick={goPrev}
        className="hidden sm:flex absolute z-20 left-3 lg:left-6 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur items-center justify-center text-white transition-colors cursor-pointer"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Desktop/Tablet Side Next Arrow */}
      <button
        type="button"
        aria-label="Next slide"
        onClick={goNext}
        className="hidden sm:flex absolute z-20 right-3 lg:right-6 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur items-center justify-center text-white transition-colors cursor-pointer"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {/* Slide Indicators + Mobile Prev/Next Controls (above floating StatsBar) */}
      <div className="absolute z-20 bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-3">
        <button
          type="button"
          aria-label="Previous slide"
          onClick={goPrev}
          className="sm:hidden h-8 w-8 rounded-full bg-forest-950/70 hover:bg-forest-900 border border-white/20 backdrop-blur flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="flex items-center gap-2">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.title}
              type="button"
              aria-label={`Go to slide ${idx + 1}`}
              aria-current={idx === current ? 'true' : undefined}
              onClick={() => setCurrent(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx === current ? 'w-8 bg-olive-400' : 'w-2 bg-white/45 hover:bg-white/70'
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          aria-label="Next slide"
          onClick={goNext}
          className="sm:hidden h-8 w-8 rounded-full bg-forest-950/70 hover:bg-forest-900 border border-white/20 backdrop-blur flex items-center justify-center text-white transition-colors cursor-pointer"
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}
