'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { NAV_LINKS, RESOURCE_NAV_ITEMS } from '@/data/content';
import { useModal } from '@/components/ModalContext';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);
  const { openDonateModal } = useModal();

  const headerRef = useRef<HTMLElement>(null);
  const desktopDropdownRef = useRef<HTMLDivElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const openedByHoverAtRef = useRef(0);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
    setResourcesOpen(false);
  }

  useEffect(() => {
    if (!resourcesOpen && !menuOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setResourcesOpen(false);
        setMenuOpen(false);
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;

      if (headerRef.current && !headerRef.current.contains(target)) {
        setResourcesOpen(false);
        setMenuOpen(false);
        return;
      }

      if (
        resourcesOpen &&
        !mobileNavRef.current?.contains(target) &&
        !desktopDropdownRef.current?.contains(target)
      ) {
        setResourcesOpen(false);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [resourcesOpen, menuOpen]);

  const isResourcesActive =
    pathname.startsWith('/resources') || pathname === '/donate';

  return (
    <header ref={headerRef} className="sticky top-0 z-50 bg-forest-950/95 backdrop-blur border-b border-white/10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 flex items-center justify-between h-20">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => {
            setMenuOpen(false);
            setResourcesOpen(false);
          }}
        >
          <Image
            src="/logo/rds-logo.webp"
            alt="Restoration Diversion Services"
            width={200}
            height={100}
            className="h-14 w-auto object-contain"
            priority
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-3.5 xl:gap-6">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.to;
            return (
              <Link
                key={item.to}
                href={item.to}
                className={`text-[13px] xl:text-sm font-semibold tracking-wide whitespace-nowrap transition-colors ${
                  isActive
                    ? 'text-olive-400'
                    : 'text-sand-100/80 hover:text-sand-50'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Resources Dropdown */}
          <div
            ref={desktopDropdownRef}
            className="relative"
            onPointerEnter={(e) => {
              if (e.pointerType === 'mouse') {
                if (!resourcesOpen) openedByHoverAtRef.current = Date.now();
                setResourcesOpen(true);
              }
            }}
            onPointerLeave={(e) => {
              if (e.pointerType === 'mouse') {
                setResourcesOpen(false);
              }
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                setResourcesOpen(false);
              }
            }}
          >
            <button
              type="button"
              onClick={() => {
                if (resourcesOpen && Date.now() - openedByHoverAtRef.current < 400) {
                  return;
                }
                setResourcesOpen((v) => !v);
              }}
              aria-expanded={resourcesOpen}
              aria-haspopup="menu"
              className={`text-[13px] xl:text-sm font-semibold tracking-wide whitespace-nowrap transition-colors flex items-center gap-1 cursor-pointer ${
                isResourcesActive
                  ? 'text-olive-400'
                  : 'text-sand-100/80 hover:text-sand-50'
              }`}
            >
              Resources
              <svg
                className={`h-3.5 w-3.5 transition-transform ${resourcesOpen ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Dropdown Panel */}
            <div
              inert={!resourcesOpen || undefined}
              className={`absolute top-full left-1/2 -translate-x-1/2 pt-3 transition-all ${
                resourcesOpen
                  ? 'opacity-100 visible translate-y-0'
                  : 'opacity-0 invisible pointer-events-none -translate-y-1'
              }`}
            >
              <div
                role="menu"
                className="bg-forest-900 border border-white/10 rounded-2xl shadow-2xl p-2 min-w-[200px]"
              >
                {RESOURCE_NAV_ITEMS.map((sub) => {
                  const subActive = pathname === sub.to;
                  return (
                    <Link
                      key={sub.to}
                      href={sub.to}
                      role="menuitem"
                      onClick={() => setResourcesOpen(false)}
                      className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        subActive
                          ? 'text-olive-400 bg-white/5'
                          : 'text-sand-100/80 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {sub.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => openDonateModal()}
            className="rounded-full bg-clay-500 hover:bg-clay-600 text-white text-sm font-semibold px-5 py-2.5 transition-colors cursor-pointer"
          >
            Donate
          </button>
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          className="lg:hidden text-sand-50 p-2 cursor-pointer"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            {menuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
            ) : (
              <path d="M3 6h18M3 12h18M3 18h18" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <nav
          ref={mobileNavRef}
          className="lg:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto flex flex-col gap-1 px-5 pb-5 bg-forest-950"
        >
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.to;
            return (
              <Link
                key={item.to}
                href={item.to}
                onClick={() => setMenuOpen(false)}
                className={`py-2.5 text-base font-semibold border-b border-white/5 ${
                  isActive ? 'text-olive-400' : 'text-sand-100'
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Mobile Resources Group */}
          <button
            type="button"
            aria-expanded={resourcesOpen}
            onClick={() => setResourcesOpen((p) => !p)}
            className={`py-2.5 text-base font-semibold border-b border-white/5 flex items-center justify-between cursor-pointer ${
              isResourcesActive ? 'text-olive-400' : 'text-sand-100'
            }`}
          >
            Resources
            <svg
              className={`h-4 w-4 transition-transform ${resourcesOpen ? 'rotate-180' : ''}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.5}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {resourcesOpen && (
            <div className="pl-4 flex flex-col gap-1">
              {RESOURCE_NAV_ITEMS.map((sub) => {
                const subActive = pathname === sub.to;
                return (
                  <Link
                    key={sub.to}
                    href={sub.to}
                    onClick={() => {
                      setResourcesOpen(false);
                      setMenuOpen(false);
                    }}
                    className={`py-2 text-sm font-medium border-b border-white/5 ${
                      subActive ? 'text-olive-400' : 'text-sand-100/80'
                    }`}
                  >
                    {sub.label}
                  </Link>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              openDonateModal();
            }}
            className="mt-3 text-center rounded-full bg-clay-500 hover:bg-clay-600 text-white font-semibold px-5 py-2.5 cursor-pointer"
          >
            Donate
          </button>
        </nav>
      )}
    </header>
  );
}
