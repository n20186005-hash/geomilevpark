import { useTranslations, useMessages } from 'next-intl';

export default function EventsSection() {
  const t = useTranslations('events');
  const messages = useMessages() as any;
  const events = messages?.events || {};
  const items = (events?.items || []) as Array<{ title: string; text: string }>;

  return (
    <section id="events" className="section-padding scroll-mt-24" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-4xl mx-auto">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-6 text-center"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('title')}
        </h2>
        {events?.subtitle && (
          <p
            className="text-center text-lg mb-10"
            style={{ color: 'var(--text-secondary)' }}
          >
            {events.subtitle}
          </p>
        )}
        <div className="w-12 h-0.5 mb-12 mx-auto" style={{ background: 'var(--accent)' }} />

        <div className="grid gap-6 md:grid-cols-2">
          {items.map((item, index) => (
            <div
              key={index}
              className="p-6 rounded-2xl border"
              style={{ background: 'var(--bg-tertiary)', borderColor: 'var(--border-color)' }}
            >
              <div className="flex items-center gap-4 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg"
                  style={{ background: 'var(--accent)', color: 'white' }}
                >
                  {index + 1}
                </div>
                <h3
                  className="font-display text-xl font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.title}
                </h3>
              </div>
              <p
                className="text-lg leading-relaxed"
                style={{ color: 'var(--text-secondary)' }}
              >
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
