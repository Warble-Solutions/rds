'use client';

import React from 'react';
import Image from 'next/image';
import { PageHeader } from '@/components/PageHeader';
import { StatsBar } from '@/components/StatsBar';
import { PROGRAMS, PROGRAM_STATS } from '@/data/content';
import { DynamicIcon, ArrowRightIcon, CheckIcon } from '@/components/Icons';
import { useModal } from '@/components/ModalContext';

export function ProgramClient() {
  const { openContactModal, openDonateModal } = useModal();

  return (
    <div>
      {/* 1. Page Header */}
      <PageHeader
        eyebrow="Our Program"
        title="A complete path from crisis to independence"
        text="Every survivor's journey is different. That's why RDS offers seven interconnected programs, from an open door on the street to structured workshops and long-term stability."
        img="/images/dropin-center-exterior.jpg"
      />

      {/* 2. Stats Bar */}
      <StatsBar stats={PROGRAM_STATS} />

      {/* 3. Detailed Alternating Programs */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 space-y-24">
        {PROGRAMS.map((prog, idx) => {
          const isReversed = idx % 2 === 1;
          return (
            <div
              key={prog.title}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              <div
                className={`relative ${
                  isReversed ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                {/* Main Program Image */}
                <div className="relative rounded-3xl overflow-hidden shadow-xl h-80 w-full">
                  <Image
                    src={prog.img}
                    alt={prog.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-[center_20%]"
                  />
                </div>
                {/* Floating Icon */}
                <div className="absolute -top-6 left-6 z-10 h-14 w-14 rounded-2xl bg-leaf-600 text-white flex items-center justify-center shadow-xl">
                  <DynamicIcon name={prog.icon} className="h-7 w-7" />
                </div>
              </div>

              {/* Text & Points */}
              <div
                className={isReversed ? 'lg:order-1' : 'lg:order-2'}
              >
                <p className="text-leaf-600 text-xs font-semibold uppercase tracking-wider mb-2">
                  {prog.tag}
                </p>
                <h2 className="font-display text-3xl mb-4 text-forest-950">
                  {prog.title}
                </h2>
                <p className="text-forest-900/80 leading-relaxed mb-6">
                  {prog.text}
                </p>
                <div className="grid sm:grid-cols-2 gap-3 mb-6">
                  {prog.points.map((point) => (
                    <div
                      key={point}
                      className="flex items-center gap-2.5 text-sm text-forest-950/85"
                    >
                      <CheckIcon className="h-5 w-5 flex-shrink-0 text-leaf-600" />
                      {point}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => openContactModal(`Inquiry about ${prog.title}`)}
                  className="text-xs font-bold text-leaf-600 hover:text-forest-950 transition-colors inline-flex items-center gap-1 cursor-pointer"
                >
                  Ask about {prog.title} →
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* 4. Bottom CTA */}
      <section className="bg-forest-950 text-sand-50 py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl mb-5">
            Need help right now? Reach out any time.
          </h2>
          <p className="text-sand-100/85 leading-relaxed mb-8">
            Our Drop-In Center is open, and our team is ready to listen. Free, confidential, no referral required.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => openContactModal('Drop-In Center Support')}
              className="inline-flex items-center gap-2 rounded-full bg-clay-500 hover:bg-clay-600 text-white font-semibold px-8 py-3.5 transition-colors cursor-pointer shadow-md"
            >
              Contact the Drop-In Center <ArrowRightIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => openDonateModal()}
              className="inline-block rounded-full border border-sand-50/30 hover:border-sand-50/60 font-semibold px-8 py-3.5 transition-colors cursor-pointer"
            >
              Support Our Programs
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
