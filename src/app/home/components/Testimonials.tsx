'use client';
import React, { useRef, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';

const TESTIMONIALS = [
{
  id: 1,
  quote: "I remembered our anniversary at a red light on Westheimer. Pulled into Wrap, was back on the road with a ribbon-wrapped box in literally four minutes. She cried. Good crying.",
  name: "Marcus T.",
  role: "Last-minute husband",
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1497764d9-1763294802502.png",
  avatarAlt: 'Portrait of Marcus, a man in his 30s smiling confidently',
  tier: 'The Statement — $50',
  accentColor: '#D4AF37'
},
{
  id: 2,
  quote: "I ordered 40 client appreciation boxes from my phone in the pickup lane. Each one had a custom note. My clients thought we spent a week on it. Wrap did it in twenty minutes.",
  name: "Priya Nair",
  role: "Executive Assistant, Meridian Capital",
  avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f94b1073-1772167477549.png",
  avatarAlt: 'Portrait of Priya, a professional woman smiling in business attire',
  tier: 'Corporate Custom — 40 boxes',
  accentColor: '#E91E63'
},
{
  id: 3,
  quote: "My friend's party started at 7. I was driving past at 6:48. The box looked better than anything I could've found at the mall. Gold ribbon, tissue paper, the whole thing.",
  name: "Jordan K.",
  role: "Teenager with taste",
  avatar: "https://images.unsplash.com/photo-1694157263770-1a844cb0f6e0",
  avatarAlt: 'Portrait of Jordan, a young person with a bright smile',
  tier: 'The Party Starter — $35',
  accentColor: '#D4AF37'
}];


export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef?.current?.querySelectorAll('.reveal');
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12 }
    );
    els?.forEach((el) => obs?.observe(el));
    return () => obs?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-obsidian relative overflow-hidden">
      {/* Subtle geo pattern */}
      <div className="absolute inset-0 geo-tile opacity-30 pointer-events-none" />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/25 bg-gold/5 mb-6">
            <span className="tier-badge text-gold">Real Rides, Real Reactions</span>
          </div>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-cream">
            They didn't have <span className="italic text-gold">time</span> either
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS?.map((t, i) =>
          <div
            key={t?.id}
            className={`reveal reveal-delay-${i + 1} rounded-3xl border border-gold/15 bg-obsidian-mid p-7 gold-glow hover-lift`}>
            
              {/* Quote mark */}
              <div
              className="font-display text-5xl leading-none mb-4 select-none"
              style={{ color: t?.accentColor, opacity: 0.5 }}>
              
                "
              </div>
              <p className="text-cream/80 text-sm leading-relaxed mb-6 italic">
                {t?.quote}
              </p>

              {/* Tier badge */}
              <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold mb-5"
              style={{ backgroundColor: `${t?.accentColor}18`, color: t?.accentColor, border: `1px solid ${t?.accentColor}30` }}>
              
                <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: t?.accentColor }} />
                {t?.tier}
              </div>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-gold/20 flex-shrink-0">
                  <AppImage
                  src={t?.avatar}
                  alt={t?.avatarAlt}
                  width={40}
                  height={40}
                  className="object-cover" />
                
                </div>
                <div>
                  <p className="text-cream font-semibold text-sm">{t?.name}</p>
                  <p className="text-cream/40 text-xs">{t?.role}</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

}