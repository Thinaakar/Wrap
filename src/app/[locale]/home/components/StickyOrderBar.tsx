'use client';
import React, { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';

export default function StickyOrderBar() {
  const t = useTranslations('sticky');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const threshold = typeof window !== 'undefined' ? window.innerHeight * 1.8 : 900;
    const onScroll = () => {
      setVisible(window.scrollY > threshold);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 sticky-bar-visible">
      <div className="bg-neutral-base/95 backdrop-blur-md border-t border-border-color px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <p className="text-text-primary/80 text-sm font-medium">
              <span className="text-accent font-bold">{t('countText', { count: 47 })}</span> · {t('countMins')}
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="border border-accent/30 hover:border-accent text-accent text-sm font-semibold px-5 py-2.5 rounded-lg transition-all duration-200 hover:bg-accent/5"
              onClick={() => document.getElementById('drops')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {t('browseTiers')}
            </button>
            <button
              className="cta-pulse bg-accent hover:bg-accent-hover text-white font-bold text-sm px-6 py-2.5 rounded-lg transition-colors duration-200"
              onClick={() => document.getElementById('order-flow')?.scrollIntoView({ behavior: 'smooth' })}
            >
              {t('orderCTA')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
