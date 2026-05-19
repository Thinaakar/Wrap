import React from 'react';
import { useTranslations } from 'next-intl';
import AppLogo from '@/components/ui/AppLogo';

export default function Footer() {
  const tNav = useTranslations('nav');
  const tFooter = useTranslations('footer');

  return (
    <footer className="border-t border-border-color py-10 bg-neutral-base">
      <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <AppLogo text={tNav('logo')} iconName="GiftIcon" size={24} className="text-accent" />

        {/* Links */}
        <div className="flex items-center gap-6 text-sm font-medium text-text-secondary">
          <a href="#drops" className="hover:text-accent transition-colors">{tNav('drops')}</a>
          <span className="text-text-muted/30">·</span>
          <a href="#drops" className="hover:text-accent transition-colors">{tNav('tiers')}</a>
          <span className="text-text-muted/30">·</span>
          <a href="#drops" className="hover:text-accent transition-colors">{tNav('corporate')}</a>
          <span className="text-text-muted/30">·</span>
          <a href="#how-it-works" className="hover:text-accent transition-colors">{tNav('howItWorks')}</a>
        </div>

        {/* Legal */}
        <div className="flex items-center gap-4 text-xs text-text-muted">
          <a href="#" className="hover:text-text-secondary transition-colors">{tFooter('privacy')}</a>
          <a href="#" className="hover:text-text-secondary transition-colors">{tFooter('terms')}</a>
          <span>{tFooter('copyright')}</span>
        </div>
      </div>
    </footer>
  );
}