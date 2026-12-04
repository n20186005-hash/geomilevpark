import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import NearbyPlaces from '@/components/NearbyPlaces';
import { localCopy, nearbyPath } from '@/lib/nearby';
import { buildAlternates, ogLocale, type PublishedLocale } from '@/lib/seo';

type Props = { params: Promise<{ locale: PublishedLocale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const copy = localCopy(locale);
  const alternates = buildAlternates(locale, nearbyPath());
  return {
    title: copy.directory,
    description: copy.directoryIntro,
    alternates,
    openGraph: { title: copy.directory, description: copy.directoryIntro, url: alternates.canonical, locale: ogLocale(locale), type: 'website' },
  };
}

export default async function NearbyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = localCopy(locale);

  return (
    <>
      <Header solid />
      <main className="px-4 sm:px-6 pt-28 pb-16 max-w-6xl mx-auto">
        <Link href={`/${locale}`} className="underline">{copy.home}</Link>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold mt-4">{copy.directory}</h1>
        <p className="mt-4 mb-9 max-w-3xl" style={{ color: 'var(--text-secondary)' }}>{copy.directoryIntro}</p>
        <NearbyPlaces locale={locale} />
      </main>
      <Footer />
    </>
  );
}
