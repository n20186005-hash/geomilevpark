import { visitPlans } from '@/lib/nearby-visit-plans';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { localCopy, nearbyPath, placeMap, places, placeWalkingDirections } from '@/lib/nearby';
import { buildAlternates, ogLocale, type PublishedLocale } from '@/lib/seo';

type Props = { params: Promise<{ locale: PublishedLocale; slug: string }> };

export function generateStaticParams() {
  return places.map(({ slug }) => ({ slug }));
}

function getPlace(slug: string) {
  const place = places.find((place) => place.slug === slug);
  if (!place) notFound();
  return place;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const place = getPlace(slug);
  const copy = place.copy[locale];
  const alternates = buildAlternates(locale, nearbyPath(slug));
  return {
    title: copy.name + ' | Geo Milev Park',
    description: copy.intro,
    alternates,
    openGraph: {
      title: copy.name,
      description: copy.intro,
      url: alternates.canonical,
      locale: ogLocale(locale),
      type: 'website',
      images: place.image ? [place.image.path] : undefined,
    },
  };
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl px-5 py-6 sm:px-8" style={{ background: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
      <h2 className="font-display text-2xl font-semibold mb-3">{title}</h2>
      {children}
    </section>
  );
}

export default async function PlacePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const place = getPlace(slug);
  const copy = place.copy[locale];
  const labels = localCopy(locale);
  const map = placeMap(place);
  const { rating } = place;
  const numberFormat = new Intl.NumberFormat(locale);
  const ratingText = rating ? `${numberFormat.format(rating.value)}/5 (${numberFormat.format(rating.count)})` : undefined;
  const visit = visitPlans[slug];
  const localVisit = visit?.[locale];
  const next = places.find((item) => item.slug === visit?.next);
  const facts = [
    [labels.kind, copy.kind],
    [labels.destination, labels.city],
    [labels.address, place.address],
    ...(localVisit ? [[labels.entrance, localVisit.entrance]] : []),
    [labels.management, copy.operator],
    [labels.duration, copy.duration],
    [labels.hours, copy.hours],
    [labels.tickets, copy.price],
    [labels.transport, copy.transport],
  ];
  const practicalAnswers = [localVisit?.entrance ?? copy.transport, copy.price, copy.duration];
  const questions = [...copy.faq, ...labels.faqQuestions.map((question, i) => [question, practicalAnswers[i]])];
  if (localVisit) questions.push([labels.planQuestion, localVisit.plan]);
  const url = buildAlternates(locale, nearbyPath(slug)).canonical;
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: copy.name,
    description: copy.intro,
    address: { '@type': 'PostalAddress', streetAddress: place.address, addressLocality: 'Sofia', addressCountry: 'BG' },
    url,
    hasMap: map,
    image: place.image ? new URL(place.image.path, url).href : undefined,
  };

  return (
    <>
      <Header solid />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 pt-28 pb-16 space-y-6">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href={`/${locale}`} className="underline">{labels.home}</Link>
          <Link href={`/${locale}${nearbyPath()}`} className="underline">{labels.directory}</Link>
        </nav>
        <header>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold">{copy.name}</h1>
          <p className="mt-4 text-lg">{copy.tagline}</p>
          <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <a href="#visitor-reviews" className="underline">{ratingText ? `${labels.reviews} · ${ratingText}` : labels.reviews}</a>
            <span>{copy.hours}</span>
            <a href={map} className="underline">{labels.openMap(copy.name)}</a>
          </div>
          {place.image && (
            <figure className="mt-6">
              <div className="relative aspect-[2/1] overflow-hidden rounded-2xl">
                <Image src={place.image.path} alt={copy.name} fill sizes="(max-width: 1024px) 100vw, 976px" className="object-cover" priority />
              </div>
              <figcaption className="mt-2 text-sm"><a href={place.image.source} className="underline">{place.image.credit}</a></figcaption>
            </figure>
          )}
        </header>
        <Section title={labels.about(copy.name)}>
          <p className="font-medium">{copy.operator}</p>
          <p className="mt-3">{copy.intro}</p>
          <p className="mt-3">{copy.kind} · {labels.city}</p>
          {place.operatorSource && <a href={place.operatorSource} className="mt-3 inline-block underline">{labels.management}</a>}
        </Section>
        <Section title={labels.tips}>
          <p>{copy.tips}</p>
          {localVisit && (
            <>
              <h3 className="mt-4 font-semibold">{labels.quickPlan}</h3>
              <p className="mt-1">{localVisit.plan}</p>
            </>
          )}
        </Section>
        <Section title={labels.highlights}><p>{copy.observation}</p></Section>
        <Section title={labels.facts}>
          <table className="w-full table-fixed border-collapse text-left">
            <tbody>
              {facts.map(([label, value]) => (
                <tr key={label} className="border-b last:border-0" style={{ borderColor: 'var(--border-color)' }}>
                  <th scope="row" className="w-2/5 py-3 pr-3 align-top font-semibold sm:w-1/3">{label}</th>
                  <td lang={label === labels.address ? "bg" : undefined} className="py-3 align-top">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
        <Section title={labels.hours}>
          <p>{copy.hours}</p>
          <a href={place.source} className="inline-block mt-3 underline">{labels.source}</a>
        </Section>
        <Section title={labels.tickets}><p>{copy.price}</p></Section>
        <Section title={labels.transport}><p>{copy.transport}</p></Section>
        <Section title={labels.discover}>
          <div className="space-y-4">
            {[[labels.history, copy.history], [labels.design, copy.design], [labels.culture, copy.culture]].map(([title, content]) => (
              <div key={title}>
                <h3 className="font-semibold mb-1">{title}</h3>
                <p>{content}</p>
              </div>
            ))}
          </div>
        </Section>
        <Section title={labels.route}>
          <ol className="list-decimal pl-6 space-y-2">{copy.route.map((step) => <li key={step}>{step}</li>)}</ol>
        </Section>
        <Section title={labels.rules}><p>{copy.rules}</p></Section>
        <Section title={labels.photos}><p>{copy.photo}</p></Section>
        <Section title={labels.stay}><p>{copy.stay}</p></Section>
        <div id="visitor-reviews" className="scroll-mt-20">
          <Section title={labels.reviews}>
            {rating && (
              <>
                <p className="font-semibold">{ratingText}</p>
                <p className="my-2 text-sm">
                  {labels.ratingFrom} <a href={rating.source} className="underline">{rating.publisher}</a>
                  {rating.date && <> · <time dateTime={rating.date}>{rating.date}</time></>}
                </p>
              </>
            )}
            <a href={map} className="underline">{labels.openReviews}</a>
          </Section>
        </div>
        <Section title={labels.map}>
          <p lang="bg">{place.address}</p>
          {localVisit && <p className="mt-2">{localVisit.entrance}</p>}
          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
            <a href={map} className="underline">{labels.openMap(copy.name)}</a>
            <a href={placeWalkingDirections(place)} className="underline">{labels.walkingDirections}</a>
          </div>
        </Section>
        <Section title={labels.faq}>
          {questions.map(([question, answer]) => (
            <details key={question} className="py-2">
              <summary className="cursor-pointer font-medium">{question}</summary>
              <p className="mt-2">{answer}</p>
            </details>
          ))}
        </Section>
        {next && (
          <Section title={labels.onward}>
            <Link href={`/${locale}${nearbyPath(next.slug)}`} className="font-semibold underline">{next.copy[locale].name}</Link>
            <p className="mt-2">{next.copy[locale].tagline}</p>
          </Section>
        )}
        <Link href={`/${locale}${nearbyPath()}`} className="underline">{labels.next}</Link>
      </main>
      <Footer />
    </>
  );
}
