import React from 'react';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CountdownHero from './components/CountdownHero';
import GiftBoxGallery from './components/GiftBoxGallery';
import HowItWorks from './components/HowItWorks';
import Testimonials from './components/Testimonials';
import StickyOrderBar from './components/StickyOrderBar';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <main className="bg-neutral-base min-h-screen">
      <Header />
      <CountdownHero />
      <GiftBoxGallery />
      <HowItWorks />
      <Testimonials />
      <Footer />
      <StickyOrderBar />
    </main>
  );
}
