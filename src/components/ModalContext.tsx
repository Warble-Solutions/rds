'use client';

import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useEffect,
  useId,
  useRef,
} from 'react';
import {
  DONATE_TIERS,
  SITE_CONTACT,
  VOLUNTEER_AREAS,
  type ArticleItem,
  type PastEvent,
  type TeamMember,
} from '@/data/content';
import { CheckIcon, CloseIcon, PhoneIcon } from '@/components/Icons';
import { lockBodyScroll, useFocusTrap } from '@/components/useFocusTrap';
import { ConfidentialContactForm } from '@/components/ConfidentialContactForm';

/* ─────────────────────────────────────────────────────────────
   Types (Backwards-Compatible Exports)
───────────────────────────────────────────────────────────── */

export type BlogArticleData =
  | ArticleItem
  | {
      title: string;
      tag: string;
      img: string;
      date?: string;
      summary?: string;
      content?: string[];
      href?: string;
      source?: string;
    };

export interface EventData {
  title: string;
  date?: string;
  schedule?: string;
  time?: string;
  place?: string;
}

export type PastEventData =
  | PastEvent
  | {
      title: string;
      date: string;
      tag: string;
      img: string;
      description?: string;
    };

export type TeamMemberData = TeamMember;

type ActiveModal =
  | { type: 'donate'; amount: number }
  | { type: 'volunteer'; area: string }
  | { type: 'rsvp'; event: EventData }
  | { type: 'blog'; article: BlogArticleData }
  | { type: 'contact'; subject: string }
  | { type: 'pastEvent'; event: PastEventData }
  | { type: 'team'; member: TeamMemberData };

interface ModalContextType {
  openDonateModal: (initialAmount?: number) => void;
  openVolunteerModal: (preferredArea?: string) => void;
  openRsvpModal: (event: EventData) => void;
  openBlogModal: (article: BlogArticleData) => void;
  openContactModal: (subject?: string) => void;
  openPastEventModal: (event: PastEventData) => void;
  openTeamModal: (member: TeamMemberData) => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) {
    throw new Error('useModal must be used within a ModalProvider');
  }
  return ctx;
}

/* ─────────────────────────────────────────────────────────────
   Provider Implementation
───────────────────────────────────────────────────────────── */

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [activeModal, setActiveModal] = useState<ActiveModal | null>(null);

  const closeAllModals = useCallback(() => {
    setActiveModal(null);
  }, []);

  // Guard Escape key listener so it only attaches while a modal is open
  useEffect(() => {
    if (activeModal === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAllModals();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal, closeAllModals]);

  const openDonateModal = useCallback(
    (initialAmount = 50) => setActiveModal({ type: 'donate', amount: initialAmount }),
    []
  );

  const openVolunteerModal = useCallback(
    (preferredArea = VOLUNTEER_AREAS[0].title) =>
      setActiveModal({ type: 'volunteer', area: preferredArea }),
    []
  );

  const openRsvpModal = useCallback(
    (event: EventData) => setActiveModal({ type: 'rsvp', event }),
    []
  );

  const openBlogModal = useCallback(
    (article: BlogArticleData) => setActiveModal({ type: 'blog', article }),
    []
  );

  const openContactModal = useCallback(
    (subject = 'General Support Inquiry') =>
      setActiveModal({ type: 'contact', subject }),
    []
  );

  const openPastEventModal = useCallback(
    (event: PastEventData) => setActiveModal({ type: 'pastEvent', event }),
    []
  );

  const openTeamModal = useCallback(
    (member: TeamMemberData) => setActiveModal({ type: 'team', member }),
    []
  );

  return (
    <ModalContext.Provider
      value={{
        openDonateModal,
        openVolunteerModal,
        openRsvpModal,
        openBlogModal,
        openContactModal,
        openPastEventModal,
        openTeamModal,
      }}
    >
      {children}

      {activeModal?.type === 'donate' && (
        <DonateModalComponent
          defaultAmount={activeModal.amount}
          onClose={closeAllModals}
        />
      )}

      {activeModal?.type === 'volunteer' && (
        <VolunteerModalComponent
          defaultArea={activeModal.area}
          onClose={closeAllModals}
        />
      )}

      {activeModal?.type === 'rsvp' && (
        <RsvpModalComponent
          event={activeModal.event}
          onClose={closeAllModals}
        />
      )}

      {activeModal?.type === 'blog' && (
        <BlogModalComponent
          article={activeModal.article}
          onClose={closeAllModals}
        />
      )}

      {activeModal?.type === 'contact' && (
        <ContactModalComponent
          defaultSubject={activeModal.subject}
          onClose={closeAllModals}
        />
      )}

      {activeModal?.type === 'pastEvent' && (
        <PastEventModalComponent
          event={activeModal.event}
          onClose={closeAllModals}
        />
      )}

      {activeModal?.type === 'team' && (
        <TeamModalComponent
          member={activeModal.member}
          onClose={closeAllModals}
        />
      )}
    </ModalContext.Provider>
  );
}

/* ─────────────────────────────────────────────────────────────
   Shared Modal Primitives
───────────────────────────────────────────────────────────── */

function ModalShell({
  children,
  onClose,
  titleId,
  maxWidth = 'max-w-xl',
}: {
  children: React.ReactNode;
  onClose: () => void;
  titleId: string;
  maxWidth?: string;
}) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return lockBodyScroll();
  }, []);

  useFocusTrap(panelRef, true);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 overflow-y-auto bg-forest-950/75 backdrop-blur-sm animate-fadeIn"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`relative w-full ${maxWidth} bg-white rounded-3xl shadow-2xl overflow-hidden my-auto border border-forest-950/10 animate-scaleUp outline-none`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="absolute top-5 right-5 z-20 h-9 w-9 rounded-full bg-sand-100 hover:bg-sand-200 text-forest-950 flex items-center justify-center transition-colors cursor-pointer"
        >
          <CloseIcon className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  );
}

function ModalImageHeader({
  img,
  title,
  titleId,
  badge,
  badgeClassName = 'bg-leaf-600 text-white',
}: {
  img: string;
  title: string;
  titleId: string;
  badge: string;
  badgeClassName?: string;
}) {
  return (
    <div className="relative h-64 sm:h-72 w-full overflow-hidden bg-forest-950">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={img}
        alt={title}
        className="w-full h-full object-cover object-[center_20%]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent" />
      <div className="absolute bottom-5 left-6 right-14 text-white">
        <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold mb-2 ${badgeClassName}`}>
          {badge}
        </span>
        <h2 id={titleId} className="font-display text-2xl sm:text-3xl leading-snug">
          {title}
        </h2>
      </div>
    </div>
  );
}

function SubmissionSuccess({
  titleId,
  heading,
  description,
  details,
  footerNote,
  onClose,
  closeLabel = 'Close',
}: {
  titleId?: string;
  heading: string;
  description: React.ReactNode;
  details?: React.ReactNode;
  footerNote?: React.ReactNode;
  onClose: () => void;
  closeLabel?: string;
}) {
  return (
    <div role="status" aria-live="polite" className="p-6 sm:p-10 text-center">
      <div className="h-16 w-16 rounded-full bg-leaf-600/10 text-leaf-600 mx-auto flex items-center justify-center mb-4">
        <CheckIcon className="h-8 w-8" />
      </div>
      <h3 id={titleId} className="font-display text-2xl text-forest-950 mb-2">
        {heading}
      </h3>
      <div className="text-sm text-forest-900/80 max-w-md mx-auto leading-relaxed mb-5">
        {description}
      </div>
      {details && (
        <div className="bg-sand-100 rounded-2xl p-4 text-xs text-forest-900/80 max-w-md mx-auto mb-5 text-left space-y-1.5 border border-forest-950/5">
          {details}
        </div>
      )}
      {footerNote && (
        <div className="text-xs text-forest-900/70 mb-5 max-w-md mx-auto">
          {footerNote}
        </div>
      )}
      <button
        type="button"
        onClick={onClose}
        className="rounded-full bg-forest-950 hover:bg-forest-900 text-white font-semibold px-8 py-3 text-sm transition-colors cursor-pointer"
      >
        {closeLabel}
      </button>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────
   1. Donate Modal Component
───────────────────────────────────────────────────────────── */

function DonateModalComponent({
  defaultAmount,
  onClose,
}: {
  defaultAmount: number;
  onClose: () => void;
}) {
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const customAmountId = `${baseId}-custom-amount`;
  const frequencyId = `${baseId}-frequency`;
  const nameId = `${baseId}-donor-name`;
  const emailId = `${baseId}-donor-email`;
  const phoneId = `${baseId}-donor-phone`;
  const noteId = `${baseId}-donor-note`;

  const [activeTab, setActiveTab] = useState<'check' | 'direct' | 'inkind'>('direct');
  const [amount, setAmount] = useState<number>(defaultAmount);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [frequency, setFrequency] = useState<'one-time' | 'monthly'>('one-time');
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [donorNote, setDonorNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const parsedCustom = Number(customAmount);
  const effectiveAmount =
    customAmount !== ''
      ? Math.max(1, Number.isFinite(parsedCustom) ? parsedCustom : 1)
      : amount;
  const frequencySuffix = frequency === 'monthly' ? ' / month' : '';

  const handleSubmitPledge = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ModalShell onClose={onClose} titleId={titleId} maxWidth="max-w-2xl">
      <div className="p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4 pr-10">
          <span className="h-10 w-10 rounded-xl bg-leaf-600/10 text-leaf-600 flex items-center justify-center font-bold text-lg flex-shrink-0">
            $
          </span>
          <div>
            <h3 id={titleId} className="font-display text-2xl text-forest-950">
              Support Restoration Diversion
            </h3>
            <p className="text-xs text-forest-900/70">
              501(c)(3) Nonprofit Organization · Tax-Deductible
            </p>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex bg-sand-100 p-1 rounded-2xl mb-6 text-xs sm:text-sm font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('direct')}
            className={`flex-1 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'direct'
                ? 'bg-white shadow text-forest-950 font-bold'
                : 'text-forest-900/70 hover:text-forest-950'
            }`}
          >
            Direct Gift &amp; Pledge
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('check')}
            className={`flex-1 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'check'
                ? 'bg-white shadow text-forest-950 font-bold'
                : 'text-forest-900/70 hover:text-forest-950'
            }`}
          >
            Mail / Check
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('inkind')}
            className={`flex-1 py-2.5 rounded-xl transition-all cursor-pointer ${
              activeTab === 'inkind'
                ? 'bg-white shadow text-forest-950 font-bold'
                : 'text-forest-900/70 hover:text-forest-950'
            }`}
          >
            In-Kind Support
          </button>
        </div>

        {/* TAB 1: Direct Gift / Pledge */}
        {activeTab === 'direct' && (
          <div>
            {!submitted ? (
              <form onSubmit={handleSubmitPledge} className="space-y-5">
                <div className="bg-sand-50 rounded-2xl p-4 border border-forest-950/10 text-xs text-forest-900/80 leading-relaxed">
                  <p className="font-bold text-forest-950 mb-1">Online Gateway Confirmation Notice:</p>
                  <p>
                    RDS is currently finalizing official online merchant links. You can prepare your pledge below or connect with our office at{' '}
                    <a href={SITE_CONTACT.officeHref} className="font-bold text-leaf-600 hover:underline">
                      {SITE_CONTACT.officeDisplay}
                    </a>{' '}
                    (or 24/7 Helpline{' '}
                    <a href={SITE_CONTACT.helplineHref} className="font-bold text-leaf-600 hover:underline">
                      {SITE_CONTACT.helplineDisplay}
                    </a>
                    ) to complete your tax-deductible gift directly.
                  </p>
                </div>

                {/* Preset Buttons */}
                <div>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-forest-900/70 mb-2">
                    Select Contribution Level
                  </span>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {DONATE_TIERS.map((t) => {
                      const selected = amount === t.amount && customAmount === '';
                      return (
                        <button
                          key={t.amount}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => {
                            setAmount(t.amount);
                            setCustomAmount('');
                          }}
                          className={`py-3 px-2 rounded-xl text-center font-bold transition-all border cursor-pointer ${
                            selected
                              ? 'bg-leaf-600 text-white border-leaf-600 shadow-md'
                              : 'bg-sand-50 hover:bg-sand-100 text-forest-950 border-forest-950/10'
                          }`}
                        >
                          <div className="text-lg">${t.amount}</div>
                          <div className={`text-[11px] font-medium ${selected ? 'text-white/90' : 'text-forest-900/70'}`}>
                            {t.title}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Custom Amount & Frequency */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor={customAmountId} className="block text-xs font-semibold text-forest-950 mb-1">
                      Custom Amount (USD)
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-forest-900/70 font-bold">$</span>
                      <input
                        id={customAmountId}
                        type="number"
                        min={1}
                        step={1}
                        placeholder="Custom amount"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        className="w-full pl-8 pr-4 py-2.5 rounded-xl border border-forest-950/15 focus:border-leaf-600 outline-none text-sm text-forest-950"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor={frequencyId} className="block text-xs font-semibold text-forest-950 mb-1">
                      Contribution Frequency
                    </label>
                    <select
                      id={frequencyId}
                      value={frequency}
                      onChange={(e) => setFrequency(e.target.value as 'one-time' | 'monthly')}
                      className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm bg-white text-forest-950 outline-none focus:border-leaf-600"
                    >
                      <option value="one-time">One-Time Contribution</option>
                      <option value="monthly">Monthly Sustainer</option>
                    </select>
                  </div>
                </div>

                {/* Contact Fields */}
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor={nameId} className="block text-xs font-semibold text-forest-950 mb-1">
                      Your Name *
                    </label>
                    <input
                      id={nameId}
                      type="text"
                      required
                      placeholder="Full name"
                      value={donorName}
                      onChange={(e) => setDonorName(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm text-forest-950 outline-none focus:border-leaf-600"
                    />
                  </div>
                  <div>
                    <label htmlFor={emailId} className="block text-xs font-semibold text-forest-950 mb-1">
                      Your Email *
                    </label>
                    <input
                      id={emailId}
                      type="email"
                      required
                      placeholder="you@email.com"
                      value={donorEmail}
                      onChange={(e) => setDonorEmail(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm text-forest-950 outline-none focus:border-leaf-600"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor={phoneId} className="block text-xs font-semibold text-forest-950 mb-1">
                      Phone (Optional)
                    </label>
                    <input
                      id={phoneId}
                      type="tel"
                      placeholder="(310) 000-0000"
                      value={donorPhone}
                      onChange={(e) => setDonorPhone(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm text-forest-950 outline-none focus:border-leaf-600"
                    />
                  </div>
                  <div>
                    <label htmlFor={noteId} className="block text-xs font-semibold text-forest-950 mb-1">
                      Dedication or Note (Optional)
                    </label>
                    <input
                      id={noteId}
                      type="text"
                      placeholder="In honor of, or program preference"
                      value={donorNote}
                      onChange={(e) => setDonorNote(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm text-forest-950 outline-none focus:border-leaf-600"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-clay-500 hover:bg-clay-600 text-white font-semibold transition-colors shadow-md cursor-pointer"
                >
                  Submit Pledge of ${effectiveAmount}
                  {frequencySuffix}
                </button>
              </form>
            ) : (
              <SubmissionSuccess
                heading={`Thank You, ${donorName}!`}
                description={
                  <>
                    Your pledge of{' '}
                    <strong className="text-leaf-600">
                      ${effectiveAmount}
                      {frequencySuffix}
                    </strong>{' '}
                    is ready. Because online merchant processing is in preview mode, please confirm your tax-deductible gift with our team by email or phone:
                  </>
                }
                details={
                  <>
                    <p>
                      <strong className="text-forest-950">Office Line:</strong>{' '}
                      <a href={SITE_CONTACT.officeHref} className="text-leaf-600 font-semibold hover:underline">
                        {SITE_CONTACT.officeDisplay}
                      </a>
                    </p>
                    <p>
                      <strong className="text-forest-950">24/7 Helpline:</strong>{' '}
                      <a href={SITE_CONTACT.helplineHref} className="text-leaf-600 font-semibold hover:underline">
                        {SITE_CONTACT.helplineDisplay}
                      </a>
                    </p>
                    <p>
                      <strong className="text-forest-950">Email:</strong>{' '}
                      <a
                        href={`${SITE_CONTACT.emailHref}?subject=${encodeURIComponent(
                          `Donation Pledge: $${effectiveAmount}${frequencySuffix}`
                        )}&body=${encodeURIComponent(
                          `Donor: ${donorName}\nEmail: ${donorEmail}\nPhone: ${donorPhone || 'Not provided'}\nPledge: $${effectiveAmount}${frequencySuffix}\nNote: ${donorNote || 'None'}`
                        )}`}
                        className="text-leaf-600 font-semibold hover:underline"
                      >
                        {SITE_CONTACT.email}
                      </a>
                    </p>
                  </>
                }
                onClose={onClose}
              />
            )}
          </div>
        )}

        {/* TAB 2: Mail / Check */}
        {activeTab === 'check' && (
          <div className="space-y-5">
            <div className="bg-sand-50 rounded-2xl p-6 border border-forest-950/10 space-y-3">
              <h4 className="font-display text-lg text-forest-950">Make Checks Payable To:</h4>
              <p className="font-bold text-leaf-600 text-base">{SITE_CONTACT.orgName}</p>
              <div className="border-t border-forest-950/10 pt-3 text-sm text-forest-900/80 space-y-1">
                <p className="font-semibold text-forest-950">Mailing Address:</p>
                <p>{SITE_CONTACT.orgName}</p>
                <p>{SITE_CONTACT.street}</p>
                <p>{SITE_CONTACT.cityStateZip}</p>
              </div>
              <p className="text-xs text-forest-900/70 pt-2 border-t border-forest-950/10">
                Please include a return address or email address on your check memo so we can send your official 501(c)(3) tax acknowledgment letter.
              </p>
            </div>
            <div className="flex flex-wrap justify-between items-center gap-2 bg-sand-100 p-4 rounded-xl text-xs text-forest-900/80">
              <span>Questions regarding check donations?</span>
              <div className="flex flex-wrap items-center gap-3">
                <a href={SITE_CONTACT.officeHref} className="font-bold text-leaf-600 underline">
                  Office: {SITE_CONTACT.officeDisplay}
                </a>
                <a href={SITE_CONTACT.helplineHref} className="font-bold text-forest-950 underline">
                  24/7: {SITE_CONTACT.helplineDisplay}
                </a>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: In-Kind Support */}
        {activeTab === 'inkind' && (
          <div className="space-y-4">
            <p className="text-sm text-forest-900/80 leading-relaxed">
              We welcome high-need physical supplies for women arriving at our Drop-In Center:
            </p>
            <div className="grid sm:grid-cols-2 gap-3 text-xs text-forest-900/85">
              <div className="bg-sand-50 p-4 rounded-xl border border-forest-950/10">
                <strong className="block text-forest-950 text-sm mb-1">Hygiene &amp; Safety Essentials</strong>
                <p>Unopened toiletries, sanitary products, hair care, toothbrushes, body wash, lotions, and personal safety items.</p>
              </div>
              <div className="bg-sand-50 p-4 rounded-xl border border-forest-950/10">
                <strong className="block text-forest-950 text-sm mb-1">Clothing &amp; Footwear</strong>
                <p>New or gently used women&apos;s casual wear, clean underwear and socks (new only), jackets, and flat shoes.</p>
              </div>
              <div className="bg-sand-50 p-4 rounded-xl border border-forest-950/10">
                <strong className="block text-forest-950 text-sm mb-1">Transit &amp; Grocery Cards</strong>
                <p>TAP transit cards, grocery gift cards (Ralphs, Food 4 Less, Target), and meal vouchers.</p>
              </div>
              <div className="bg-sand-50 p-4 rounded-xl border border-forest-950/10">
                <strong className="block text-forest-950 text-sm mb-1">Drop-Off Location</strong>
                <p>
                  {SITE_CONTACT.fullAddress}
                  <br />
                  {SITE_CONTACT.hoursShort}
                </p>
              </div>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-3">
              <a
                href={SITE_CONTACT.amazonWishlistUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 px-5 rounded-full bg-clay-500 hover:bg-clay-600 text-white font-semibold text-center text-sm transition-colors cursor-pointer shadow-sm"
              >
                Shop Our Amazon Wishlist ↗
              </a>
              <a
                href={`${SITE_CONTACT.emailHref}?subject=In-Kind%20Donation%20Inquiry`}
                className="flex-1 py-3 px-5 rounded-full bg-forest-950 hover:bg-forest-900 text-white font-semibold text-center text-sm transition-colors cursor-pointer"
              >
                Email Drop-In Center for Delivery
              </a>
            </div>
          </div>
        )}
      </div>
    </ModalShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   2. Volunteer Modal Component
───────────────────────────────────────────────────────────── */

const EXTRA_VOLUNTEER_OPTIONS = [
  'Street Outreach',
  'Outreach & Event Support',
] as const;

function VolunteerModalComponent({
  defaultArea,
  onClose,
}: {
  defaultArea: string;
  onClose: () => void;
}) {
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const nameId = `${baseId}-name`;
  const emailId = `${baseId}-email`;
  const phoneId = `${baseId}-phone`;
  const areaId = `${baseId}-area`;
  const availabilityId = `${baseId}-availability`;
  const messageId = `${baseId}-message`;

  const baseOptions = [
    ...VOLUNTEER_AREAS.map((v) => v.title),
    ...EXTRA_VOLUNTEER_OPTIONS,
  ];
  const initialArea = defaultArea || VOLUNTEER_AREAS[0].title;
  const areaOptions = baseOptions.includes(initialArea)
    ? baseOptions
    : [initialArea, ...baseOptions];

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [area, setArea] = useState(initialArea);
  const [availability, setAvailability] = useState('Flexible');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ModalShell onClose={onClose} titleId={titleId} maxWidth="max-w-lg">
      {!submitted ? (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-2 pr-10">
            <span className="h-10 w-10 rounded-xl bg-clay-500/10 text-clay-500 flex items-center justify-center font-bold text-lg flex-shrink-0">
              ♥
            </span>
            <div>
              <h3 id={titleId} className="font-display text-2xl text-forest-950">
                Become a Volunteer
              </h3>
              <p className="text-xs text-forest-900/70">
                Join the RDS community on the frontline in Compton
              </p>
            </div>
          </div>

          <p className="text-sm text-forest-900/80 my-4 leading-relaxed">
            Whether you can serve meals, mentor a survivor, or share professional skills, there is a place for your heart at RDS.
          </p>

          <div className="space-y-4 mb-6">
            <div>
              <label htmlFor={nameId} className="block text-xs font-semibold text-forest-950 mb-1">
                Your Name *
              </label>
              <input
                id={nameId}
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm text-forest-950 outline-none focus:border-leaf-600"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor={emailId} className="block text-xs font-semibold text-forest-950 mb-1">
                  Email *
                </label>
                <input
                  id={emailId}
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm text-forest-950 outline-none focus:border-leaf-600"
                />
              </div>
              <div>
                <label htmlFor={phoneId} className="block text-xs font-semibold text-forest-950 mb-1">
                  Phone Number
                </label>
                <input
                  id={phoneId}
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(310) 000-0000"
                  className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm text-forest-950 outline-none focus:border-leaf-600"
                />
              </div>
            </div>

            <div>
              <label htmlFor={areaId} className="block text-xs font-semibold text-forest-950 mb-1">
                Area of Interest
              </label>
              <select
                id={areaId}
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm bg-white text-forest-950 outline-none focus:border-leaf-600"
              >
                {areaOptions.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor={availabilityId} className="block text-xs font-semibold text-forest-950 mb-1">
                Availability
              </label>
              <select
                id={availabilityId}
                value={availability}
                onChange={(e) => setAvailability(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm bg-white text-forest-950 outline-none focus:border-leaf-600"
              >
                <option value="Flexible">Flexible / As Needed</option>
                <option value="Weekdays (Morning / Afternoon)">Weekdays (Morning / Afternoon)</option>
                <option value="Weekends">Weekends</option>
                <option value="Monthly Events">Monthly Events &amp; Drives Only</option>
              </select>
            </div>

            <div>
              <label htmlFor={messageId} className="block text-xs font-semibold text-forest-950 mb-1">
                A Little About Yourself (Optional)
              </label>
              <textarea
                id={messageId}
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Any relevant experience or what draws you to this work..."
                className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm text-forest-950 outline-none focus:border-leaf-600"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-clay-500 hover:bg-clay-600 text-white font-semibold transition-colors shadow-md cursor-pointer"
          >
            Submit Volunteer Interest
          </button>
        </form>
      ) : (
        <SubmissionSuccess
          titleId={titleId}
          heading={`Thank You, ${name}!`}
          description={
            <>
              Your volunteer interest for <strong>{area}</strong> ({availability}) is ready. Please send or confirm directly with our coordinator at{' '}
              <a
                href={`${SITE_CONTACT.emailHref}?subject=${encodeURIComponent(
                  `Volunteer Interest: ${area}`
                )}&body=${encodeURIComponent(
                  `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nArea: ${area}\nAvailability: ${availability}\n\nNotes:\n${message || 'None'}`
                )}`}
                className="font-bold text-leaf-600 hover:underline"
              >
                {SITE_CONTACT.email}
              </a>{' '}
              or call our office at{' '}
              <a href={SITE_CONTACT.officeHref} className="font-bold text-leaf-600 hover:underline">
                {SITE_CONTACT.officeDisplay}
              </a>
              .
            </>
          }
          details={
            <>
              <p className="font-semibold text-forest-950">Volunteer Onboarding:</p>
              <p>
                New-volunteer orientation covers trauma-informed care and confidentiality guidelines at{' '}
                {SITE_CONTACT.fullAddress}.
              </p>
            </>
          }
          onClose={onClose}
        />
      )}
    </ModalShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   3. RSVP Modal Component
───────────────────────────────────────────────────────────── */

function RsvpModalComponent({
  event,
  onClose,
}: {
  event: EventData;
  onClose: () => void;
}) {
  const baseId = useId();
  const titleId = `${baseId}-title`;
  const nameId = `${baseId}-name`;
  const emailId = `${baseId}-email`;
  const phoneId = `${baseId}-phone`;
  const guestsId = `${baseId}-guests`;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [guests, setGuests] = useState('1');
  const [submitted, setSubmitted] = useState(false);

  const displaySchedule = event.schedule || event.date || 'Community Gathering';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <ModalShell onClose={onClose} titleId={titleId} maxWidth="max-w-lg">
      {!submitted ? (
        <form onSubmit={handleSubmit} className="p-6 sm:p-8">
          <div className="mb-4 pr-10">
            <span className="inline-block rounded-full bg-leaf-600/15 text-leaf-600 text-xs font-bold px-3 py-1 mb-2">
              Event RSVP
            </span>
            <h3 id={titleId} className="font-display text-2xl text-forest-950 leading-snug">
              {event.title}
            </h3>
            <div className="mt-2 text-xs text-forest-900/75 space-y-1">
              <p>
                <strong>Schedule:</strong> {displaySchedule}
                {event.time ? ` · ${event.time}` : ''}
              </p>
              {event.place && (
                <p>
                  <strong>Location:</strong> {event.place}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-3.5 mb-6">
            <div>
              <label htmlFor={nameId} className="block text-xs font-semibold text-forest-950 mb-1">
                Your Full Name *
              </label>
              <input
                id={nameId}
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm text-forest-950 outline-none focus:border-leaf-600"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor={emailId} className="block text-xs font-semibold text-forest-950 mb-1">
                  Email Address *
                </label>
                <input
                  id={emailId}
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm text-forest-950 outline-none focus:border-leaf-600"
                />
              </div>
              <div>
                <label htmlFor={phoneId} className="block text-xs font-semibold text-forest-950 mb-1">
                  Phone (Optional)
                </label>
                <input
                  id={phoneId}
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(310) 000-0000"
                  className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm text-forest-950 outline-none focus:border-leaf-600"
                />
              </div>
            </div>
            <div>
              <label htmlFor={guestsId} className="block text-xs font-semibold text-forest-950 mb-1">
                Number of Attendees
              </label>
              <select
                id={guestsId}
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl border border-forest-950/15 text-sm bg-white text-forest-950 outline-none focus:border-leaf-600"
              >
                <option value="1">1 person (Just me)</option>
                <option value="2">2 people</option>
                <option value="3">3 people</option>
                <option value="4+">4+ people (Group / Delegation)</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-clay-500 hover:bg-clay-600 text-white font-semibold transition-colors shadow-md cursor-pointer"
          >
            Confirm RSVP
          </button>
        </form>
      ) : (
        <SubmissionSuccess
          titleId={titleId}
          heading="RSVP Details Prepared!"
          description={
            <>
              Thank you, <strong>{name}</strong>. Your RSVP details are noted below:
            </>
          }
          details={
            <>
              <p className="font-bold text-forest-950 text-sm">{event.title}</p>
              <p>
                <strong>Schedule:</strong> {displaySchedule}
                {event.time ? ` · ${event.time}` : ''}
              </p>
              {event.place && (
                <p>
                  <strong>Location:</strong> {event.place}
                </p>
              )}
              <p>
                <strong>Party size:</strong> {guests} attendee(s)
              </p>
            </>
          }
          footerNote={
            <>
              To confirm attendance or ask event questions directly, email{' '}
              <a
                href={`${SITE_CONTACT.emailHref}?subject=${encodeURIComponent(
                  `Event RSVP: ${event.title}`
                )}&body=${encodeURIComponent(
                  `Name: ${name}\nEmail: ${email}\nPhone: ${phone || 'Not provided'}\nAttendees: ${guests}\nEvent: ${event.title} (${displaySchedule})`
                )}`}
                className="font-semibold text-leaf-600 hover:underline"
              >
                {SITE_CONTACT.email}
              </a>{' '}
              or call{' '}
              <a href={SITE_CONTACT.officeHref} className="font-semibold text-leaf-600 hover:underline">
                {SITE_CONTACT.officeDisplay}
              </a>
              .
            </>
          }
          onClose={onClose}
          closeLabel="Done"
        />
      )}
    </ModalShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   4. Blog / Article Modal Component
───────────────────────────────────────────────────────────── */

function BlogModalComponent({
  article,
  onClose,
}: {
  article: BlogArticleData;
  onClose: () => void;
}) {
  const titleId = useId();
  const paragraphs =
    article.content && article.content.length > 0
      ? article.content
      : article.summary
        ? [article.summary]
        : [
            'Restoration Diversion Services operates at the intersection of community trust and survivor empowerment on Long Beach Boulevard in Compton, providing a safe, stigma-free sanctuary where women can take their next steps toward independence.',
          ];

  const badgeText = article.date ? `${article.tag} · ${article.date}` : article.tag;
  const sourceName =
    article.source ||
    (article.href?.includes('citypridemagazine') || article.href?.includes('pixieset.com')
      ? 'City Pride Magazine'
      : 'External Publication');

  return (
    <ModalShell onClose={onClose} titleId={titleId} maxWidth="max-w-2xl">
      <ModalImageHeader
        img={article.img}
        title={article.title}
        titleId={titleId}
        badge={badgeText}
      />

      <div className="p-6 sm:p-8 max-h-[55vh] overflow-y-auto">
        {article.source && !article.href && (
          <p className="text-xs font-semibold uppercase tracking-wider text-leaf-600 mb-3">
            Source: {article.source}
          </p>
        )}
        <div className="space-y-4 text-forest-900/85 leading-relaxed text-sm sm:text-base">
          {paragraphs.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {article.href && (
          <div className="mt-6 pt-6 border-t border-forest-950/10 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-forest-900/70">Featured in {sourceName}</span>
            <a
              href={article.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-leaf-600 hover:text-forest-950 transition-colors"
            >
              Read full article on {sourceName} ↗
            </a>
          </div>
        )}
      </div>
    </ModalShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   5. Contact / Help Modal Component
───────────────────────────────────────────────────────────── */

function ContactModalComponent({
  defaultSubject,
  onClose,
}: {
  defaultSubject: string;
  onClose: () => void;
}) {
  const titleId = useId();

  return (
    <ModalShell onClose={onClose} titleId={titleId} maxWidth="max-w-xl">
      <div className="bg-sand-50 px-6 sm:px-8 pt-6 pb-5 border-b border-forest-950/10">
        <div className="flex items-center gap-3 pr-10 mb-4">
          <span className="h-10 w-10 rounded-xl bg-forest-950 text-olive-400 flex items-center justify-center flex-shrink-0">
            <PhoneIcon className="h-5 w-5" />
          </span>
          <div>
            <h3 id={titleId} className="font-display text-2xl text-forest-950">
              Reach Out Confidentially
            </h3>
            <p className="text-xs text-forest-900/70">
              Free · 100% Confidential · No Referral Needed
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3 border border-forest-950/10">
          <div>
            <p className="text-xs font-bold text-forest-950">24/7 Confidential Helpline</p>
            <p className="text-base font-display text-leaf-600 font-bold">
              {SITE_CONTACT.helplineDisplay}
            </p>
          </div>
          <a
            href={SITE_CONTACT.helplineHref}
            className="px-4 py-2 rounded-full bg-clay-500 hover:bg-clay-600 text-white text-xs font-semibold transition-colors"
          >
            Call Now
          </a>
        </div>
      </div>

      <ConfidentialContactForm
        variant="compact"
        defaultTopic={defaultSubject || 'General Support Inquiry'}
        embedded
      />
    </ModalShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   6. Past Event Modal Component
───────────────────────────────────────────────────────────── */

function PastEventModalComponent({
  event,
  onClose,
}: {
  event: PastEventData;
  onClose: () => void;
}) {
  const titleId = useId();

  return (
    <ModalShell onClose={onClose} titleId={titleId} maxWidth="max-w-xl">
      <ModalImageHeader
        img={event.img}
        title={event.title}
        titleId={titleId}
        badge={`${event.tag} · ${event.date}`}
        badgeClassName="bg-white/20 text-white backdrop-blur"
      />
      <div className="p-6 sm:p-8">
        <p className="text-forest-900/80 leading-relaxed text-sm sm:text-base mb-6">
          {event.description ||
            'RDS brought together community members, survivors, advocates, and regional partners for this milestone gathering in Compton.'}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-full bg-forest-950 hover:bg-forest-900 text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
    </ModalShell>
  );
}

/* ─────────────────────────────────────────────────────────────
   7. Team Member Bio Modal Component
───────────────────────────────────────────────────────────── */

function TeamModalComponent({
  member,
  onClose,
}: {
  member: TeamMemberData;
  onClose: () => void;
}) {
  const titleId = useId();

  return (
    <ModalShell onClose={onClose} titleId={titleId} maxWidth="max-w-md">
      <div className="p-6 sm:p-8 text-center">
        <div className="w-28 h-28 mx-auto rounded-full overflow-hidden shadow-lg mb-4 ring-4 ring-leaf-600/20">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={member.img}
            alt={member.name}
            className="w-full h-full object-cover object-top"
          />
        </div>
        <h3 id={titleId} className="font-display text-2xl text-forest-950 mb-1">
          {member.name}
        </h3>
        <p className="text-sm font-semibold text-leaf-600 mb-4">{member.role}</p>
        <p className="text-sm text-forest-900/80 leading-relaxed mb-6 text-left">
          {member.bio}
        </p>
        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-full bg-forest-950 hover:bg-forest-900 text-white font-semibold text-sm transition-colors cursor-pointer"
        >
          Close
        </button>
      </div>
    </ModalShell>
  );
}
