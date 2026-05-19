'use client';
import React, { useState, useRef, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';

/* ── Tier data ── */
interface BoxTier {
  id: string;
  tier: string;
  price: string;
  priceNum: number;
  tagline: string;
  frontPattern: string; // tailwind bg
  frontAccent: string;
  contents: string[];
  ribbonColor: string;
  ribbonLabel: string;
  image: string;
  imageAlt: string;
  badge?: string;
}

const TIERS: BoxTier[] = [
{
  id: 'tier-25',
  tier: 'The Quick Win',
  price: '$25',
  priceNum: 25,
  tagline: 'For the light-change decision',
  frontPattern: 'bg-obsidian-mid',
  frontAccent: 'border-gold/40',
  contents: ['Single-origin dark chocolate bar', 'Handwritten gift card', 'Satin ribbon in 3 colors', 'Branded tissue paper'],
  ribbonColor: '#D4AF37',
  ribbonLabel: 'Champagne Gold',
  image: "https://images.unsplash.com/photo-1725947229754-153c4d77ed71",
  imageAlt: 'Small elegant gift box with gold ribbon on cream background',
  badge: 'Most Popular'
},
{
  id: 'tier-50',
  tier: 'The Statement',
  price: '$50',
  priceNum: 50,
  tagline: 'Arrives before the apology',
  frontPattern: 'bg-obsidian-card',
  frontAccent: 'border-magenta/40',
  contents: ['Hand-poured soy candle (8 oz)', 'Artisan chocolate assortment', 'Mini succulent in foil pot', 'Handwritten gift card', 'Velvet ribbon in 5 colors'],
  ribbonColor: '#E91E63',
  ribbonLabel: 'Ribbon Magenta',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_16a88d49e-1772210001066.png",
  imageAlt: 'Medium luxury gift box opened to reveal candle and chocolates',
  badge: 'Best Value'
},
{
  id: 'tier-100',
  tier: 'The Impression',
  price: '$100',
  priceNum: 100,
  tagline: 'Closes deals. Fixes Fridays.',
  frontPattern: 'bg-[#1E1A30]',
  frontAccent: 'border-gold',
  contents: ['Premium skincare duo', 'Reserve single-origin chocolate', 'Hand-poured candle (12 oz)', 'Silk ribbon in 6 colors', 'Custom gift note on card stock', 'Branded outer sleeve'],
  ribbonColor: '#D4AF37',
  ribbonLabel: 'Full Gold',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1096a7aac-1772210000881.png",
  imageAlt: 'Large premium gift box with luxury contents including skincare and chocolates'
},
{
  id: 'tier-corp',
  tier: 'Corporate Custom',
  price: 'From $60',
  priceNum: 60,
  tagline: 'Your logo. Their memory.',
  frontPattern: 'bg-obsidian-deep',
  frontAccent: 'border-cream/20',
  contents: ['Custom branded outer box', 'Logo-stamped ribbon', 'Choose 4–6 items from premium catalog', 'Personalized gift cards (bulk)', 'Dedicated pickup lane scheduling'],
  ribbonColor: '#FFF8E7',
  ribbonLabel: 'Cream + Brand Color',
  image: "https://images.unsplash.com/photo-1725556317623-2f9966d78204",
  imageAlt: 'Stacked corporate gift boxes with custom branding and ribbon',
  badge: 'Bulk Orders'
},
{
  id: 'tier-bday',
  tier: 'The Party Starter',
  price: '$35',
  priceNum: 35,
  tagline: 'Grab it. Go. Look incredible.',
  frontPattern: 'bg-[#1A1A35]',
  frontAccent: 'border-magenta/60',
  contents: ['Confetti balloon bouquet (3)', 'Birthday cake truffle box (6 pc)', 'Glitter card + envelope', 'Metallic ribbon — pick your color'],
  ribbonColor: '#E91E63',
  ribbonLabel: 'Party Magenta',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_199a427b0-1772104029283.png",
  imageAlt: 'Colorful birthday gift box with balloon and confetti decorations',
  badge: 'Teen Fav'
},
{
  id: 'tier-mystery',
  tier: 'The Mystery Box',
  price: '$45',
  priceNum: 45,
  tagline: 'We pick. You surprise.',
  frontPattern: 'bg-gradient-to-br from-obsidian-mid to-[#1E1A30]',
  frontAccent: 'border-gold/30',
  contents: ['Curated by our team weekly', 'Always 5+ items', 'Seasonal theme revealed at pickup', 'Guaranteed retail value $80+'],
  ribbonColor: '#D4AF37',
  ribbonLabel: 'Surprise Gold',
  image: "https://img.rocket.new/generatedImages/rocket_gen_img_1c8c6d7e2-1772210002517.png",
  imageAlt: 'Mysterious sealed gift box with question mark and gold ribbon'
}];


/* ── Geometric pattern SVGs per tier ── */
function TierPattern({ tier }: {tier: BoxTier;}) {
  const patterns: Record<string, React.ReactNode> = {
    'tier-25':
    <svg viewBox="0 0 120 120" className="w-full h-full opacity-25">
        {[0, 1, 2, 3].map((i) =>
      [0, 1, 2, 3].map((j) =>
      <polygon
        key={`${i}-${j}`}
        points={`${i * 30 + 15},${j * 30 + 5} ${i * 30 + 25},${j * 30 + 20} ${i * 30 + 5},${j * 30 + 20}`}
        fill="none"
        stroke="#D4AF37"
        strokeWidth="0.8" />

      )
      )}
      </svg>,

    'tier-50':
    <svg viewBox="0 0 120 120" className="w-full h-full opacity-20">
        {[0, 1, 2].map((i) =>
      [0, 1, 2].map((j) =>
      <polygon
        key={`${i}-${j}`}
        points={`${i * 40 + 20},${j * 40 + 5} ${i * 40 + 38},${j * 40 + 15} ${i * 40 + 38},${j * 40 + 35} ${i * 40 + 20},${j * 40 + 45} ${i * 40 + 2},${j * 40 + 35} ${i * 40 + 2},${j * 40 + 15}`}
        fill="none"
        stroke="#E91E63"
        strokeWidth="0.8" />

      )
      )}
      </svg>

  };
  return (
    <div className="absolute inset-0 pointer-events-none">
      {patterns[tier.id] ??
      <svg viewBox="0 0 120 120" className="w-full h-full opacity-20">
          {[0, 1, 2, 3].map((i) =>
        [0, 1, 2, 3].map((j) =>
        <rect
          key={`${i}-${j}`}
          x={i * 30 + 5}
          y={j * 30 + 5}
          width="20"
          height="20"
          transform={`rotate(${(i + j) * 15} ${i * 30 + 15} ${j * 30 + 15})`}
          fill="none"
          stroke="#D4AF37"
          strokeWidth="0.8" />

        )
        )}
        </svg>
      }
    </div>);

}

/* ── Single flip card ── */
function FlipCard({ tier, onSelect }: {tier: BoxTier;onSelect: (t: BoxTier) => void;}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      className={`flip-card h-72 sm:h-80 ${flipped ? 'flipped' : ''}`}
      onClick={() => setFlipped((f) => !f)}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      role="button"
      aria-label={`View ${tier.tier} gift box contents`}
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && setFlipped((f) => !f)}>
      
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
              className="px-4 py-1.5 rounded-full border text-sm font-bold"
              style={{ borderColor: tier.ribbonColor, color: tier.ribbonColor }}>
              
              {tier.price}
            </div>

            <div className="text-center">
              <p className="font-display text-lg font-semibold text-cream">{tier.tier}</p>
              <p className="text-xs text-cream/50 mt-1">{tier.tagline}</p>
            </div>

            {tier.badge &&
            <span className="absolute top-4 right-4 tier-badge bg-magenta text-white px-2.5 py-1 rounded-full">
                {tier.badge}
              </span>
            }

            <p className="absolute bottom-4 text-xs text-cream/30 tracking-widest">HOVER TO OPEN</p>
          </div>
        </div>

        {/* ── BACK: opened box ── */}
        <div className="flip-back bg-cream">
          <div className="absolute inset-0 overflow-hidden">
            <AppImage
              src={tier.image}
              alt={tier.imageAlt}
              fill
              className="object-cover opacity-30" />
            
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-cream via-cream/90 to-cream/60" />
          <div className="absolute inset-0 p-5 flex flex-col justify-between">
            <div>
              <p className="font-display text-obsidian font-bold text-base mb-2">{tier.tier}</p>
              <ul className="space-y-1">
                {tier.contents.slice(0, 4).map((item) =>
                <li key={item} className="text-xs text-obsidian/70 flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-gold flex-shrink-0" />
                    {item}
                  </li>
                )}
                {tier.contents.length > 4 &&
                <li className="text-xs text-obsidian/50 italic">+ {tier.contents.length - 4} more…</li>
                }
              </ul>
            </div>
            <button
              className="w-full bg-magenta hover:bg-magenta-dark text-white font-bold text-sm py-2.5 rounded-xl transition-colors duration-200"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(tier);
              }}>
              
              See Full Details →
            </button>
          </div>
        </div>
      </div>
    </div>);

}

/* ── Detail slide panel ── */
function DetailPanel({ tier, onClose }: {tier: BoxTier;onClose: () => void;}) {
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
        className="fixed inset-0 z-40 bg-obsidian-deep/70 backdrop-blur-sm"
        onClick={onClose} />
      
      {/* Panel */}
      <div className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-cream panel-enter shadow-2xl overflow-y-auto">
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 flex items-center justify-center rounded-full bg-obsidian/10 hover:bg-obsidian/20 transition-colors text-obsidian"
          aria-label="Close panel">
          
          ✕
        </button>

        {/* Hero image */}
        <div className="relative h-56 overflow-hidden">
          <AppImage
            src={tier.image}
            alt={tier.imageAlt}
            fill
            className="object-cover" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-cream to-transparent" />
          <div className="absolute bottom-4 left-6">
            <span
              className="tier-badge px-3 py-1.5 rounded-full text-white"
              style={{ backgroundColor: tier.ribbonColor === '#FFF8E7' ? '#1A1A2E' : tier.ribbonColor }}>
              
              {tier.price}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h2 className="font-display text-2xl font-bold text-obsidian mb-1">{tier.tier}</h2>
          <p className="text-obsidian/50 text-sm italic mb-6">{tier.tagline}</p>

          {/* Contents */}
          <h3 className="font-semibold text-obsidian text-sm uppercase tracking-widest mb-3">What's Inside</h3>
          <ul className="space-y-2 mb-6">
            {tier.contents.map((item) =>
            <li key={item} className="flex items-center gap-3 text-sm text-obsidian/80">
                <span className="w-5 h-5 rounded-full border border-gold flex items-center justify-center flex-shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                </span>
                {item}
              </li>
            )}
          </ul>

          {/* Ribbon */}
          <div className="flex items-center gap-3 p-4 rounded-2xl bg-obsidian/5 border border-obsidian/10 mb-6">
            <div
              className="w-8 h-8 rounded-full border-2 border-obsidian/10 flex-shrink-0"
              style={{ backgroundColor: tier.ribbonColor }} />
            
            <div>
              <p className="text-xs font-semibold text-obsidian uppercase tracking-widest">Ribbon Color</p>
              <p className="text-sm text-obsidian/60">{tier.ribbonLabel}</p>
            </div>
          </div>

          {/* CTA */}
          <button
            id="order-flow"
            className="w-full bg-magenta hover:bg-magenta-dark text-white font-bold text-base py-4 rounded-2xl transition-colors duration-200 cta-pulse mb-3">
            
            Order From Your Car — {tier.price}
          </button>
          <p className="text-center text-xs text-obsidian/40">
            Ready in 4 minutes · Drive-through pickup · No parking needed
          </p>
        </div>
      </div>
    </>);

}

/* ── Main gallery ── */
export default function GiftBoxGallery() {
  const [selectedTier, setSelectedTier] = useState<BoxTier | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.reveal');
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <section id="drops" ref={sectionRef} className="py-24 bg-obsidian relative">
      {/* Section header */}
      <div className="max-w-7xl mx-auto px-6 mb-16 text-center reveal">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/25 bg-gold/5 mb-6">
          <span className="tier-badge text-gold">The Current Drop</span>
        </div>
        <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-cream mb-4">
          Hover to <span className="italic text-gold">unwrap</span>
        </h2>
        <p className="text-cream/50 text-lg max-w-xl mx-auto">
          Every box is closed until curiosity opens it. Tap any card to see what's inside.
        </p>
      </div>

      {/* Masonry grid */}
      <div className="max-w-7xl mx-auto px-6">
        {/* Row 1 — 3 cols */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
          {TIERS.slice(0, 3).map((tier, i) =>
          <div key={tier.id} className={`reveal reveal-delay-${i + 1}`}>
              <FlipCard tier={tier} onSelect={setSelectedTier} />
            </div>
          )}
        </div>
        {/* Row 2 — asymmetric: 1 wide + 2 narrow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          <div className="lg:col-span-3 reveal reveal-delay-1">
            <FlipCard tier={TIERS[3]} onSelect={setSelectedTier} />
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 gap-5">
            {TIERS.slice(4).map((tier, i) =>
            <div key={tier.id} className={`reveal reveal-delay-${i + 2}`}>
                <FlipCard tier={tier} onSelect={setSelectedTier} />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Detail panel */}
      {selectedTier &&
      <DetailPanel tier={selectedTier} onClose={() => setSelectedTier(null)} />
      }
    </section>);

}