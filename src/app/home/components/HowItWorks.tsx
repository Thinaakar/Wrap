'use client';
import React, { useRef, useEffect } from 'react';

const STEPS = [
  {
    num: '01',
    title: 'Pull Up',
    desc: 'Roll into our drive-through lane. No parking, no walking, no waiting for the elevator.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10">
        <rect x="4" y="28" width="40" height="12" rx="4" fill="none" stroke="#D4AF37" strokeWidth="2" />
        <rect x="8" y="20" width="28" height="12" rx="3" fill="none" stroke="#D4AF37" strokeWidth="2" />
        <circle cx="12" cy="40" r="4" fill="#D4AF37" />
        <circle cx="36" cy="40" r="4" fill="#D4AF37" />
        <rect x="18" y="22" width="8" height="8" rx="1" fill="none" stroke="#D4AF37" strokeWidth="1.5" />
      </svg>
    ),
    accent: 'from-gold/20 to-transparent',
  },
  {
    num: '02',
    title: 'Pick Your Box',
    desc: 'Our window runner confirms your tier, ribbon color, and gift note while you stay in the car.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10">
        <rect x="8" y="12" width="32" height="28" rx="3" fill="none" stroke="#E91E63" strokeWidth="2" />
        <line x1="8" y1="22" x2="40" y2="22" stroke="#E91E63" strokeWidth="2" />
        <line x1="24" y1="12" x2="24" y2="40" stroke="#E91E63" strokeWidth="2" />
        <circle cx="24" cy="17" r="3" fill="#E91E63" />
      </svg>
    ),
    accent: 'from-magenta/20 to-transparent',
  },
  {
    num: '03',
    title: 'Done',
    desc: 'Boxed, ribboned, tagged, and in your passenger seat before the light changes. Seriously.',
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10">
        <polygon points="24,4 30,18 44,18 33,28 37,42 24,34 11,42 15,28 4,18 18,18" fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinejoin="round" />
        <polyline points="16,24 22,30 32,18" stroke="#D4AF37" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    accent: 'from-gold/20 to-transparent',
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef?.current?.querySelectorAll('.reveal');
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach(e => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.15 }
    );
    els?.forEach(el => obs?.observe(el));
    return () => obs?.disconnect();
  }, []);

  return (
    <section id="how-it-works" ref={sectionRef} className="py-24 bg-obsidian-deep geo-tile relative">
      {/* Overlay */}
      <div className="absolute inset-0 bg-obsidian-deep/85 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/25 bg-gold/5 mb-6">
            <span className="tier-badge text-gold">3 Steps. Under 4 Minutes.</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream">
            How it <span className="italic text-gold">works</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {STEPS?.map((step, i) => (
            <div
              key={step?.num}
              className={`reveal reveal-delay-${i + 1} relative rounded-3xl border border-gold/15 bg-obsidian-mid p-8 gold-glow overflow-hidden`}
            >
              {/* Accent gradient */}
              <div className={`absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${step?.accent} pointer-events-none`} />

              {/* Step number */}
              <div className="font-display text-6xl font-black text-gold/10 leading-none mb-4 select-none">
                {step?.num}
              </div>

              {/* Icon */}
              <div className="mb-5">{step?.icon}</div>

              <h3 className="font-display text-xl font-bold text-cream mb-3">{step?.title}</h3>
              <p className="text-cream/55 text-sm leading-relaxed">{step?.desc}</p>

              {/* Connector line (desktop) */}
              {i < STEPS?.length - 1 && (
                <div className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 z-10">
                  <svg viewBox="0 0 24 24" className="w-6 h-6 text-gold/30">
                    <polyline points="9,6 15,12 9,18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Pickup hours */}
        <div className="reveal rounded-3xl border border-gold/20 bg-obsidian-card p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="tier-badge text-gold mb-2">Drive-Through Hours</p>
            <p className="font-display text-2xl font-bold text-cream">Mon–Sat, 10am–8pm</p>
            <p className="text-cream/50 text-sm mt-1">Sunday drops: 12pm–6pm (limited inventory)</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href="#drops"
              className="bg-magenta hover:bg-magenta-dark text-white font-bold text-sm px-7 py-3 rounded-full transition-colors duration-200 text-center"
            >
              Order From Your Car
            </a>
            <a
              href="#tiers"
              className="border border-gold/40 hover:border-gold text-gold font-semibold text-sm px-7 py-3 rounded-full transition-all duration-200 hover:bg-gold/5 text-center"
            >
              View All Tiers
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}