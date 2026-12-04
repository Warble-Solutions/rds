'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PinIcon, MailIcon, PhoneIcon, InstagramIcon, FacebookIcon } from './Icons';
import { NAV_LINKS, RESOURCE_NAV_ITEMS, SITE_CONTACT } from '@/data/content';
import { useModal } from '@/components/ModalContext';
import { NewsletterForm } from './NewsletterForm';

export function Footer() {
  const { openDonateModal } = useModal();

  return (
    <footer className="bg-forest-950 text-sand-50 border-t border-white/10 mt-auto">
      {/* Newsletter Banner */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-12 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="text-center lg:text-left">
            <h2 className="font-display text-2xl text-sand-50 mb-1">
              Stay connected to the mission
            </h2>
            <p className="text-sm text-sand-100/75">
              Updates on events, programs, and ways to stand with survivors in Compton. No spam, ever.
            </p>
          </div>
          <NewsletterForm variant="dark" />
        </div>
      </div>

      {/* Links Grid */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 py-14 grid gap-10 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12">
        {/* Col 1: About & Instagram */}
        <div className="lg:col-span-3">
          <div className="flex items-center gap-3 mb-4">
            <Image
              src="/logo/rds-logo.webp"
              alt={SITE_CONTACT.orgName}
              width={91}
              height={48}
              className="h-12 w-[91px] object-contain"
            />
          </div>
          <p className="text-sm text-sand-100/75 leading-relaxed mb-5">
            {SITE_CONTACT.orgName} has been helping survivors of human trafficking in Compton, CA find safety, support, and a new beginning since 2009.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SITE_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Follow RDS on Instagram (${SITE_CONTACT.instagramHandle})`}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-semibold text-sand-50 transition-colors"
            >
              <InstagramIcon className="h-4 w-4 text-olive-400" />
              <span>{SITE_CONTACT.instagramHandle}</span>
            </a>
            {SITE_CONTACT.facebookUrl && (
              <a
                href={SITE_CONTACT.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow RDS on Facebook"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-semibold text-sand-50 transition-colors"
              >
                <FacebookIcon className="h-4 w-4 text-olive-400" />
                <span>{SITE_CONTACT.facebookLabel}</span>
              </a>
            )}
          </div>
        </div>

        {/* Col 2: Explore */}
        <div className="lg:col-span-2">
          <h3 className="font-display text-base mb-4 text-olive-400">Explore</h3>
          <ul className="space-y-2.5 text-sm text-sand-100/80">
            {NAV_LINKS.map((link) => (
              <li key={link.to}>
                <Link href={link.to} className="hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Resources & Community */}
        <div className="lg:col-span-2">
          <h3 className="font-display text-base mb-4 text-olive-400">Resources</h3>
          <ul className="space-y-2.5 text-sm text-sand-100/80">
            {RESOURCE_NAV_ITEMS.map((link) => (
              <li key={link.to}>
                <Link href={link.to} className="hover:text-white transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Get Help */}
        <div className="lg:col-span-3">
          <h3 className="font-display text-base mb-4 text-olive-400">Get Help</h3>
          <ul className="space-y-3.5 text-sm text-sand-100/80">
            <li className="flex items-start gap-2.5">
              <PinIcon className="h-4 w-4 mt-0.5 text-olive-400 flex-shrink-0" />
              <div>
                <a
                  href={SITE_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white hover:underline transition-colors block"
                >
                  Drop-In Center · {SITE_CONTACT.fullAddress}
                </a>
                <span className="text-xs text-sand-100/70 block mt-0.5">
                  {SITE_CONTACT.hoursShort}
                </span>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <PhoneIcon className="h-4 w-4 mt-0.5 text-olive-400 flex-shrink-0" />
              <div className="space-y-1">
                <a href={SITE_CONTACT.helplineHref} className="hover:text-white hover:underline block">
                  24/7 Helpline: {SITE_CONTACT.helplineDisplay}
                </a>
                <a href={SITE_CONTACT.officeHref} className="hover:text-white hover:underline block text-sand-100/75">
                  Office: {SITE_CONTACT.officeDisplay}
                </a>
              </div>
            </li>
            <li className="flex items-start gap-2.5">
              <MailIcon className="h-4 w-4 mt-0.5 text-olive-400 flex-shrink-0" />
              <a href={SITE_CONTACT.emailHref} className="hover:text-white hover:underline break-all">
                {SITE_CONTACT.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Col 5: Make a Difference */}
        <div className="lg:col-span-2">
          <h3 className="font-display text-base mb-4 text-olive-400">Make a Difference</h3>
          <p className="text-sm text-sand-100/75 mb-4 leading-relaxed">
            Your gift funds emergency shelter, counseling, education, and job readiness for survivors.
          </p>
          <button
            type="button"
            onClick={() => openDonateModal()}
            className="inline-block rounded-full bg-clay-500 hover:bg-clay-600 text-white text-sm font-semibold px-6 py-3 transition-colors cursor-pointer"
          >
            Donate Now
          </button>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-white/10 py-5 px-5 text-center text-xs text-sand-100/70">
        © {new Date().getFullYear()} {SITE_CONTACT.orgName}. All rights reserved. · I Am My Sister&apos;s Keeper
      </div>
    </footer>
  );
}
