'use client';
import React, { useState, useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';

/* ── Geometric confetti shapes ── */
const CONFETTI_SHAPES = [
  // hexagon
  <polygon key="hex" points="12,2 22,7 22,17 12,22 2,17 2,7" fill="none" stroke="currentColor" strokeWidth="1.2" />,
  // triangle
  <polygon key="tri" points="12,2 22,20 2,20" fill="none" stroke="currentColor" strokeWidth="1.2" />,
  // diamond
  <polygon key="dia" points="12,2 22,12 12,22 2,12" fill="currentColor" />,
  // small square rotated
  <rect key="sq" x="5" y="5" width="14" height="14" transform="rotate(20 12 12)" fill="none" stroke="currentColor" strokeWidth="1.2" />,
  // bow / ribbon cross
  <g key="bow">
    <line x1="2" y1="2" x2="22" y2="22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="22" y1="2" x2="2" y2="22" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="12" cy="12" r="3" fill="currentColor" />
  </g>,
];

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  shape: number;
  colorClass: string;
  driftClass: string;
  dur: number;
  delay: number;
}

function generateParticles(count: number): Particle[] {
  const colors = ['text-accent', 'text-accent/60', 'text-white/40'];
  const drifts = ['confetti-a', 'confetti-b', 'confetti-c'];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: 20 + Math.random() * 70,
    size: 12 + Math.random() * 14,
    shape: Math.floor(Math.random() * CONFETTI_SHAPES.length),
    colorClass: colors[Math.floor(Math.random() * colors.length)],
    driftClass: drifts[Math.floor(Math.random() * drifts.length)],
    dur: 5 + Math.random() * 6,
    delay: Math.random() * 6,
  }));
}

function getTargetDate(): Date {
  const now = new Date();
  const target = new Date(now);
  const dayOfWeek = now.getDay();
  const daysUntilSunday = dayOfWeek === 0 ? 7 : 7 - dayOfWeek;
  target.setDate(now.getDate() + daysUntilSunday);
  target.setHours(17, 0, 0, 0); // Sunday 17:00 local
  return target;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function CountdownHero() {
  const t = useTranslations('hero');
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [prevSeconds, setPrevSeconds] = useState(-1);
  const [ticking, setTicking] = useState(false);
  const [emailInput, setEmailInput] = useState('');
  const [emailSubmitted, setEmailSubmitted] = useState(false);
  const targetRef = useRef<Date>(getTargetDate());
  const particlesRef = useRef<Particle[]>(generateParticles(28));

  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const diff = targetRef.current.getTime() - now.getTime();
      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTimeLeft({ days: d, hours: h, minutes: m, seconds: s });
      setPrevSeconds(prev => {
        if (prev !== s) {
          setTicking(true);
          setTimeout(() => setTicking(false), 200);
        }
        return s;
      });
    };
    calc();
    const id = setInterval(calc, 1000);
    return () => clearInterval(id);
  }, [prevSeconds]);

  const pad = (n: number) => String(n).padStart(2, '0');

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) setEmailSubmitted(true);
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden noise bg-neutral-base pt-20">
      {/* Geo tile background */}
      <div className="absolute inset-0 geo-tile opacity-40 pointer-events-none" />

      {/* Radial teal glow behind countdown */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, rgba(6,182,212,0.02) 55%, transparent 75%)',
        }}
      />

      {/* Confetti particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particlesRef.current.map((p) => (
          <span
            key={p.id}
            className={`absolute ${p.colorClass} ${p.driftClass}`}
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              '--dur': `${p.dur}s`,
              '--delay': `${p.delay}s`,
            } as React.CSSProperties}
          >
            <svg viewBox="0 0 24 24" width={p.size} height={p.size}>
              {CONFETTI_SHAPES[p.shape]}
            </svg>
          </span>
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        {/* Drop badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent/30 bg-accent/5 mb-8">
          <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
          <span className="tier-badge text-accent tracking-widest">{t('badge')}</span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-7xl md:text-8xl font-black leading-none mb-4 gold-shimmer">
          {t('title')}
        </h1>
        <p className="font-display text-lg sm:text-xl italic text-text-secondary mb-12">
          {t('subtitle')}
        </p>

        {/* Countdown */}
        <div className="flex items-end gap-3 sm:gap-6 mb-8">
          {[
            { label: t('days'), value: pad(timeLeft.days) },
            { label: t('hours'), value: pad(timeLeft.hours) },
            { label: t('minutes'), value: pad(timeLeft.minutes) },
            { label: t('seconds'), value: pad(timeLeft.seconds) },
          ].map((unit, i) => (
            <React.Fragment key={unit.label}>
              {i > 0 && (
                <span className="font-display text-4xl sm:text-6xl md:text-7xl text-accent/40 mb-3 select-none">:</span>
              )}
              <div className="flex flex-col items-center">
                <div
                  className={`font-display font-black text-5xl sm:text-7xl md:text-8xl leading-none text-accent select-none tabular-nums ${
                    i === 3 && ticking ? 'digit-tick' : ''
                  }`}
                  style={{ textShadow: '0 0 32px rgba(6,182,212,0.3)' }}
                >
                  {unit.value}
                </div>
                <span className="tier-badge text-text-muted mt-2">{unit.label}</span>
              </div>
            </React.Fragment>
          ))}
        </div>

        {/* Tagline */}
        <p className="text-text-secondary text-base sm:text-lg font-medium tracking-wide mb-10">
          {t('tagline')}
        </p>

        {/* CTA row */}
        <div className="flex flex-col sm:flex-row gap-4 items-center">
          <button
            className="cta-pulse bg-accent hover:bg-accent-hover text-white font-bold text-base px-8 py-4 rounded-lg transition-colors duration-200"
            onClick={() => document.getElementById('drops')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {t('orderCTA')}
          </button>
          <button
            className="border border-accent/40 hover:border-accent text-accent font-semibold text-base px-8 py-4 rounded-lg transition-all duration-200 hover:bg-accent/5"
            onClick={() => document.getElementById('preview-drop')?.scrollIntoView({ behavior: 'smooth' })}
          >
            {t('previewCTA')}
          </button>
        </div>
      </div>

      {/* Preview / email capture anchor */}
      <div id="preview-drop" className="relative z-10 mt-16 w-full max-w-md px-6">
        {!emailSubmitted ? (
          <form
            onSubmit={handleEmailSubmit}
            className="flex gap-3 bg-neutral-mid border border-border-color rounded-lg p-2.5 backdrop-blur-sm"
          >
            <input
              type="email"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder={t('emailPlaceholder')}
              className="flex-1 bg-transparent text-text-primary placeholder-text-muted text-sm outline-none px-2"
              required
            />
            <button
              type="submit"
              className="bg-accent hover:bg-accent-hover text-white font-bold text-sm px-5 py-2.5 rounded-lg transition-colors duration-200"
            >
              {t('emailSubmit')}
            </button>
          </form>
        ) : (
          <p className="text-center text-accent font-semibold text-sm py-4">
            {t('emailSuccess')}
          </p>
        )}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
        <span className="tier-badge text-text-muted">{t('scrollText')}</span>
        <div className="w-px h-8 bg-gradient-to-b from-accent/60 to-transparent" />
      </div>
    </section>
  );
}
