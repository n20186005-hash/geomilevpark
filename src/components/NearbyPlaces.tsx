import Link from 'next/link';
import type { PublishedLocale } from '@/lib/seo';
import { localCopy, nearbyPath, places } from '@/lib/nearby';

export default function NearbyPlaces({ locale, omit }: { locale: PublishedLocale; omit?: string }) {
  const labels = localCopy(locale);

  return (
    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {places.filter((place) => place.slug !== omit).map((place) => (
        <li key={place.slug}>
          <Link
            href={`/${locale}${nearbyPath(place.slug)}`}
            className="block h-full rounded-2xl p-6 hover:underline"
            style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)', boxShadow: 'var(--card-shadow)' }}
          >
            <h2 className="font-display text-xl font-semibold mb-2">{place.copy[locale].name}</h2>
            <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{place.copy[locale].intro}</p>
            <p className="text-sm mt-3">{labels.duration} · {place.copy[locale].duration}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
