'use client';
import React, { useState, useEffect } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '@/i18n/routing';
import AppLogo from '@/components/ui/AppLogo';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const t = useTranslations('nav');
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLocaleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const nextLocale = e.target.value;
    router.replace(pathname, { locale: nextLocale });
  };

  const navKeys = ['drops', 'tiers', 'corporate', 'howItWorks'] as const;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-neutral-base/95 backdrop-blur-md border-b border-border-color py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <AppLogo
            text={t('logo')}
            iconName="GiftIcon"
            size={28}
            className="text-accent"
          />
        </div>

        {/* Navigation links & Switcher & CTA */}
        <div className="flex items-center gap-6">
          {/* Nav links — desktop */}
          <nav className="hidden md:flex items-center gap-8 mr-2">
            {navKeys.map((key) => (
              <a
                key={key}
                href={`#${key === 'howItWorks' ? 'how-it-works' : 'drops'}`}
                className="text-sm font-medium text-text-secondary hover:text-accent transition-colors duration-200"
              >
                {t(key)}
              </a>
            ))}
          </nav>

          {/* Language Switcher */}
          <div className="relative">
            <select
              value={locale}
              onChange={handleLocaleChange}
              className="bg-neutral-mid border border-border-color text-text-primary text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-accent hover:bg-neutral-card transition-colors cursor-pointer appearance-none pr-8"
              aria-label="Select Language"
            >
              <option value="en">English</option>
              <option value="ja">日本語</option>
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-text-secondary">
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>

          {/* CTA */}
          <button
            className="cta-pulse bg-accent hover:bg-accent-hover text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors duration-200"
            onClick={() => {
              document.getElementById('order-flow')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            {t('orderCTA')}
          </button>
        </div>
      </div>
    </header>
  );
}