'use client';

import React from 'react';
import Image from 'next/image';
import { PageHeader } from '@/components/PageHeader';
import { ArrowRightIcon, DynamicIcon } from '@/components/Icons';
import { useModal } from '@/components/ModalContext';
import {
  TEAM_MEMBERS,
  BOARD_MEMBERS,
  PARTNERS,
  ABOUT_VALUES,
  SITE_CONTACT,
} from '@/data/content';

export function TeamClient() {
  const { openTeamModal, openVolunteerModal, openContactModal } = useModal();

  return (
    <div>
      {/* 1. Hero */}
      <PageHeader
        eyebrow="Our Team"
        title="The people behind the mission"
        text="Meet the advocates, leaders, and community builders who dedicate their lives to standing with survivors of human trafficking in Compton."
        img="/gallery/graduation-1.jpg"
        imgPosition="center 25%"
      />

      {/* 2. RDS Team / The Staff */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14" data-reveal="true">
          <h2 className="font-display text-3xl sm:text-4xl text-forest-950 mb-2">
            RDS Team
          </h2>
          <p className="uppercase tracking-[0.2em] text-leaf-600 text-sm font-semibold mb-4">
            The Staff
          </p>
          <p className="text-forest-900/70 text-sm leading-relaxed">
            Every team member at RDS brings lived insight, trauma-informed care, and a deep personal commitment to walking alongside survivors.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl mx-auto" data-reveal="2">
          {TEAM_MEMBERS.map((member) => {
            const hasBio = Boolean(member.bio);
            const open = () =>
              openTeamModal({
                name: member.name,
                role: member.role,
                img: member.img,
                bio: member.bio,
              });

            const cardContent = (
              <>
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand-100">
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover object-top transition-transform duration-500 ${
                      hasBio ? 'group-hover:scale-105' : ''
                    }`}
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl text-forest-950 mb-1">{member.name}</h3>
                  {member.role && (
                    <p className="text-xs font-semibold text-leaf-600 uppercase tracking-wider mb-3">
                      {member.role}
                    </p>
                  )}
                  {hasBio && (
                    <>
                      <p className="text-sm text-forest-900/75 leading-relaxed mb-4 line-clamp-3">
                        {member.bio}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-leaf-600 group-hover:text-forest-950 transition-colors">
                        Read Full Bio <ArrowRightIcon className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                      </span>
                    </>
                  )}
                </div>
              </>
            );

            if (hasBio) {
              return (
                <button
                  key={member.name}
                  type="button"
                  onClick={open}
                  className="group bg-white rounded-3xl overflow-hidden shadow-lg border border-forest-950/5 transition-all hover:-translate-y-1 cursor-pointer text-left flex flex-col w-full"
                >
                  {cardContent}
                </button>
              );
            }

            return (
              <div
                key={member.name}
                className="bg-white rounded-3xl overflow-hidden shadow-lg border border-forest-950/5 transition-all flex flex-col"
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Board of Directors (right below The Staff) */}
      <section className="bg-forest-950 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14" data-reveal="true">
            <p className="uppercase tracking-[0.2em] text-olive-400 text-xs font-semibold mb-4">
              Governance
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-white mb-5">
              Board of Directors
            </h2>
            <p className="text-sand-100/75 leading-relaxed text-sm sm:text-base">
              RDS is governed by a volunteer Board of Directors who provide strategic oversight, fiduciary stewardship, and community accountability.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5" data-reveal="2">
            {BOARD_MEMBERS.map((member) => (
              <div
                key={member.name}
                className="bg-white/5 rounded-3xl overflow-hidden border border-white/10"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-sand-100">
                  <Image
                    src={member.img}
                    alt={member.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-5 text-center">
                  <h3 className="font-display text-lg text-white leading-snug">{member.name}</h3>
                  <p className="text-xs font-semibold text-olive-400 uppercase tracking-wider mt-1">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="text-sand-100/75 text-xs text-center mt-10">
            For board inquiries, contact us at{' '}
            <a
              href={SITE_CONTACT.emailHref}
              className="text-olive-400 hover:underline font-semibold"
            >
              {SITE_CONTACT.email}
            </a>
          </p>
        </div>
      </section>

      {/* 4. Our Values */}
      <section className="bg-sand-100 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14" data-reveal="true">
            <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-3">
              Our Values
            </p>
            <h2 className="font-display text-3xl sm:text-4xl text-forest-950">
              What guides everything we do
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6" data-reveal="2">
            {ABOUT_VALUES.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-3xl p-8 shadow-sm border border-forest-950/5"
              >
                <div className="h-12 w-12 rounded-2xl bg-leaf-600/10 text-leaf-600 flex items-center justify-center mb-5">
                  <DynamicIcon name={value.icon} className="h-6 w-6" />
                </div>
                <h3 className="font-display text-lg text-forest-950 mb-2">{value.title}</h3>
                <p className="text-sm text-forest-900/75 leading-relaxed">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Community Partners */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 py-20">
        <div className="text-center max-w-2xl mx-auto mb-14" data-reveal="true">
          <p className="uppercase tracking-[0.2em] text-leaf-600 text-xs font-semibold mb-3">
            Our Partners
          </p>
          <h2 className="font-display text-3xl sm:text-4xl text-forest-950 mb-4">
            Community collaborators
          </h2>
          <p className="text-forest-900/70 text-sm leading-relaxed">
            No one organization can meet every need. RDS serves as a bridge, connecting survivors with a larger network of partners and allies.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5" data-reveal="2">
          {PARTNERS.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center gap-4 bg-sand-50 rounded-2xl p-5 border border-forest-950/5"
            >
              <div className="h-10 w-10 rounded-xl bg-olive-400/15 text-olive-600 flex items-center justify-center flex-shrink-0">
                <DynamicIcon name={partner.icon} className="h-5 w-5" />
              </div>
              <span className="text-sm font-semibold text-forest-950">{partner.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Volunteer / Partner CTA */}
      <section className="mx-auto max-w-5xl px-5 sm:px-8 pb-16">
        <div className="bg-sand-50 rounded-3xl p-8 sm:p-10 border border-forest-950/5 flex flex-col md:flex-row items-center justify-between gap-6" data-reveal="true">
          <div>
            <h3 className="font-display text-2xl text-forest-950 mb-2">
              Want to support our work?
            </h3>
            <p className="text-sm text-forest-900/70">
              Volunteer at our Drop-In Center or partner with RDS in Compton.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openVolunteerModal()}
              className="rounded-full bg-forest-950 hover:bg-forest-900 text-white font-semibold px-7 py-3 text-sm transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer"
            >
              Volunteer With Us <ArrowRightIcon className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => openContactModal('Community Partnership Inquiry')}
              className="rounded-full border border-forest-950/20 hover:bg-sand-100 text-forest-950 font-semibold px-7 py-3 text-sm transition-colors whitespace-nowrap cursor-pointer"
            >
              Partner With RDS
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
