'use client';
import React, { useState, useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import AppImage from '@/components/ui/AppImage';

/* ── Tier data ── */
interface BoxTier {
  id: string;
  tierKey: string;
  price: string;
  priceNum: number;
  frontPattern: string; // tailwind bg
  frontAccent: string;
  ribbonColor: string;
  image: string;
  hasBadge?: boolean;
}

const TIERS: BoxTier[] = [
  {
    id: 'tier-25',
    tierKey: 't1',
    price: '$30',
    priceNum: 30,
    frontPattern: 'bg-neutral-mid',
    frontAccent: 'border-accent/40',
    ribbonColor: '#3B7A57', // Sage green
    image: "https://images.unsplash.com/photo-1725947229754-153c4d77ed71",
    hasBadge: true
  },
  {
    id: 'tier-50',
    tierKey: 't2',
    price: '$60',
    priceNum: 60,
    frontPattern: 'bg-neutral-card',
    frontAccent: 'border-accent/60',
    ribbonColor: '#0D9488', // Mint Teal
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_16a88d49e-1772210001066.png",
    hasBadge: true
  },
  {
    id: 'tier-100',
    tierKey: 't3',
    price: '$120',
    priceNum: 120,
    frontPattern: 'bg-[#121824]',
    frontAccent: 'border-accent',
    ribbonColor: '#0F766E', // Deep Teal
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1096a7aac-1772210000881.png"
  },
  {
    id: 'tier-corp',
    tierKey: 't4',
    price: 'From $80',
    priceNum: 80,
    frontPattern: 'bg-neutral-mid',
    frontAccent: 'border-accent/30',
    ribbonColor: '#F3F4F6', // Light gray/cream
    image: "https://images.unsplash.com/photo-1725556317623-2f9966d78204",
    hasBadge: true
  },
  {
    id: 'tier-bday',
    tierKey: 't5',
    price: '$40',
    priceNum: 40,
    frontPattern: 'bg-[#102A3A]',
    frontAccent: 'border-accent/50',
    ribbonColor: '#14B8A6', // Teal
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_199a427b0-1772104029283.png",
    hasBadge: true
  },
  {
    id: 'tier-mystery',
    tierKey: 't6',
    price: '$50',
    priceNum: 50,
    frontPattern: 'bg-gradient-to-br from-neutral-mid to-[#121824]',
    frontAccent: 'border-accent/30',
    ribbonColor: '#06B6D4', // Accent Teal
    image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c8c6d7e2-1772210002517.png"
  }
];

/* ── Geometric pattern SVGs per tier ── */
function TierPattern({ tier }: { tier: BoxTier }) {
  const strokeColor = 'var(--accent)';
  return (
    <div className="absolute inset-0 pointer-events-none text-accent/20">
      <svg viewBox="0 0 120 120" className="w-full h-full opacity-20">
        {[0, 1, 2, 3].map((i) =>
          [0, 1, 2, 3].map((j) => (
            <rect
              key={`${i}-${j}`}
              x={i * 30 + 5}
              y={j * 30 + 5}
              width="20"
              height="20"
              transform={`rotate(${(i + j) * 15} ${i * 30 + 15} ${j * 30 + 15})`}
              fill="none"
              stroke={strokeColor}
              strokeWidth="0.8"
            />
          ))
        )}
      </svg>
    </div>
  );
}

/* ── Single flip card ── */
function FlipCard({ tier, onSelect }: { tier: BoxTier; onSelect: (t: BoxTier) => void }) {
  const [flipped, setFlipped] = useState(false);
  const t = useTranslations('gallery');
  const tTiers = useTranslations('tiers');

  const name = tTiers(`${tier.tierKey}.name`);
  const tagline = tTiers(`${tier.tierKey}.tagline`);
  const badge = tier.hasBadge ? tTiers(`${tier.tierKey}.badge`) : null;
  const imageAlt = tTiers(`${tier.tierKey}.imageAlt`);
  const contents = tTiers.raw(`${tier.tierKey}.contents`) as string[];

  return (
    <div
      className={`flip-card h-72 sm:h-80 ${flipped ? 'flipped' : ''}`}
      onClick={() => setFlipped((f) => !f)}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      role="button"
      aria-label={`View ${name} details`}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && setFlipped((f) => !f)}
    >
      <div className="flip-card-inner w-full h-full">
        {/* ── FRONT: closed box ── */}
        <div className={`flip-front ${tier.frontPattern} border ${tier.frontAccent} gold-glow`}>
          <TierPattern tier={tier} />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6">
            {/* Bow SVG */}
            <svg viewBox="0 0 60 40" className="w-16 h-10 opacity-70" style={{ color: tier.ribbonColor }}>
              <path d="M30 20 L10 5 L5 15 L30 20 L55 15 L50 5 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <path d="M30 20 L10 35 L5 25 L30 20 L55 25 L50 35 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
              <circle cx="30" cy="20" r="4" fill="currentColor" />
            </svg>

            {/* Price badge */}
            <div
              className="px-4 py-1.5 rounded-lg border text-sm font-bold"
              style={{ borderColor: tier.ribbonColor, color: tier.ribbonColor }}
            >
              {tier.price}
            </div>

            <div className="text-center">
              <p className="font-display text-lg font-semibold text-text-primary">{name}</p>
              <p className="text-xs text-text-secondary mt-1">{tagline}</p>
            </div>

            {badge && (
              <span className="absolute top-4 right-4 tier-badge bg-accent text-white px-2.5 py-1 rounded-lg">
                {badge}
              </span>
            )}

            <p className="absolute bottom-4 text-xs text-text-muted tracking-widest">{t('hoverPrompt')}</p>
          </div>
        </div>

        {/* ── BACK: opened box ── */}
        <div className="flip-back bg-neutral-mid border border-border-color">
          <div className="absolute inset-0 overflow-hidden">
            <AppImage
              src={tier.image}
              alt={imageAlt}
              fill
              className="object-cover opacity-20"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-mid via-neutral-mid/95 to-transparent" />
          <div className="absolute inset-0 p-5 flex flex-col justify-between">
            <div>
              <p className="font-display text-text-primary font-bold text-base mb-3">{name}</p>
              <ul className="space-y-1.5">
                {contents.slice(0, 4).map((item) => (
                  <li key={item} className="text-xs text-text-secondary flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-accent flex-shrink-0" />
                    {item}
                  </li>
                ))}
                {contents.length > 4 && (
                  <li className="text-xs text-text-muted italic">+ {contents.length - 4} more…</li>
                )}
              </ul>
            </div>
            <button
              className="w-full bg-accent hover:bg-accent-hover text-white font-bold text-sm py-2.5 rounded-lg transition-colors duration-200"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(tier);
              }}
            >
              {t('seeDetails')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Detail slide panel ── */
function DetailPanel({ tier, onClose }: { tier: BoxTier; onClose: () => void }) {
  const t = useTranslations('gallery');
  const tTiers = useTranslations('tiers');

  const name = tTiers(`${tier.tierKey}.name`);
  const tagline = tTiers(`${tier.tierKey}.tagline`);
  const imageAlt = tTiers(`${tier.tierKey}.imageAlt`);
  const contents = tTiers.raw(`${tier.tierKey}.contents`) as string[];
  const ribbonLabel = tTiers(`${tier.tierKey}.ribbonLabel`);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-neutral-base/80 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Panel */}
      <div className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-neutral-mid border-l border-border-color panel-enter shadow-2xl overflow-y-auto">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-lg bg-neutral-card/60 hover:bg-neutral-card transition-colors text-text-primary border border-border-color"
          aria-label={t('modalClose')}
        >
          ✕
        </button>

        {/* Hero image */}
        <div className="relative h-56 overflow-hidden">
          <AppImage
            src={tier.image}
            alt={imageAlt}
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-mid to-transparent" />
          <div className="absolute bottom-4 left-6">
            <span
              className="tier-badge px-3 py-1.5 rounded-lg text-white"
              style={{ backgroundColor: tier.ribbonColor }}
            >
              {tier.price}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h2 className="font-display text-2xl font-bold text-text-primary mb-1">{name}</h2>
          <p className="text-text-secondary text-sm italic mb-6">{tagline}</p>

          {/* Contents */}
          <h3 className="font-semibold text-text-primary text-xs uppercase tracking-widest mb-3">{t('modalInside')}</h3>
          <ul className="space-y-2.5 mb-6">
            {contents.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-text-secondary">
                <span className="w-5 h-5 rounded-lg border border-accent/40 flex items-center justify-center flex-shrink-0 bg-accent/5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                </span>
                {item}
              </li>
            ))}
          </ul>

          {/* Ribbon */}
          <div className="flex items-center gap-3 p-4 rounded-lg bg-neutral-card border border-border-color mb-6">
            <div
              className="w-8 h-8 rounded-lg border-2 border-border-color flex-shrink-0"
              style={{ backgroundColor: tier.ribbonColor }}
            />
            <div>
              <p className="text-xs font-semibold text-text-primary uppercase tracking-widest">{t('modalRibbon')}</p>
              <p className="text-sm text-text-secondary">{ribbonLabel}</p>
            </div>
          </div>

          {/* CTA */}
          <button
            id="order-flow"
            className="w-full bg-accent hover:bg-accent-hover text-white font-bold text-base py-4 rounded-lg transition-colors duration-200 cta-pulse mb-3"
          >
            {t('modalCTA', { price: tier.price })}
          </button>
          <p className="text-center text-xs text-text-muted">
            {t('modalSubtext')}
          </p>
        </div>
      </div>
    </>
  );
}

/* ── Main gallery ── */
export default function GiftBoxGallery() {
  const t = useTranslations('gallery');
  const [selectedTier, setSelectedTier] = useState<BoxTier | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal');
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="drops" ref={sectionRef} className="py-24 bg-neutral-base relative">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center reveal">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/25 bg-accent/5 mb-6">
          <span className="tier-badge text-accent">{t('badge')}</span>
        </div>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-text-primary mb-4">
          {t('title')}<span className="italic text-accent">{t('titleItalic')}</span>
        </h2>
        <p className="text-text-secondary text-lg max-w-xl mx-auto">
          {t('subtitle')}
        </p>
      </div>

      {/* Masonry grid */}
      <div className="max-w-7xl mx-auto px-6">
        {/* Row 1 — 3 cols */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
          {TIERS.slice(0, 3).map((tier, i) => (
            <div key={tier.id} className={`reveal reveal-delay-${i + 1}`}>
              <FlipCard tier={tier} onSelect={setSelectedTier} />
            </div>
          ))}
        </div>
        {/* Row 2 — asymmetric: 1 wide + 2 narrow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          <div className="lg:col-span-3 reveal reveal-delay-1">
            <FlipCard tier={TIERS[3]} onSelect={setSelectedTier} />
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 gap-5">
            {TIERS.slice(4).map((tier, i) => (
              <div key={tier.id} className={`reveal reveal-delay-${i + 2}`}>
                <FlipCard tier={tier} onSelect={setSelectedTier} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Detail panel */}
      {selectedTier && (
        <DetailPanel tier={selectedTier} onClose={() => setSelectedTier(null)} />
      )}
    </section>
  );
}
