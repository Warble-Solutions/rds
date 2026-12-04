'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HeroCarousel } from '@/components/HeroCarousel';
import { StatsBar } from '@/components/StatsBar';
import { ConfidentialContactForm } from '@/components/ConfidentialContactForm';
import {
  HOME_STATS,
  HOME_VALUES,
  PROGRAMS,
  TIMELINE,
  VOLUNTEER_AREAS,
  NEWS_ARTICLES,
  SITE_CONTACT,
} from '@/data/content';
import {
  DynamicIcon,
  TargetIcon,
  EyeIcon,
  ArrowRightIcon,
  PinIcon,
  MailIcon,
  PhoneIcon,
  BookIcon,
} from '@/components/Icons';
import { useModal } from '@/components/ModalContext';

export default function HomePage() {
  const { openDonateModal, openVolunteerModal, openBlogModal } = useModal();
  const homeArticles = NEWS_ARTICLES.slice(0, 5);

  return (
    <div>
      {/* 1. Hero Carousel */}
      <HeroCarousel />

      {/* 2. Floating Stats Bar */}
      <StatsBar stats={HOME_STATS} floating />

      {/* 3. Who We Are */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 grid lg:grid-cols-2 gap-14 items-center">
        <div className="relative aspect-[16/10] w-full rounded-3xl overflow-hidden shadow-xl order-2 lg:order-1">
          <Image
            src="/images/isolation-curb.jpg"
            alt="A woman sitting alone on a curb at night"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-[30%_center]"
          />
        </div>
        <div className="order-1 lg:order-2">
          <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-4">
            Who We Are
          </p>
          <h2 className="font-display text-3xl sm:text-4xl mb-5 text-forest-950">
            Located on the Blade, meeting women where they are since 2009.
          </h2>
          <p className="text-forest-900/80 leading-relaxed mb-4">
            Restoration Diversion Services is a community-based nonprofit providing trauma-informed services to victims and survivors of human trafficking and commercial sexual exploitation throughout Los Angeles County, with our Drop-In Center in Compton serving as the primary hub.
          </p>
          <p className="text-forest-900/80 leading-relaxed mb-7">
            For women being trafficked along Long Beach Boulevard, life can feel like walking on a razor&apos;s edge. RDS intentionally placed our Drop-In Center within this community. We don&apos;t ask women to navigate an unfamiliar system before they can receive help.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 font-semibold text-leaf-600 hover:text-forest-800 transition-colors"
          >
            More about our story <ArrowRightIcon className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* 4. Mission & Vision */}
      <section className="bg-forest-950 text-sand-50 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid md:grid-cols-2 gap-8">
          <div className="rounded-3xl bg-white/5 border border-white/10 p-9">
            <span className="inline-flex h-12 w-12 rounded-xl bg-olive-400/15 text-olive-400 items-center justify-center mb-6">
              <TargetIcon className="h-6 w-6" />
            </span>
            <p className="uppercase tracking-[0.2em] text-olive-400 text-xs font-semibold mb-3">
              Our Mission
            </p>
            <h3 className="font-display text-2xl mb-4">
              Restore · Empower · Transform
            </h3>
            <p className="text-sand-100/80 leading-relaxed">
              To equip women impacted by human trafficking with the resources, advocacy, and compassionate care they need to move from crisis to safety, stability, economic empowerment, independence, and leadership.
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 border border-white/10 p-9">
            <span className="inline-flex h-12 w-12 rounded-xl bg-olive-400/15 text-olive-400 items-center justify-center mb-6">
              <EyeIcon className="h-6 w-6" />
            </span>
            <p className="uppercase tracking-[0.2em] text-olive-400 text-xs font-semibold mb-3">
              Our Vision
            </p>
            <h3 className="font-display text-2xl mb-4">
              A world free from human trafficking
            </h3>
            <p className="text-sand-100/80 leading-relaxed">
              A world where every survivor is safe, empowered, restored, and thriving, where the path out of exploitation is visible, and independence is within everyone&apos;s reach.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Our Values */}
      <section className="bg-sand-100 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-4">
              Our Values
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
              What guides our work
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOME_VALUES.map((val, idx) => (
              <div
                key={val.title}
                data-reveal={String(idx + 1)}
                className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all"
              >
                <span className="inline-flex h-11 w-11 rounded-xl bg-leaf-600/10 text-leaf-600 items-center justify-center mb-4">
                  <DynamicIcon name={val.icon} className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg mb-2 text-forest-950">
                  {val.title}
                </h3>
                <p className="text-sm text-forest-900/70 leading-relaxed">
                  {val.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. What We Do */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-4">
              What We Do
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
              Comprehensive support, every step of the way
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROGRAMS.map((prog, idx) => (
              <div
                key={prog.title}
                data-reveal={String((idx % 3) + 1)}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group border border-forest-950/5"
              >
                <div className="relative">
                  <div className="relative h-40 w-full overflow-hidden">
                    <Image
                      src={prog.img}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover object-[center_25%] group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute -bottom-6 left-5 z-10 h-12 w-12 rounded-xl bg-leaf-600 text-white flex items-center justify-center shadow-lg">
                    <DynamicIcon name={prog.icon} className="h-6 w-6" />
                  </div>
                </div>
                <div className="p-6 pt-9">
                  <h3 className="font-display text-lg mb-2 text-forest-950">
                    {prog.title}
                  </h3>
                  <p className="text-sm text-forest-900/70 leading-relaxed">
                    {prog.short}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/program"
              className="inline-block rounded-full bg-forest-950 hover:bg-forest-900 text-white font-semibold px-7 py-3.5 transition-colors"
            >
              See All Programs
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Our Journey / Timeline */}
      <section className="bg-sand-100 py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-4">
              Our Journey
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
              Growing our reach, year after year
            </h2>
          </div>
          <div className="space-y-6">
            {TIMELINE.map((step) => (
              <div
                key={step.year}
                data-reveal="true"
                className="flex gap-5 sm:gap-7 bg-white rounded-2xl p-6 sm:p-7 shadow-sm hover:shadow-md transition-shadow"
              >
                <span className="flex-shrink-0 h-12 w-12 sm:h-14 sm:w-14 rounded-xl bg-leaf-600 text-white flex items-center justify-center">
                  <DynamicIcon name={step.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
                </span>
                <div>
                  <span className="font-display text-xl sm:text-2xl text-leaf-600">
                    {step.year}
                  </span>
                  <h3 className="font-display text-lg mt-1 mb-1.5 text-forest-950">
                    {step.title}
                  </h3>
                  <p className="text-sm text-forest-900/70 leading-relaxed">
                    {step.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Volunteer / Get Involved */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-4">
            Get Involved
          </p>
          <h2 className="font-display text-3xl sm:text-4xl mb-5 text-forest-950">
            Become a volunteer
          </h2>
          <p className="text-forest-900/80 leading-relaxed mb-8 max-w-lg">
            RDS runs on community. Whether you have an afternoon or an ongoing weekly commitment, there&apos;s a place for you to help survivors move toward independence.
          </p>
          <div className="space-y-2 mb-8">
            {VOLUNTEER_AREAS.map((area) => (
              <button
                key={area.title}
                type="button"
                onClick={() => openVolunteerModal(area.title)}
                className="w-full text-left flex items-start gap-4 p-3 -mx-3 rounded-2xl hover:bg-sand-100/80 transition-colors cursor-pointer group"
              >
                <span className="h-2.5 w-2.5 rounded-full bg-leaf-600 mt-2 flex-shrink-0 group-hover:scale-125 transition-transform" />
                <div>
                  <h4 className="font-semibold text-forest-950 group-hover:text-leaf-600 transition-colors">
                    {area.title}
                  </h4>
                  <p className="text-sm text-forest-900/70">{area.text}</p>
                </div>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => openVolunteerModal()}
            className="inline-block rounded-full bg-clay-500 hover:bg-clay-600 text-white font-semibold px-7 py-3.5 transition-colors cursor-pointer shadow-md"
          >
            Apply to Volunteer
          </button>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="relative rounded-2xl h-72 w-full overflow-hidden shadow-sm">
            <Image
              src="/gallery/RDSMeeting7.jpg"
              alt="Community partners and volunteers at an RDS gathering"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover object-[center_18%]"
            />
          </div>
          <div className="relative rounded-2xl h-72 w-full overflow-hidden mt-10 shadow-sm">
            <Image
              src="/gallery/RDSMeeting12.jpg"
              alt="RDS advocates and community partners collaborating"
              fill
              sizes="(max-width: 1024px) 50vw, 25vw"
              className="object-cover object-[center_18%]"
            />
          </div>
        </div>
      </section>

      {/* 9. The RDS Sisterhood Pillars */}
      <section className="bg-forest-950 text-sand-50 py-24 overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center mb-14">
            <p className="uppercase tracking-[0.2em] text-olive-400 text-xs font-semibold mb-4">
              One Sisterhood • One Purpose • One Heart
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-white mb-4">
              We Rise Together. We Heal Together.
            </h2>
            <p className="text-sand-100/70 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              At Restoration Diversion Services, women find more than services. They find sisterhood, mutual encouragement, and a safe community dedicated to lifelong freedom.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Trauma-Informed Care',
                text: "Every interaction is grounded in empathy, safety, and respect for each woman's individual pace and choices.",
              },
              {
                title: 'Whole Woman Support',
                text: 'We address the whole woman, not just crisis response. Safe housing, physical health, emotional wellness, and independence together.',
              },
              {
                title: 'Sisterhood & Belonging',
                text: 'Trafficking creates isolation. RDS replaces fear with a lifelong community where women lift each other up.',
              },
              {
                title: 'From Crisis to Stability',
                text: 'Immediate emergency hotel stays and crisis intervention that lead into housing, education, and career pathways.',
              },
              {
                title: 'Community Bridge',
                text: 'Connecting participants with Compton College counseling, legal diversion alternatives, and regional care partners.',
              },
              {
                title: 'Self-Determined Future',
                text: 'Empowering each woman with life skills, financial literacy, and the confidence to author her own next chapter.',
              },
            ].map((pillar, idx) => (
              <div
                key={pillar.title}
                data-reveal={String((idx % 3) + 1)}
                className="bg-white/5 rounded-2xl p-8 border border-white/10 hover:bg-white/8 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="h-10 w-10 rounded-xl bg-leaf-600/20 text-olive-400 flex items-center justify-center mb-5 font-display font-bold text-sm">
                    0{idx + 1}
                  </div>
                  <h3 className="font-display text-lg text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sand-100/80 leading-relaxed text-sm">
                    {pillar.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link
              href="/stories"
              className="inline-block rounded-full border border-sand-50/30 hover:border-sand-50/60 font-semibold px-8 py-3.5 text-sm transition-colors text-sand-50"
            >
              Explore Our Sisterhood
            </Link>
          </div>
        </div>
      </section>

      {/* 10. From Our Blog */}
      <section className="bg-sand-100 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-4">
              From Our Blog
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
              Stories, insights, and updates
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {homeArticles.map((article, idx) => (
              <button
                key={article.title}
                type="button"
                data-reveal={String((idx % 3) + 1)}
                onClick={() => openBlogModal(article)}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group cursor-pointer flex flex-col text-left"
              >
                <div className="relative h-44 w-full overflow-hidden bg-sand-100">
                  <Image
                    src={article.img}
                    alt={article.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-[center_18%] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between w-full">
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-leaf-600 mb-3">
                      <BookIcon className="h-4 w-4" /> {article.tag}
                    </span>
                    <h3 className="font-display text-lg text-forest-950 leading-snug mb-4">
                      {article.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-leaf-600 group-hover:text-forest-950 transition-colors mt-auto">
                    Read Story →
                  </span>
                </div>
              </button>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link
              href="/news"
              className="inline-block rounded-full bg-forest-950 hover:bg-forest-900 text-white font-semibold px-7 py-3.5 transition-colors"
            >
              View All Newsletters &amp; Press
            </Link>
          </div>
        </div>
      </section>

      {/* 11. Donate Banner */}
      <section id="donate" className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="rounded-3xl bg-leaf-600 text-white px-8 sm:px-16 py-16 text-center">
          <h2 className="font-display text-3xl sm:text-4xl mb-5">
            Every gift restores a life.
          </h2>
          <p className="max-w-xl mx-auto text-white/90 leading-relaxed mb-8">
            Your support funds shelter, counseling, legal aid, and job training for survivors rebuilding their lives in Compton and beyond.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openDonateModal()}
              className="inline-block rounded-full bg-white text-forest-950 font-semibold px-8 py-3.5 hover:bg-sand-100 transition-colors shadow-lg cursor-pointer"
            >
              Make a Pledge
            </button>
            <Link
              href="/donate"
              className="inline-block rounded-full border border-white/40 hover:bg-white/10 text-white font-semibold px-8 py-3.5 transition-colors"
            >
              Ways to Give
            </Link>
          </div>
        </div>
      </section>

      {/* 12. Contact Us */}
      <section className="bg-sand-100 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-2 gap-14 items-start">
          <div>
            <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-4">
              Contact Us
            </p>
            <h2 className="font-display text-3xl sm:text-4xl mb-5 text-forest-950">
              We&apos;re here, day or night
            </h2>
            <p className="text-forest-900/80 leading-relaxed mb-8 max-w-lg">
              Whether you need support, want to volunteer, or are looking to partner with RDS, reach out any time. Every message is handled with confidentiality and care.
            </p>
            <div className="space-y-5">
              <div className="flex items-center gap-4">
                <span className="h-11 w-11 rounded-full bg-leaf-600/10 text-leaf-600 flex items-center justify-center flex-shrink-0">
                  <PinIcon className="h-5 w-5" />
                </span>
                <div>
                  <a
                    href={SITE_CONTACT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-forest-950/85 hover:text-leaf-600 hover:underline transition-colors"
                  >
                    {SITE_CONTACT.fullAddress}
                  </a>
                  <p className="text-xs text-forest-900/70">{SITE_CONTACT.hoursShort}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="h-11 w-11 rounded-full bg-leaf-600/10 text-leaf-600 flex items-center justify-center flex-shrink-0">
                  <MailIcon className="h-5 w-5" />
                </span>
                <a
                  href={SITE_CONTACT.emailHref}
                  className="text-forest-950/85 hover:text-leaf-600 hover:underline transition-colors"
                >
                  {SITE_CONTACT.email}
                </a>
              </div>
              <div className="flex items-center gap-4">
                <span className="h-11 w-11 rounded-full bg-leaf-600/10 text-leaf-600 flex items-center justify-center flex-shrink-0">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div className="text-forest-950/85 space-y-0.5">
                  <div>
                    <a
                      href={SITE_CONTACT.helplineHref}
                      className="font-semibold hover:text-leaf-600 hover:underline transition-colors"
                    >
                      {SITE_CONTACT.helplineDisplay}
                    </a>{' '}
                    · 24/7 confidential helpline
                  </div>
                  <div className="text-sm text-forest-900/70">
                    Office:{' '}
                    <a
                      href={SITE_CONTACT.officeHref}
                      className="font-medium hover:text-leaf-600 hover:underline transition-colors"
                    >
                      {SITE_CONTACT.officeDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <ConfidentialContactForm variant="compact" />
        </div>
      </section>
    </div>
  );
}
