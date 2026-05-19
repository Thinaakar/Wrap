'use client';
import React, { useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';

export default function HowItWorks() {
  const t = useTranslations('howItWorks');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef?.current?.querySelectorAll('.reveal');
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    els?.forEach(el => obs?.observe(el));
    return () => obs?.disconnect();
  }, []);

  const STEPS = [
    {
      num: '01',
      title: t('step1Title'),
      desc: t('step1Desc'),
      icon: (
        <svg viewBox="0 0 48 48" className="w-10 h-10 text-accent">
          <rect x="4" y="28" width="40" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
          <rect x="8" y="20" width="28" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="12" cy="40" r="4" fill="currentColor" />
          <circle cx="36" cy="40" r="4" fill="currentColor" />
          <rect x="18" y="22" width="8" height="8" rx="1" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      ),
      accent: 'from-accent/15 to-transparent',
    },
    {
      num: '02',
      title: t('step2Title'),
      desc: t('step2Desc'),
      icon: (
        <svg viewBox="0 0 48 48" className="w-10 h-10 text-accent">
          <rect x="8" y="12" width="32" height="28" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="8" y1="22" x2="40" y2="22" stroke="currentColor" strokeWidth="2" />
          <line x1="24" y1="12" x2="24" y2="40" stroke="currentColor" strokeWidth="2" />
          <circle cx="24" cy="17" r="3" fill="currentColor" />
        </svg>
      ),
      accent: 'from-accent/20 to-transparent',
    },
    {
      num: '03',
      title: t('step3Title'),
      desc: t('step3Desc'),
      icon: (
        <svg viewBox="0 0 48 48" className="w-10 h-10 text-accent">
          <polygon points="24,4 30,18 44,18 33,28 37,42 24,34 11,42 15,28 4,18 18,18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          <polyline points="16,24 22,30 32,18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      ),
      accent: 'from-accent/15 to-transparent',
    },
  ];

  return (
    <section id="how-it-works" ref={sectionRef} className="py-24 bg-neutral-base geo-tile relative">
      {/* Overlay */}
      <div className="absolute inset-0 bg-neutral-base/90 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/25 bg-accent/5 mb-6">
            <span className="tier-badge text-accent">{t('badge')}</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-text-primary">
            {t('title')}<span className="italic text-accent">{t('titleItalic')}</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {STEPS?.map((step, i) => (
            <div
              key={step?.num}
              className={`reveal reveal-delay-${i + 1} relative rounded-lg border border-border-color bg-neutral-mid p-8 gold-glow overflow-hidden`}
            >
              {/* Accent gradient */}
              <div className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${step?.accent} pointer-events-none`} />

              {/* Step number */}
              <div className="font-display text-6xl font-black text-accent/10 leading-none mb-4 select-none">
                {step?.num}
              </div>

              {/* Icon */}
              <div className="mb-5">{step?.icon}</div>

              <h3 className="font-display text-xl font-bold text-text-primary mb-3">{step?.title}</h3>
              <p className="text-text-secondary text-sm leading-relaxed">{step?.desc}</p>

              {/* Connector line (desktop) */}
              {i < STEPS?.length - 1 && (
                <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-accent/30">
                    <polyline points="9,6 15,12 9,18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Pickup hours */}
        <div className="reveal rounded-lg border border-border-color bg-neutral-card p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="tier-badge text-accent mb-2">{t('hoursBadge')}</p>
            <p className="font-display text-2xl font-bold text-text-primary">{t('hoursTitle')}</p>
            <p className="text-text-secondary text-sm mt-1">{t('hoursSub')}</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={() => document.getElementById('order-flow')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-accent hover:bg-accent-hover text-white font-bold text-sm px-7 py-3 rounded-lg transition-colors duration-200 text-center"
            >
              {t('orderCTA')}
            </button>
            <a
              href="#drops"
              className="border border-accent/40 hover:border-accent text-accent font-semibold text-sm px-7 py-3 rounded-lg transition-all duration-200 hover:bg-accent/5 text-center"
            >
              {t('viewTiers')}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
