'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { lockBodyScroll, useFocusTrap } from '@/components/useFocusTrap';

interface NewsletterViewerProps {
  title: string;
  pages: string[];
  pdfUrl: string;
  onClose: () => void;
}

/**
 * Full-screen, page-by-page reader for newsletter issues.
 * Keyboard: ← / → to turn pages, Esc to close.
 */
export function NewsletterViewer({ title, pages, pdfUrl, onClose }: NewsletterViewerProps) {
  const [page, setPage] = useState(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const total = pages.length;

  useFocusTrap(dialogRef, true);

  const prev = useCallback(() => setPage((p) => Math.max(0, p - 1)), []);
  const next = useCallback(() => setPage((p) => Math.min(total - 1, p + 1)), [total]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') prev();
      else if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    const unlockScroll = lockBodyScroll();
    return () => {
      window.removeEventListener('keydown', onKey);
      unlockScroll();
    };
  }, [onClose, prev, next]);

  // Preload the neighbouring pages so turning feels instant.
  useEffect(() => {
    [page - 1, page + 1].forEach((i) => {
      if (i >= 0 && i < total) {
        const img = new Image();
        img.src = pages[i];
      }
    });
  }, [page, pages, total]);

  return (
    <div
      ref={dialogRef}
      tabIndex={-1}
      className="fixed inset-0 z-[100] bg-forest-950/95 backdrop-blur-sm flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`${title}, page ${page + 1} of ${total}`}
    >
      {/* Top bar */}
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3 text-sand-50 border-b border-sand-50/10">
        <div className="min-w-0">
          <p className="font-display text-base sm:text-lg truncate">{title}</p>
          <p className="text-xs text-sand-100/75">
            Page {page + 1} of {total}
          </p>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <a
            href={pdfUrl}
            download
            className="rounded-full bg-leaf-600 hover:bg-forest-800 text-white text-xs font-semibold px-4 py-2 transition-colors"
          >
            Download PDF
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close newsletter"
            className="h-9 w-9 rounded-full border border-sand-50/25 hover:border-sand-50/60 flex items-center justify-center cursor-pointer"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Page */}
      <div className="relative flex-1 min-h-0 flex items-center justify-center px-2 sm:px-20 py-3 sm:py-4">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          key={pages[page]}
          src={pages[page]}
          alt={`${title}, page ${page + 1}`}
          className="max-h-full max-w-full object-contain rounded-md shadow-2xl bg-white"
        />

        <button
          type="button"
          onClick={prev}
          disabled={page === 0}
          aria-label="Previous page"
          className="hidden sm:flex absolute left-5 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-forest-950/75 hover:bg-forest-900 border border-sand-50/25 backdrop-blur-sm text-sand-50 items-center justify-center disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer transition-colors"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          type="button"
          onClick={next}
          disabled={page === total - 1}
          aria-label="Next page"
          className="hidden sm:flex absolute right-5 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full bg-forest-950/75 hover:bg-forest-900 border border-sand-50/25 backdrop-blur-sm text-sand-50 items-center justify-center disabled:opacity-25 disabled:cursor-not-allowed cursor-pointer transition-colors"
        >
          <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Mobile Prev/Next Bar (avoids overlapping page text on small screens) */}
      <div className="flex sm:hidden items-center justify-between px-4 py-2 border-t border-sand-50/10 text-sand-50 text-xs font-semibold">
        <button
          type="button"
          onClick={prev}
          disabled={page === 0}
          className="rounded-full border border-sand-50/25 px-3.5 py-1.5 disabled:opacity-30 cursor-pointer"
        >
          ← Prev
        </button>
        <span className="text-sand-100/75">
          Page {page + 1} / {total}
        </span>
        <button
          type="button"
          onClick={next}
          disabled={page === total - 1}
          className="rounded-full border border-sand-50/25 px-3.5 py-1.5 disabled:opacity-30 cursor-pointer"
        >
          Next →
        </button>
      </div>

      {/* Thumbnails */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar px-4 sm:px-6 py-3 border-t border-sand-50/10 justify-start sm:justify-center">
        {pages.map((src, i) => (
          <button
            key={src}
            type="button"
            onClick={() => setPage(i)}
            aria-label={`Go to page ${i + 1}`}
            aria-current={i === page ? 'page' : undefined}
            className={`flex-shrink-0 w-12 sm:w-14 aspect-[3/4] rounded overflow-hidden border-2 transition-all cursor-pointer ${
              i === page ? 'border-leaf-600 opacity-100' : 'border-transparent opacity-50 hover:opacity-90'
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="" loading="lazy" className="w-full h-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
