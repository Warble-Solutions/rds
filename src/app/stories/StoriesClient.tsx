'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { PageHeader } from '@/components/PageHeader';
import { StatsBar } from '@/components/StatsBar';
import {
  STORY_STATS,
  FEATURED_STORY,
  SURVIVOR_STORIES,
  BEHIND_STORY_STEPS,
  SITE_CONTACT,
  type SurvivorStory,
} from '@/data/content';
import { DynamicIcon, ArrowRightIcon, CheckIcon, QuoteIcon } from '@/components/Icons';
import { useModal } from '@/components/ModalContext';

function StoryCard({ story }: { story: SurvivorStory }) {
  const [expanded, setExpanded] = useState(false);
  const [first, ...rest] = story.paragraphs;
  const contentId = `${story.id.replace(/\s+/g, '-').toLowerCase()}-content`;

  return (
    <article
      className="bg-white rounded-3xl p-8 sm:p-10 shadow-sm border border-forest-950/10"
      data-reveal="true"
    >
      <p className="uppercase tracking-[0.15em] text-leaf-600 text-xs font-semibold mb-3">
        {story.id}
      </p>
      <h3 className="font-display text-2xl sm:text-3xl text-forest-950 leading-snug italic mb-6">
        &ldquo;{story.quote}&rdquo;
      </h3>
      <div id={contentId} className="space-y-4 text-forest-900/80 leading-relaxed">
        <p>{first}</p>
        {expanded && rest.map((paragraph, idx) => <p key={idx}>{paragraph}</p>)}
      </div>
      {rest.length > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          aria-controls={contentId}
          className="mt-6 text-sm font-semibold text-leaf-600 hover:text-forest-950 inline-flex items-center gap-1 cursor-pointer"
        >
          {expanded ? 'Show less' : 'Read her full story'}
          <ArrowRightIcon className={`h-4 w-4 transition-transform ${expanded ? '-rotate-90' : 'rotate-90'}`} />
        </button>
      )}
    </article>
  );
}

export function StoriesClient() {
  const { openContactModal, openDonateModal } = useModal();

  return (
    <div>
      {/* 1. Header */}
      <PageHeader
        eyebrow="Survivors' Stories"
        title="Voices of resilience"
        text="Every survivor's story is her own. Shared with permission and care, these stories honor the courage it takes to walk toward freedom. Names and identifying details are withheld to protect privacy."
        img="/images/hero-empowerment.jpg"
        imgPosition="center 25%"
      />

      {/* 2. Stats Bar */}
      <StatsBar stats={STORY_STATS} />

      {/* 3. Featured Story */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <p
          className="uppercase tracking-[0.15em] text-leaf-600 text-xs font-semibold mb-6"
          data-reveal="true"
        >
          Featured Story
        </p>
        <div
          className="grid lg:grid-cols-2 gap-12 items-stretch"
          data-reveal="true"
        >
          <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[16/10] lg:aspect-auto lg:min-h-80">
            <Image
              src={FEATURED_STORY.img}
              alt={FEATURED_STORY.name}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-[center_25%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-950/80 to-transparent" />
            <div className="absolute bottom-0 p-8">
              <p className="text-olive-400 text-xs font-semibold uppercase tracking-wider mb-1">
                {FEATURED_STORY.tag}
              </p>
              <h2 className="font-display text-3xl text-white">
                {FEATURED_STORY.name}
              </h2>
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <QuoteIcon className="h-9 w-9 text-leaf-600 mb-4" />
            <p className="font-display text-2xl sm:text-3xl text-forest-950 leading-snug italic mb-6">
              &ldquo;{FEATURED_STORY.quote}&rdquo;
            </p>
            <p className="text-forest-900/80 leading-relaxed mb-7">
              {FEATURED_STORY.text}
            </p>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {FEATURED_STORY.milestones.map((milestone) => (
                <div
                  key={milestone}
                  className="flex items-center gap-2.5 text-sm text-forest-950/85"
                >
                  <CheckIcon className="h-5 w-5 flex-shrink-0 text-leaf-600" />
                  {milestone}
                </div>
              ))}
            </div>
            <div>
              <button
                type="button"
                onClick={() => openContactModal('Survivor Supportive Services')}
                className="text-sm font-semibold text-leaf-600 hover:text-forest-950 inline-flex items-center gap-1 cursor-pointer"
              >
                Connect With an Advocate <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Survivors' Stories (carried over from the original RDS website) */}
      <section id="survivor-stories" className="bg-sand-100 py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12" data-reveal="true">
            <div className="h-16 w-16 mx-auto rounded-2xl bg-leaf-600/10 text-leaf-600 flex items-center justify-center mb-6">
              <DynamicIcon name="heartShield" className="h-8 w-8" />
            </div>
            <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-3">
              In Their Own Words
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-950 mb-4">
              Survivors&apos; Stories
            </h2>
            <p className="text-forest-900/80 leading-relaxed">
              These are the words of women RDS has walked alongside. Each story is shared with permission, and names are withheld to protect their privacy.
            </p>
          </div>

          <div className="space-y-6">
            {SURVIVOR_STORIES.map((story) => (
              <StoryCard key={story.id} story={story} />
            ))}
          </div>

          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4" data-reveal="true">
            <a
              href={SITE_CONTACT.helplineHref}
              className="rounded-full bg-leaf-600 hover:bg-leaf-700 text-white font-semibold px-8 py-3.5 text-sm transition-all shadow-md inline-flex items-center gap-2"
            >
              24/7 Helpline: {SITE_CONTACT.helplineDisplay}
            </a>
            <button
              type="button"
              onClick={() => openContactModal('Supportive Services')}
              className="rounded-full border border-forest-950/15 hover:border-forest-950 text-forest-950 font-semibold px-8 py-3.5 text-sm transition-colors cursor-pointer"
            >
              Connect With Our Team
            </button>
          </div>
        </div>
      </section>

      {/* 5. Behind Every Story */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14" data-reveal="true">
          <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-4">
            Behind Every Story
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
            The path we walk together
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {BEHIND_STORY_STEPS.map((step, idx) => (
            <div
              key={step.title}
              data-reveal={String(idx + 1)}
              className="relative bg-sand-100 rounded-2xl p-7"
            >
              <span className="absolute top-5 right-6 font-display text-4xl text-leaf-600/15">
                {idx + 1}
              </span>
              <span className="inline-flex h-12 w-12 rounded-xl bg-leaf-600 text-white items-center justify-center mb-4">
                <DynamicIcon name={step.icon} className="h-6 w-6" />
              </span>
              <h3 className="font-display text-lg mb-2 text-forest-950">
                {step.title}
              </h3>
              <p className="text-sm text-forest-900/70 leading-relaxed">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Composite Disclaimer */}
      <section className="mx-auto max-w-3xl px-5 sm:px-8 pb-16 text-center">
        <p
          className="text-sm text-forest-900/70 leading-relaxed italic"
          data-reveal="true"
        >
          Stories are shared with each survivor&apos;s consent. Names and identifying details are withheld to protect their privacy and safety.
        </p>
      </section>

      {/* 7. Bottom CTA */}
      <section className="relative bg-forest-950 text-sand-50 py-20 overflow-hidden">
        <Image
          src="/images/hero-sisterhood.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-15"
        />
        <div className="relative mx-auto max-w-3xl px-5 sm:px-8 text-center">
          <h2 className="font-display text-3xl sm:text-4xl mb-5">
            Your story could be next.
          </h2>
          <p className="text-sand-100/85 leading-relaxed mb-8">
            If you or someone you know needs support, RDS is here, confidentially, without judgment, whenever you&apos;re ready.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => openContactModal('Confidential Survivor Help Request')}
              className="inline-flex items-center gap-2 rounded-full bg-clay-500 hover:bg-clay-600 text-white font-semibold px-8 py-3.5 transition-colors cursor-pointer shadow-md"
            >
              Reach Out Confidentially <ArrowRightIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => openDonateModal()}
              className="inline-block rounded-full border border-sand-50/30 hover:border-sand-50/60 font-semibold px-8 py-3.5 transition-colors cursor-pointer"
            >
              Support Survivors
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
