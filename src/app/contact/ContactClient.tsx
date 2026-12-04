'use client';

import React from 'react';
import { PageHeader } from '@/components/PageHeader';
import {
  PinIcon,
  MailIcon,
  PhoneIcon,
  ArrowRightIcon,
  InstagramIcon,
  FacebookIcon,
} from '@/components/Icons';
import { FAQItem } from '@/components/FAQItem';
import { ConfidentialContactForm } from '@/components/ConfidentialContactForm';
import { useModal } from '@/components/ModalContext';
import { CONTACT_FAQS, SITE_CONTACT } from '@/data/content';

export function ContactClient() {
  const { openDonateModal, openVolunteerModal } = useModal();

  return (
    <div>
      {/* 1. Header */}
      <PageHeader
        eyebrow="Contact Us"
        title="We're here for you, day or night"
        text="Whether you need emergency shelter, want to visit our Drop-In Center, volunteer your time, or collaborate as a community partner, every conversation is handled with care and 100% confidentiality."
        img="/gallery/RDSMeeting3.jpg"
      />

      {/* 2. Emergency 24/7 Helpline Banner */}
      <section className="bg-clay-600 text-white py-7 sm:py-8 px-5 sm:px-8 border-b border-white/10">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-4 text-center md:text-left">
            <span className="hidden sm:flex h-12 w-12 rounded-full bg-white/20 items-center justify-center flex-shrink-0">
              <PhoneIcon className="h-6 w-6 text-white" />
            </span>
            <div>
              <p className="text-xs uppercase tracking-widest font-bold text-white">
                24/7 Confidential Crisis Line
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold">
                In crisis or need emergency help right now?
              </h2>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <a
              href={SITE_CONTACT.helplineHref}
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-sand-100 text-forest-950 font-bold px-7 py-3 transition-colors text-base shadow-lg"
            >
              <PhoneIcon className="h-5 w-5 text-clay-600" />
              {SITE_CONTACT.helplineDisplay}
            </a>
            <span className="text-xs text-white font-medium">
              Free · Confidential · 24/7
            </span>
          </div>
        </div>
      </section>

      {/* 3. Three Contact Channels Cards */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 pt-12 sm:pt-16 pb-4">
        <div className="grid md:grid-cols-3 gap-6">
          {/* Card 1: 24/7 Phone & Office */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-forest-950/5 hover:-translate-y-1 transition-all">
            <div className="h-14 w-14 rounded-2xl bg-leaf-600/10 text-leaf-600 flex items-center justify-center mb-6">
              <PhoneIcon className="h-7 w-7" />
            </div>
            <p className="text-xs font-bold text-leaf-600 uppercase tracking-wider mb-1">
              Call or Text Anytime
            </p>
            <h3 className="font-display text-2xl text-forest-950 mb-2">
              24/7 Helpline
            </h3>
            <p className="text-sm text-forest-900/75 leading-relaxed mb-5">
              Immediate crisis response, confidential shelter navigation, and emergency support.
            </p>
            <a
              href={SITE_CONTACT.helplineHref}
              className="font-display text-xl font-bold text-forest-950 hover:text-leaf-600 transition-colors block"
            >
              {SITE_CONTACT.helplineDisplay}
            </a>
            <span className="text-xs text-forest-900/70 mt-1 block">
              Free · Confidential · 24/7
            </span>
            <div className="mt-3 pt-3 border-t border-forest-950/10 text-xs text-forest-900/75">
              Office:{' '}
              <a
                href={SITE_CONTACT.officeHref}
                className="font-semibold text-forest-950 hover:text-leaf-600 underline transition-colors"
              >
                {SITE_CONTACT.officeDisplay}
              </a>
            </div>
          </div>

          {/* Card 2: Drop-In Center */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-forest-950/5 hover:-translate-y-1 transition-all">
            <div className="h-14 w-14 rounded-2xl bg-olive-400/15 text-olive-600 flex items-center justify-center mb-6">
              <PinIcon className="h-7 w-7" />
            </div>
            <p className="text-xs font-bold text-olive-600 uppercase tracking-wider mb-1">
              Visit In Person
            </p>
            <h3 className="font-display text-2xl text-forest-950 mb-2">
              Drop-In Center
            </h3>
            <p className="text-sm text-forest-900/75 leading-relaxed mb-6">
              {SITE_CONTACT.fullAddress}. Safe walk-in refuge, hot meals, and clothing.
            </p>
            <p className="font-semibold text-sm text-forest-950">
              {SITE_CONTACT.hoursShort}
            </p>
            <span className="text-xs text-forest-900/70 mt-1 block">
              No referral or appointment needed
            </span>
          </div>

          {/* Card 3: Email & Direct */}
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-forest-950/5 hover:-translate-y-1 transition-all">
            <div className="h-14 w-14 rounded-2xl bg-clay-500/10 text-clay-600 flex items-center justify-center mb-6">
              <MailIcon className="h-7 w-7" />
            </div>
            <p className="text-xs font-bold text-clay-600 uppercase tracking-wider mb-1">
              General &amp; Programs
            </p>
            <h3 className="font-display text-2xl text-forest-950 mb-2">
              Send an Email
            </h3>
            <p className="text-sm text-forest-900/75 leading-relaxed mb-6">
              For general questions, court diversion records, partnerships, or media inquiries.
            </p>
            <a
              href={SITE_CONTACT.emailHref}
              className="font-semibold text-forest-950 hover:text-leaf-600 transition-colors text-sm break-all block"
            >
              {SITE_CONTACT.email}
            </a>
            <span className="text-xs text-forest-900/70 mt-1 block">
              Responded within 1 business day
            </span>
          </div>
        </div>
      </section>

      {/* 4. Contact Form & Context Section */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="grid lg:grid-cols-12 gap-14 items-start">
          {/* Left Column: Context & Quick Actions (5 cols) */}
          <div className="lg:col-span-5 space-y-8" data-reveal="true">
            <div>
              <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-3">
                Send a Message
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-forest-950 mb-5">
                Every conversation begins with respect and privacy.
              </h2>
              <p className="text-forest-900/80 leading-relaxed mb-4">
                Whether you are reaching out for yourself, on behalf of a loved one, or representing a partnering organization, our staff handles every contact with trauma-informed sensitivity.
              </p>
              <p className="text-forest-900/80 leading-relaxed">
                If you prefer not to share certain contact details, feel free to share whatever you are comfortable with. Your safety is our primary focus.
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="bg-sand-100 rounded-3xl p-6 sm:p-8 space-y-4 border border-forest-950/5">
              <h3 className="font-display text-lg text-forest-950">
                Looking for another way to connect?
              </h3>
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => openVolunteerModal()}
                  className="w-full py-3 px-5 rounded-2xl bg-white hover:bg-forest-950 hover:text-white text-forest-950 text-sm font-semibold transition-all shadow-sm flex items-center justify-between cursor-pointer group"
                >
                  <span>Apply to Volunteer at the Center</span>
                  <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  type="button"
                  onClick={() => openDonateModal()}
                  className="w-full py-3 px-5 rounded-2xl bg-white hover:bg-forest-950 hover:text-white text-forest-950 text-sm font-semibold transition-all shadow-sm flex items-center justify-between cursor-pointer group"
                >
                  <span>Make a Tax-Deductible Donation</span>
                  <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>

            {/* Social links */}
            <div className="pt-2">
              <p className="text-xs uppercase tracking-wider font-semibold text-forest-900/70 mb-3">
                Follow RDS on Social Media
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={SITE_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-sand-100 hover:bg-sand-200 text-forest-950 text-xs font-semibold px-4 py-2 transition-colors"
                >
                  <InstagramIcon className="h-4 w-4" />
                  {SITE_CONTACT.instagramHandle}
                </a>
                {SITE_CONTACT.facebookUrl && (
                  <a
                    href={SITE_CONTACT.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-sand-100 hover:bg-sand-200 text-forest-950 text-xs font-semibold px-4 py-2 transition-colors"
                  >
                    <FacebookIcon className="h-4 w-4" />
                    {SITE_CONTACT.facebookLabel}
                  </a>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form (7 cols) */}
          <div className="lg:col-span-7" data-reveal="2">
            <ConfidentialContactForm variant="full" />
          </div>
        </div>
      </section>

      {/* 5. Location & Drop-In Center Walk-In Details */}
      <section className="bg-sand-100 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14" data-reveal="true">
            <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-3">
              Visit Our Center
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
              Located on Long Beach Boulevard
            </h2>
            <p className="text-sm text-forest-900/70 mt-3">
              Intentionally situated along &quot;The Blade&quot; in Compton so women never have to navigate an unfamiliar system before receiving care.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 items-stretch">
            {/* Map / Directions Card */}
            <div className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-forest-950/5 flex flex-col justify-between" data-reveal="true">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-10 w-10 rounded-xl bg-leaf-600/10 text-leaf-600 flex items-center justify-center flex-shrink-0">
                    <PinIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl text-forest-950">
                      RDS Drop-In Center
                    </h3>
                    <p className="text-xs text-forest-900/70">Compton, California</p>
                  </div>
                </div>

                <div className="space-y-3.5 text-sm text-forest-900/80 mb-6 leading-relaxed">
                  <p>
                    <strong className="text-forest-950">Address:</strong> {SITE_CONTACT.fullAddress}
                  </p>
                  <p>
                    <strong className="text-forest-950">Hours of Operation:</strong> {SITE_CONTACT.hoursLong}
                  </p>
                  <p>
                    <strong className="text-forest-950">Office Phone:</strong>{' '}
                    <a href={SITE_CONTACT.officeHref} className="hover:text-leaf-600 underline transition-colors">
                      {SITE_CONTACT.officeDisplay}
                    </a>{' '}
                    · <strong className="text-forest-950">24/7 Helpline:</strong>{' '}
                    <a href={SITE_CONTACT.helplineHref} className="hover:text-leaf-600 underline transition-colors">
                      {SITE_CONTACT.helplineDisplay}
                    </a>
                  </p>
                  <p>
                    <strong className="text-forest-950">Public Transit:</strong> Walking distance from Metro A Line (Compton Station). Served directly by Long Beach Transit Route 51 &amp; Metro Local bus lines.
                  </p>
                  <p>
                    <strong className="text-forest-950">Accessibility:</strong> Fully wheelchair accessible. Street parking and transit access available.
                  </p>
                </div>
              </div>

              <div className="pt-6 border-t border-forest-950/10 flex flex-wrap gap-4">
                <a
                  href={SITE_CONTACT.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-forest-950 hover:bg-forest-900 text-white text-xs font-semibold px-6 py-3 transition-colors"
                >
                  <PinIcon className="h-4 w-4" /> Open in Google Maps ↗
                </a>
                <a
                  href={SITE_CONTACT.officeHref}
                  className="inline-flex items-center gap-2 rounded-full border border-forest-950/20 hover:bg-sand-50 text-forest-950 text-xs font-semibold px-6 py-3 transition-colors"
                >
                  <PhoneIcon className="h-4 w-4" /> Call Office for Directions
                </a>
              </div>
            </div>

            {/* Drop-In Center Amenities */}
            <div className="bg-forest-950 text-sand-50 rounded-3xl p-8 sm:p-10 shadow-sm flex flex-col justify-between" data-reveal="2">
              <div>
                <p className="uppercase tracking-[0.2em] text-olive-400 text-xs font-semibold mb-3">
                  Walk-In Amenities
                </p>
                <h3 className="font-display text-2xl sm:text-3xl text-white mb-4">
                  What you will find when you walk in
                </h3>
                <p className="text-sand-100/75 text-sm leading-relaxed mb-6">
                  Every survivor who walks through our doors is welcomed with warmth and dignity. No questions asked.
                </p>

                <div className="grid sm:grid-cols-2 gap-3.5 mb-8">
                  {[
                    'Hot, nutritious meals & snacks',
                    'Fresh clothing & shoes closet',
                    'Private shower & hygiene supplies',
                    'Safe Haven rest & quiet room',
                    'Emergency hotel & lodging placement',
                    'Confidential trauma counselors',
                    'Computer, phone & internet access',
                    'Compton College enrollment support',
                  ].map((amenity) => (
                    <div key={amenity} className="flex items-center gap-2.5 text-xs text-sand-100/90">
                      <span className="h-2 w-2 rounded-full bg-olive-400 flex-shrink-0" />
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-xs text-sand-100/75">
                <span className="font-semibold text-olive-400 block mb-1">
                  &ldquo;I Am My Sister&apos;s Keeper&rdquo;
                </span>
                We believe community and sisterhood are the most powerful forces for healing and transformation.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ Section */}
      <section className="mx-auto max-w-3xl px-5 sm:px-8 py-20">
        <div className="text-center mb-12" data-reveal="true">
          <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-3">
            Questions &amp; Answers
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-4" data-reveal="2">
          {CONTACT_FAQS.map((faq: { q: string; a: string }) => (
            <FAQItem key={faq.q} q={faq.q} a={faq.a} />
          ))}
        </div>
      </section>
    </div>
  );
}
