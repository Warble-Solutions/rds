'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import Image from 'next/image';
import { PageHeader } from '@/components/PageHeader';
import { StatsBar } from '@/components/StatsBar';
import {
  EVENT_STATS,
  FEATURED_EVENT,
  UPCOMING_EVENTS,
  WAYS_WE_GATHER,
  PAST_EVENTS,
  GALLERY_ALBUMS,
  type GalleryImage,
} from '@/data/content';
import {
  DynamicIcon,
  PinIcon,
  MailIcon,
  CloseIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from '@/components/Icons';
import { lockBodyScroll, useFocusTrap } from '@/components/useFocusTrap';
import { useModal } from '@/components/ModalContext';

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
  const lightboxRef = useRef<HTMLDivElement>(null);

  useFocusTrap(lightboxRef, true);

  useEffect(() => {
    const releaseScroll = lockBodyScroll();
    return releaseScroll;
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handler);
    return () => {
      window.removeEventListener('keydown', handler);
    };
  }, [onClose, onPrev, onNext]);

  const img = images[index];

  return (
    <div
      ref={lightboxRef}
      role="dialog"
      aria-modal="true"
      aria-label="Photo lightbox"
      tabIndex={-1}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-8"
      onClick={onClose}
    >
      <button
        type="button"
        className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
        onClick={onClose}
        aria-label="Close lightbox"
      >
        <CloseIcon className="h-6 w-6" />
      </button>

      <button
        type="button"
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous image"
      >
        <ChevronLeftIcon className="h-6 w-6" />
      </button>

      <button
        type="button"
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
      >
        <ChevronRightIcon className="h-6 w-6" />
      </button>

      <div
        className="relative max-h-[88vh] max-w-[92vw] flex flex-col items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        <Image
          src={img.src}
          alt={img.alt}
          width={1600}
          height={1200}
          sizes="90vw"
          className="max-h-[78vh] w-auto h-auto max-w-[90vw] object-contain rounded-xl shadow-2xl"
        />
        {img.alt && (
          <p className="mt-3 text-center text-sm font-medium text-white/85 max-w-2xl px-4">
            {img.alt}
          </p>
        )}
      </div>

      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full bg-white/10 px-4 py-1.5 text-white/85 text-xs font-semibold tracking-wide backdrop-blur-sm">
        {index + 1} / {images.length}
      </div>
    </div>
  );
}

export function EventsClient() {
  const { openRsvpModal, openContactModal, openPastEventModal } = useModal();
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
      {/* 1. Header */}
      <PageHeader
        eyebrow="Events & Photo Gallery"
        title="Community, action, and shared milestones"
        text="RDS brings task forces, partners, graduates, and neighbors together to build a coordinated response to human trafficking and celebrate every step forward."
        img="/gallery/rds-proud-bird-cover.jpg"
        imgPosition="center 25%"
      />

      {/* 2. Stats Bar */}
      <StatsBar stats={EVENT_STATS} />

      {/* 3. Featured Event */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
          <p
            className="uppercase tracking-[0.15em] text-leaf-600 text-xs font-semibold"
            data-reveal="true"
          >
            Featured Event
          </p>
          <a
            href="#gallery"
            className="text-xs font-bold text-leaf-600 hover:text-forest-950 transition-colors"
          >
            Jump to Photo Gallery ({totalPhotosCount} Photos) ↓
          </a>
        </div>
        <div
          className="grid lg:grid-cols-2 gap-12 items-center bg-sand-100 rounded-3xl p-6 sm:p-10"
          data-reveal="true"
        >
          <div className="relative rounded-2xl overflow-hidden shadow-lg h-80 w-full">
            <Image
              src={FEATURED_EVENT.img}
              alt={FEATURED_EVENT.title}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[center_20%]"
            />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="inline-block rounded-full bg-leaf-600 text-white text-xs font-semibold px-4 py-1.5">
                {FEATURED_EVENT.type}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-forest-900/70">
                <PinIcon className="h-4 w-4" /> {FEATURED_EVENT.place}
              </span>
            </div>
            <p className="text-clay-600 font-semibold text-sm mb-2">
              {FEATURED_EVENT.schedule}
            </p>
            <h2 className="font-display text-3xl mb-4 text-forest-950">
              {FEATURED_EVENT.title}
            </h2>
            <p className="text-forest-900/80 leading-relaxed mb-7">
              {FEATURED_EVENT.text}
            </p>
            <button
              type="button"
              onClick={() =>
                openRsvpModal({
                  title: FEATURED_EVENT.title,
                  date: FEATURED_EVENT.schedule,
                  place: FEATURED_EVENT.place,
                })
              }
              className="inline-flex items-center gap-2 rounded-full bg-clay-500 hover:bg-clay-600 text-white font-semibold px-7 py-3.5 transition-colors cursor-pointer shadow-md"
            >
              <MailIcon className="h-4 w-4" /> Inquire &amp; Connect with CHTTF
            </button>
          </div>
        </div>
      </section>

      {/* 4. Upcoming Events */}
      <section className="bg-sand-100 py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14" data-reveal="true">
            <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-4">
              Community Calendar
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
              Ongoing &amp; upcoming gatherings
            </h2>
          </div>
          <div className="space-y-4">
            {UPCOMING_EVENTS.map((event) => (
              <div
                key={event.title}
                data-reveal="true"
                className="group bg-white rounded-2xl p-5 sm:p-6 shadow-sm hover:shadow-lg transition-all flex flex-col sm:flex-row gap-5 sm:items-center"
              >
                <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-forest-950 text-white flex flex-col items-center justify-center">
                  <span className="font-display text-xs font-bold leading-none tracking-wider text-sand-50">
                    {event.day}
                  </span>
                  <span className="text-[10px] tracking-widest text-olive-400 mt-1 font-semibold">
                    {event.mon}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-leaf-600 bg-leaf-600/10 rounded-full px-3 py-1">
                      <DynamicIcon name={event.icon} className="h-3.5 w-3.5" />
                      {event.type}
                    </span>
                    <span className="text-xs text-forest-900/70">
                      {event.time} · {event.place}
                    </span>
                  </div>
                  <h3 className="font-display text-lg text-forest-950">
                    {event.title}
                  </h3>
                  <p className="text-sm text-forest-900/70 leading-relaxed mt-1">
                    {event.text}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    openRsvpModal({
                      title: event.title,
                      date: event.schedule,
                      time: event.time,
                      place: event.place,
                    })
                  }
                  className="flex-shrink-0 self-start sm:self-center rounded-full border border-forest-950/15 hover:border-leaf-600 hover:bg-leaf-600 hover:text-white text-forest-950 text-sm font-semibold px-6 py-2.5 transition-all cursor-pointer shadow-sm"
                >
                  Connect / RSVP
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Ways We Gather */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14" data-reveal="true">
          <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-4">
            What to Expect
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
            Ways we gather
          </h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-6">
          {WAYS_WE_GATHER.map((way, idx) => (
            <div
              key={way.title}
              data-reveal={String(idx + 1)}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-forest-950/5"
            >
              <span className="inline-flex h-12 w-12 rounded-xl bg-leaf-600/10 text-leaf-600 items-center justify-center mb-4">
                <DynamicIcon name={way.icon} className="h-6 w-6" />
              </span>
              <h3 className="font-display text-lg mb-3 text-forest-950">
                {way.title}
              </h3>
              <p className="text-sm text-forest-900/70 leading-relaxed">
                {way.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Past Events Highlights */}
      <section className="bg-sand-100 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14" data-reveal="true">
            <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-4">
              Looking Back
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
              Past events &amp; graduations
            </h2>
            <p className="text-sm text-forest-900/70 mt-2">
              Select any event card to view highlights and details
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PAST_EVENTS.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                data-reveal={String((idx % 3) + 1)}
                onClick={() => openPastEventModal(item)}
                className="group rounded-2xl overflow-hidden relative shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer text-left h-64 w-full"
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/95 via-forest-950/30 to-transparent" />
                <span className="absolute top-3 left-3 rounded-full bg-white/90 text-forest-950 text-[10px] font-bold px-3 py-1">
                  {item.tag}
                </span>
                <div className="absolute bottom-0 inset-x-0 p-5">
                  <p className="text-olive-400 text-xs font-semibold mb-1">
                    {item.date}
                  </p>
                  <h3 className="font-display text-white text-lg leading-snug">
                    {item.title}
                  </h3>
                  <span className="text-sand-100/85 text-xs inline-flex items-center gap-1 mt-2 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    View Details →
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Unified Photo Gallery */}
      <div id="gallery" className="scroll-mt-20 border-t border-forest-950/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 pt-20 pb-10 text-center">
          <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-3">
            Photo Gallery
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-forest-950 mb-4">
            Together, we complete the picture
          </h2>
          <p className="text-forest-900/75 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            A visual record of our graduation celebrations, awards galas, task force meetings, and moments of sisterhood in Compton.
          </p>
        </div>

        {/* Sticky Album Filter Tabs */}
        <div className="border-y border-forest-950/10 sticky top-20 z-30 backdrop-blur-md bg-sand-50/95 py-4">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
              <button
                type="button"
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
                  key={album.title}
                  type="button"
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
        </div>

        {/* Albums Display */}
        <div className="divide-y divide-forest-950/10">
          {displayedAlbums.map((album, albumIdx) => (
            <section
              key={album.title}
              className="mx-auto max-w-7xl px-5 sm:px-8 py-16 sm:py-20"
            >
              <div className="mb-10 max-w-3xl">
                <div className="flex flex-wrap items-center gap-3 mb-3">
                  <span className="inline-block rounded-full bg-leaf-600/15 text-leaf-600 text-xs font-bold px-3 py-1">
                    {album.date}
                  </span>
                  <span className="text-xs text-forest-900/70 font-medium">
                    {album.images.length} Photos
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl text-forest-950 mb-4 leading-tight">
                  {album.title}
                </h3>
                <p className="text-forest-900/75 leading-relaxed text-sm sm:text-base">
                  {album.description}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
                {album.images.map((img, imgIdx) => (
                  <button
                    key={img.src}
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
                      style={{ objectPosition: img.focus ?? 'center 18%' }}
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 ring-1 ring-inset ring-black/5 rounded-2xl pointer-events-none" />

                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950/85 via-forest-950/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                      <p className="text-white text-xs font-medium line-clamp-2 leading-snug drop-shadow-sm">
                        {img.alt}
                      </p>
                      <span className="mt-1.5 text-[11px] font-semibold text-olive-300 inline-flex items-center gap-1.5 drop-shadow-sm">
                        Click to expand
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-forest-950/10 pt-4 text-xs text-forest-900/70">
                <span>Album #{albumIdx + 1} of {displayedAlbums.length}</span>
                <span className="font-semibold text-leaf-600">Showing {album.images.length} photos</span>
              </div>
            </section>
          ))}
        </div>
      </div>

      {/* 8. Event Collaboration CTA */}
      <section className="bg-leaf-600 text-white py-16">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <h2 className="font-display text-3xl mb-5">Have an event to share?</h2>
          <p className="text-white/90 leading-relaxed mb-8">
            If your organization is planning a collaboration around anti-trafficking work in Compton, we&apos;d love to hear from you.
          </p>
          <button
            type="button"
            onClick={() => openContactModal('Community Event Collaboration')}
            className="inline-block rounded-full bg-white text-forest-950 font-semibold px-8 py-3.5 hover:bg-sand-100 transition-colors shadow-lg cursor-pointer"
          >
            Contact Us
          </button>
        </div>
      </section>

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
