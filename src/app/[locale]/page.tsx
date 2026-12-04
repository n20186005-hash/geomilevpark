import { setRequestLocale } from 'next-intl/server';
import type { Metadata } from 'next';
import { buildAlternates } from '@/lib/seo';
import Link from 'next/link';
import { localCopy, nearbyPath, places } from '@/lib/nearby';
import type { PublishedLocale } from '@/lib/seo';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import TableOfContents from '@/components/TableOfContents';
import Intro from '@/components/Intro';
import BasicInfo from '@/components/BasicInfo';
import HoursSection from '@/components/HoursSection';
import TicketsSection from '@/components/TicketsSection';
import TransportSection from '@/components/TransportSection';
import InfoSection from '@/components/InfoSection';
import EventsSection from '@/components/EventsSection';
import RouteSection from '@/components/RouteSection';
import Gallery from '@/components/Gallery';
import Reviews from '@/components/Reviews';
import MapEmbed from '@/components/MapEmbed';
import FAQSection from '@/components/FAQSection';
import RelatedParks from '@/components/RelatedParks';
import Footer from '@/components/Footer';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  return {
    alternates: buildAlternates(locale),
  };
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const nearby = localCopy(locale);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <TableOfContents />
        <Intro />
        <BasicInfo />
        <HoursSection />
        <TicketsSection />
        <TransportSection />
        <InfoSection />
        <EventsSection />
        <Gallery />
        <Reviews />
        <FAQSection />
        <section className="section-padding" aria-labelledby="nearby-heading">
          <div className="max-w-5xl mx-auto">
            <h2 id="nearby-heading" className="font-display text-3xl sm:text-4xl font-semibold mb-4 text-center">{nearby.directory}</h2>
            <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {places.map((place) => (
                <li key={place.slug}>
                  <Link
                    href={`/${locale}${nearbyPath(place.slug)}`}
                    className="block h-full rounded-2xl px-5 py-4 font-medium hover:underline"
                    style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
                  >
                    {place.copy[locale as PublishedLocale].name}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="text-center"><Link href={`/${locale}${nearbyPath()}`} className="underline">{nearby.next}</Link></p>
          </div>
        </section>
        <RelatedParks />
        <MapEmbed />
      </main>
      <Footer />
    </>
  );
}
