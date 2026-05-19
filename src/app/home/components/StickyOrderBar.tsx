'use client';
import React, { useState, useEffect } from 'react';

export default function StickyOrderBar() {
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
      <div className="bg-obsidian-deep/95 backdrop-blur-xl border-t border-gold/15 px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-2 h-2 rounded-full bg-magenta animate-pulse" />
            <p className="text-cream/80 text-sm font-medium">
              <span className="text-gold font-bold">47 boxes left</span> in this drop · closes Sunday 6PM
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              className="border border-gold/30 hover:border-gold text-gold text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200 hover:bg-gold/5"
              onClick={() => document.getElementById('drops')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Browse Tiers
            </button>
            <button
              className="cta-pulse bg-magenta hover:bg-magenta-dark text-white font-bold text-sm px-6 py-2.5 rounded-full transition-colors duration-200"
              onClick={() => document.getElementById('order-flow')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Order From Your Car →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}