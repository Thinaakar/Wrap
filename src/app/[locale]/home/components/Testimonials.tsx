'use client';
import React, { useRef, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import AppImage from '@/components/ui/AppImage';

interface TestimonialItem {
  id: number;
  itemKey: string;
  avatar: string;
  avatarAlt: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 1,
    itemKey: 'item1',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1497764d9-1763294802502.png",
    avatarAlt: 'Portrait of Marcus'
  },
  {
    id: 2,
    itemKey: 'item2',
    avatar: "https://img.rocket.new/generatedImages/rocket_gen_img_1f94b1073-1772167477549.png",
    avatarAlt: 'Portrait of Sarah'
  },
  {
    id: 3,
    itemKey: 'item3',
    avatar: "https://images.unsplash.com/photo-1694157263770-1a844cb0f6e0",
    avatarAlt: 'Portrait of Jordan'
  }
];

export default function Testimonials() {
  const t = useTranslations('testimonials');
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const els = sectionRef?.current?.querySelectorAll('.reveal');
    if (!els) return;
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1 }
    );
    els?.forEach((el) => obs?.observe(el));
    return () => obs?.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-neutral-base relative overflow-hidden">
      {/* Subtle geo pattern */}
      <div className="absolute inset-0 geo-tile opacity-35 pointer-events-none" />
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

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS?.map((tItem, i) => {
            const quote = t(`${tItem.itemKey}.quote`);
            const name = t(`${tItem.itemKey}.name`);
            const role = t(`${tItem.itemKey}.role`);
            const tier = t(`${tItem.itemKey}.tier`);

            return (
              <div
                key={tItem?.id}
                className={`reveal reveal-delay-${i + 1} rounded-lg border border-border-color bg-neutral-mid p-7 gold-glow hover-lift`}
              >
                {/* Quote mark */}
                <div
                  className="font-display text-5xl leading-none mb-2 select-none"
                  style={{ color: 'var(--accent)', opacity: 0.4 }}
                >
                  "
                </div>
                <p className="text-text-secondary text-sm leading-relaxed mb-6 italic">
                  {quote}
                </p>

                {/* Tier badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold mb-5 bg-accent/10 text-accent border border-border-color">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  {tier}
                </div>

                {/* Author */}
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg overflow-hidden border-2 border-accent/25 flex-shrink-0">
                    <AppImage
                      src={tItem?.avatar}
                      alt={tItem?.avatarAlt}
                      width={40}
                      height={40}
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-text-primary font-semibold text-sm">{name}</p>
                    <p className="text-text-muted text-xs">{role}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
