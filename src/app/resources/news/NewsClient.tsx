'use client';

import React, { useState } from 'react';
import { PageHeader } from '@/components/PageHeader';
import { ArrowRightIcon, MailIcon, BookIcon } from '@/components/Icons';
import { useModal } from '@/components/ModalContext';
import { NEWS_ARTICLES, RDS_NEWSLETTERS } from '@/data/content';

export function NewsClient() {
  const { openBlogModal } = useModal();
  const [activeTab, setActiveTab] = useState<'all' | 'citypride' | 'newsletters' | 'community'>('all');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const cityPrideArticles = NEWS_ARTICLES.filter(
    (a) =>
      a.href?.includes('citypridemagazine.com') ||
      a.href?.includes('pixieset.com') ||
      a.tag === 'Awards Gala' ||
      a.tag === 'Graduation' ||
      a.tag === 'Press Feature'
  );

  const communityArticles = NEWS_ARTICLES.filter(
    (a) => !cityPrideArticles.some((cp) => cp.title === a.title)
  );

  const featured = NEWS_ARTICLES.find((a) => a.featured);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setNewsletterSubmitted(true);
      setNewsletterEmail('');
    }
  };

  return (
    <div>
      {/* 1. Hero */}
      <PageHeader
        eyebrow="News, Press & Publications"
        title="Stories that move communities"
        text="Read the latest City Pride Magazine coverage, official RDS Newsletters, task force reports, and community updates."
        img="/images/hero-news.jpg"
      />

      {/* 2. Section Filter Tabs */}
      <section className="bg-sand-50 border-b border-forest-950/10 sticky top-[72px] z-30 backdrop-blur-md bg-sand-50/95 py-4">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1">
            <button
              onClick={() => setActiveTab('all')}
              className={`rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'all'
                  ? 'bg-forest-950 text-sand-50 shadow-md'
                  : 'bg-white text-forest-900/70 hover:bg-forest-950/5 hover:text-forest-950 border border-forest-950/10'
              }`}
            >
              All Articles & Updates
            </button>
            <button
              onClick={() => setActiveTab('citypride')}
              className={`rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'citypride'
                  ? 'bg-leaf-600 text-white shadow-md'
                  : 'bg-white text-forest-900/70 hover:bg-forest-950/5 hover:text-forest-950 border border-forest-950/10'
              }`}
            >
              City Pride Magazine Coverage ({cityPrideArticles.length})
            </button>
            <button
              onClick={() => setActiveTab('newsletters')}
              className={`rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'newsletters'
                  ? 'bg-leaf-600 text-white shadow-md'
                  : 'bg-white text-forest-900/70 hover:bg-forest-950/5 hover:text-forest-950 border border-forest-950/10'
              }`}
            >
              RDS Newsletters ({RDS_NEWSLETTERS.length})
            </button>
            <button
              onClick={() => setActiveTab('community')}
              className={`rounded-full px-5 py-2 text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                activeTab === 'community'
                  ? 'bg-leaf-600 text-white shadow-md'
                  : 'bg-white text-forest-900/70 hover:bg-forest-950/5 hover:text-forest-950 border border-forest-950/10'
              }`}
            >
              Task Force & Community ({communityArticles.length})
            </button>
          </div>
        </div>
      </section>

      {/* 3. Featured Spotlight (shown on 'all' or 'citypride') */}
      {(activeTab === 'all' || activeTab === 'citypride') && featured && (
        <section className="mx-auto max-w-7xl px-5 sm:px-8 py-16">
          <div className="text-center max-w-2xl mx-auto mb-10" data-reveal="true">
            <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-2">
              Featured Coverage
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
              In the spotlight
            </h2>
          </div>

          <div
            className="group grid lg:grid-cols-2 gap-0 bg-white rounded-3xl overflow-hidden shadow-xl border border-forest-950/5 hover:shadow-2xl transition-all cursor-pointer"
            data-reveal="2"
            onClick={() => {
              if (featured.href) {
                window.open(featured.href, '_blank');
              } else {
                openBlogModal({
                  title: featured.title,
                  tag: featured.tag,
                  img: featured.img,
                  content: [featured.summary],
                });
              }
            }}
          >
            {/* Image */}
            <div className="aspect-[16/10] lg:aspect-auto overflow-hidden bg-sand-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={featured.img}
                alt={featured.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            {/* Content */}
            <div className="p-8 sm:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-block rounded-full bg-leaf-600/15 text-leaf-600 text-xs font-bold px-3 py-1">
                  {featured.tag}
                </span>
                <span className="text-xs text-forest-900/50">{featured.date}</span>
                <span className="text-xs text-olive-600 font-semibold ml-auto">City Pride Magazine</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl text-forest-950 mb-4 leading-snug">
                {featured.title}
              </h3>
              <p className="text-sm text-forest-900/75 leading-relaxed mb-6">
                {featured.summary}
              </p>
              <span className="inline-flex items-center gap-2 text-sm font-bold text-leaf-600 group-hover:text-forest-950 transition-colors">
                {featured.href ? 'View Coverage & Photos' : 'Read Full Story'}{' '}
                <ArrowRightIcon className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </div>
          </div>
        </section>
      )}

      {/* 4. Dedicated City Pride Magazine Section */}
      {(activeTab === 'all' || activeTab === 'citypride') && (
        <section className="bg-sand-100 py-16 sm:py-20 border-t border-forest-950/5">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
              <div>
                <span className="inline-block text-xs uppercase tracking-[0.2em] font-bold text-leaf-600 mb-2">
                  Media Partnership
                </span>
                <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
                  City Pride Magazine Coverage
                </h2>
                <p className="text-forest-900/70 text-sm mt-2 max-w-2xl">
                  City Pride Magazine (&ldquo;Voice of the Village&rdquo;) regularly spotlights RDS milestone events, survivor empowerment stories, and program celebrations.
                </p>
              </div>
              <a
                href="https://citypridemagazine.com"
                target="_blank"
                rel="noreferrer"
                className="mt-4 md:mt-0 text-xs font-bold text-leaf-600 hover:text-forest-950 inline-flex items-center gap-1.5"
              >
                Visit City Pride Magazine <ArrowRightIcon className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cityPrideArticles.map((article) => (
                <div
                  key={article.title}
                  className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-forest-950/5 hover:-translate-y-1 hover:shadow-xl transition-all cursor-pointer flex flex-col"
                  onClick={() => {
                    if (article.href) {
                      window.open(article.href, '_blank');
                    } else {
                      openBlogModal({
                        title: article.title,
                        tag: article.tag,
                        img: article.img,
                        content: [article.summary],
                      });
                    }
                  }}
                >
                  <div className="aspect-[16/10] overflow-hidden bg-sand-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.img}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="inline-block rounded-full bg-leaf-600/15 text-leaf-600 text-xs font-bold px-3 py-1">
                          {article.tag}
                        </span>
                        <span className="text-xs text-forest-900/50">{article.date}</span>
                      </div>
                      <h3 className="font-display text-lg text-forest-950 mb-2 leading-snug">
                        {article.title}
                      </h3>
                      <p className="text-sm text-forest-900/75 leading-relaxed line-clamp-3 mb-4">
                        {article.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-leaf-600 group-hover:text-forest-950 transition-colors mt-auto">
                      Read on City Pride <ArrowRightIcon className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Dedicated RDS Newsletters Section */}
      {(activeTab === 'all' || activeTab === 'newsletters') && (
        <section id="newsletters" className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <span className="inline-block text-xs uppercase tracking-[0.2em] font-bold text-leaf-600 mb-2">
                Official Publications
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
                RDS Newsletters
              </h2>
              <p className="text-forest-900/70 text-sm mt-2 max-w-2xl">
                &ldquo;The Restoration Dispatch&rdquo; is our quarterly publication keeping community leaders, advocates, donors, and partners informed on our frontline anti-trafficking work.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {RDS_NEWSLETTERS.map((newsletter, idx) => (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-forest-950/10 hover:-translate-y-1 hover:shadow-xl transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/9] rounded-2xl overflow-hidden mb-6 bg-sand-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={newsletter.coverImg}
                      alt={newsletter.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="rounded-full bg-olive-500/15 text-olive-700 text-xs font-bold px-3 py-1">
                      {newsletter.issue}
                    </span>
                    <span className="text-xs text-forest-900/50">{newsletter.date}</span>
                  </div>
                  <h3 className="font-display text-xl text-forest-950 mb-3">
                    {newsletter.title}
                  </h3>
                  <p className="text-sm text-forest-900/75 leading-relaxed mb-6">
                    {newsletter.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-forest-950/10 flex items-center justify-between">
                  <span className="text-xs font-semibold text-forest-900/50">PDF Edition</span>
                  <button
                    type="button"
                    onClick={() => alert('The PDF download for this edition is being prepared for public release.')}
                    className="rounded-full bg-forest-950 hover:bg-leaf-600 text-sand-50 text-xs font-semibold px-4 py-2 transition-colors cursor-pointer"
                  >
                    Download PDF
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Newsletter Subscribe Bar */}
          <div className="bg-forest-950 text-sand-50 rounded-3xl p-8 sm:p-12 text-center max-w-3xl mx-auto">
            <h3 className="font-display text-2xl sm:text-3xl text-white mb-3">
              Subscribe to The Restoration Dispatch
            </h3>
            <p className="text-sand-100/70 text-sm max-w-xl mx-auto mb-6">
              Get quarterly updates, survivor milestone stories, and task force reports delivered straight to your inbox.
            </p>
            {newsletterSubmitted ? (
              <div className="bg-leaf-600/20 text-olive-300 rounded-full py-3 px-6 text-sm font-semibold inline-block">
                ✓ Thank you for subscribing! You will receive our next quarterly edition.
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="flex-1 rounded-full px-5 py-3 bg-white/10 text-white placeholder-white/50 border border-white/15 text-sm focus:outline-none focus:ring-2 focus:ring-olive-400"
                />
                <button
                  type="submit"
                  className="rounded-full bg-olive-500 hover:bg-olive-400 text-forest-950 font-semibold px-7 py-3 text-sm transition-colors cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </section>
      )}

      {/* 6. Community & Task Force Grid (shown on 'all' or 'community') */}
      {(activeTab === 'all' || activeTab === 'community') && communityArticles.length > 0 && (
        <section className="bg-sand-100 py-16 sm:py-20 border-t border-forest-950/5">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <span className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-2 block">
                Regional Updates
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
                Task Force & Community News
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {communityArticles.map((article) => (
                <div
                  key={article.title}
                  className="group bg-white rounded-3xl overflow-hidden shadow-sm border border-forest-950/5 hover:-translate-y-1 hover:shadow-lg transition-all cursor-pointer flex flex-col"
                  onClick={() => {
                    openBlogModal({
                      title: article.title,
                      tag: article.tag,
                      img: article.img,
                      content: [article.summary],
                    });
                  }}
                >
                  <div className="aspect-[16/10] overflow-hidden bg-sand-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={article.img}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-3 mb-3">
                        <span className="inline-block rounded-full bg-leaf-600/15 text-leaf-600 text-xs font-bold px-3 py-1">
                          {article.tag}
                        </span>
                        <span className="text-xs text-forest-900/50">{article.date}</span>
                      </div>
                      <h3 className="font-display text-lg text-forest-950 mb-2 leading-snug line-clamp-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-forest-900/75 leading-relaxed line-clamp-3 mb-4">
                        {article.summary}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-leaf-600 group-hover:text-forest-950 transition-colors mt-auto">
                      Read Details <ArrowRightIcon className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. Media Contact CTA */}
      <section className="mx-auto max-w-5xl px-5 sm:px-8 py-16">
        <div className="bg-forest-950 text-sand-50 rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6" data-reveal="true">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-white/10 text-olive-400 flex items-center justify-center flex-shrink-0">
              <MailIcon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-display text-xl text-white mb-1">
                Media & Press Inquiries
              </h3>
              <p className="text-sm text-sand-100/70">
                For interviews, press kits, or coverage requests, reach out to our communications team.
              </p>
            </div>
          </div>
          <a
            href="mailto:Dropin@restorationdiversion.org?subject=Media%20Inquiry"
            className="rounded-full bg-clay-500 hover:bg-clay-600 text-white font-semibold px-8 py-3 text-sm transition-colors whitespace-nowrap"
          >
            Contact Press Team
          </a>
        </div>
      </section>
    </div>
  );
}
