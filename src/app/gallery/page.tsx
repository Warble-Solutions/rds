'use client';

import React, { useState, useCallback, useEffect } from 'react';
import Image from 'next/image';
import { PageHeader } from '@/components/PageHeader';
import { GALLERY_ALBUMS } from '@/data/content';
import type { GalleryImage } from '@/data/content';

/* ───── Lightbox Component ───── */
function Lightbox({
  images,
  index,
  onClose,
  onPrev,
  onNext,
}: {
  images: GalleryImage[];
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handler);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handler);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  const img = images[index];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
        onClick={onClose}
        aria-label="Close lightbox"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Prev */}
      <button
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous image"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Next */}
      <button
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
      >
        <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Image & Caption Container */}
      <div
        className="relative max-h-[88vh] max-w-[92vw] flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={img.src}
          alt={img.alt}
          className="max-h-[78vh] max-w-[90vw] object-contain rounded-xl shadow-2xl"
        />
        {img.alt && (
          <p className="mt-3 text-center text-sm font-medium text-white/80 max-w-2xl px-4">
            {img.alt}
          </p>
        )}
      </div>

      {/* Counter */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-white/80 text-xs font-semibold tracking-wide backdrop-blur-sm">
        {index + 1} / {images.length}
      </div>
    </div>
  );
}

/* ───── Gallery Page ───── */
export default function GalleryPage() {
  const [activeAlbumIdx, setActiveAlbumIdx] = useState<number | 'all'>('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<GalleryImage[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = useCallback((images: GalleryImage[], idx: number) => {
    setLightboxImages(images);
    setLightboxIndex(idx);
    setLightboxOpen(true);
  }, []);

  const closeLightbox = useCallback(() => setLightboxOpen(false), []);

  const prevImage = useCallback(() => {
    setLightboxIndex((i) => (i === 0 ? lightboxImages.length - 1 : i - 1));
  }, [lightboxImages.length]);

  const nextImage = useCallback(() => {
    setLightboxIndex((i) => (i === lightboxImages.length - 1 ? 0 : i + 1));
  }, [lightboxImages.length]);

  const totalPhotosCount = GALLERY_ALBUMS.reduce(
    (acc, alb) => acc + alb.images.length,
    0
  );

  const displayedAlbums =
    activeAlbumIdx === 'all'
      ? GALLERY_ALBUMS
      : [GALLERY_ALBUMS[activeAlbumIdx]];

  return (
    <div>
      {/* Header */}
      <PageHeader
        eyebrow="Photo Gallery"
        title="Together, we complete the picture"
        text="A visual record of our milestones, graduation celebrations, awards galas, task force meetings, and moments of sisterhood."
        img="/gallery/RDSMeeting3.jpg"
      />

      {/* Album Filter Tabs */}
      <section className="bg-sand-50 border-b border-forest-950/10 sticky top-[72px] z-30 backdrop-blur-md bg-sand-50/95 py-4">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => setActiveAlbumIdx('all')}
              className={`rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeAlbumIdx === 'all'
                  ? 'bg-forest-950 text-sand-50 shadow-md'
                  : 'bg-white text-forest-900/70 hover:bg-forest-950/5 hover:text-forest-950 border border-forest-950/10'
              }`}
            >
              All Albums ({totalPhotosCount})
            </button>
            {GALLERY_ALBUMS.map((album, idx) => (
              <button
                key={idx}
                onClick={() => setActiveAlbumIdx(idx)}
                className={`rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeAlbumIdx === idx
                    ? 'bg-leaf-600 text-white shadow-md'
                    : 'bg-white text-forest-900/70 hover:bg-forest-950/5 hover:text-forest-950 border border-forest-950/10'
                }`}
              >
                {album.title.replace('City Pride Magazine ', '').replace('RDS ', '')} ({album.images.length})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Albums Display */}
      <div className="divide-y divide-forest-950/10">
        {displayedAlbums.map((album, albumIdx) => (
          <section
            key={album.title}
            className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20"
          >
            {/* Album Header */}
            <div className="mb-10 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <span className="inline-block rounded-full bg-leaf-600/15 text-leaf-600 text-xs font-bold px-3 py-1">
                  {album.date}
                </span>
                <span className="text-xs text-forest-900/50 font-medium">
                  {album.images.length} High-Resolution Photos
                </span>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl text-forest-950 mb-4 leading-tight">
                {album.title}
              </h2>
              <p className="text-forest-900/75 leading-relaxed text-sm sm:text-base">
                {album.description}
              </p>
            </div>

            {/* Clean Uniform Grid: 4 columns on desktop, 3 on tablet, 2 on small tablet, 1 on mobile */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
              {album.images.map((img, imgIdx) => (
                <button
                  key={imgIdx}
                  type="button"
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-forest-900/5 shadow-sm hover:shadow-xl transition-all duration-300 border border-forest-950/10 focus:outline-none focus:ring-2 focus:ring-leaf-600 cursor-pointer text-left"
                  onClick={() => openLightbox(album.images, imgIdx)}
                  aria-label={`View photo: ${img.alt}`}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                  />
                  {/* Subtle vignette border */}
                  <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl pointer-events-none" />

                  {/* Hover Overlay with smooth gradient & caption */}
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <p className="text-white text-xs font-medium line-clamp-2 leading-snug drop-shadow-sm">
                      {img.alt}
                    </p>
                    <span className="mt-1.5 text-[11px] font-semibold text-olive-300 inline-flex items-center gap-1.5 drop-shadow-sm">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
                      </svg>
                      Click to expand
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {/* Album Footer Stats */}
            <div className="mt-8 flex items-center justify-between border-t border-forest-950/10 pt-4 text-xs text-forest-900/60">
              <span>Album #{albumIdx + 1} of {displayedAlbums.length}</span>
              <span className="font-semibold text-leaf-600">Showing {album.images.length} photos</span>
            </div>
          </section>
        ))}
      </div>

      {/* CTA Section */}
      <section className="bg-forest-950 py-16 text-sand-50">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <p className="uppercase tracking-[0.2em] text-olive-400 text-xs font-semibold mb-3">
            Our Mission in Action
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-sand-50 mb-4">
            Every piece matters
          </h2>
          <p className="text-sand-100/80 leading-relaxed mb-8 max-w-2xl mx-auto">
            When we put all of our pieces together, the picture we are creating is beautiful: a survivor who is no longer simply surviving, but healing, restored, empowered, independent, and thriving.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/events"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-olive-500 px-7 py-3.5 text-sm font-semibold text-forest-950 hover:bg-olive-400 transition-colors shadow-md"
            >
              Upcoming Events
            </a>
            <a
              href="/about"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-sand-100/30 px-7 py-3.5 text-sm font-semibold text-sand-100 hover:bg-sand-100/10 transition-colors"
            >
              Learn About RDS
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <Lightbox
          images={lightboxImages}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </div>
  );
}
