import { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ConcreteCalculator from '@/components/ConcreteCalculator';
import FAQ from '@/components/FAQ';
import { Locale, defaultLocale, locales } from '@/lib/i18n';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

type PageProps = {
  params: { locale: string };
};

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const locale = (locales.includes(params.locale as Locale) ? params.locale : defaultLocale) as Locale;
  const localePrefix = locale === defaultLocale ? '' : `/${locale}`;
  const localizedUrl = `${SITE_URL}${localePrefix}`;
  const imageUrl = `${SITE_URL}/og-image.png`;

  const title = 'Concrete Calculator - Free & Accurate Estimates | How Much Concrete Do I Need?';
  const description = 'Calculate exactly how much concrete you need for slabs, driveways, footings, and more. Get smart recommendations for bags vs ready-mix, compare costs, and avoid costly mistakes. Free online tool.';
  const siteName = 'Concrete Calculator';

  return {
    title,
    description,
    keywords: 'concrete calculator, concrete estimator, concrete volume calculator, how much concrete, bags vs ready mix, concrete cost calculator, concrete yardage calculator',
    manifest: '/manifest.json',
    icons: {
      icon: [
        { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
        { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
        { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
      ],
      apple: [
        { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      ],
    },
    alternates: {
      canonical: localizedUrl,
      languages: {
        en: SITE_URL,
        'x-default': SITE_URL,
      },
    },
    openGraph: {
      type: 'website',
      locale,
      url: localizedUrl,
      title,
      description,
      siteName,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function HomePage({ params }: PageProps) {
  const locale = params.locale as Locale;

  const webAppSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Concrete Calculator',
    description: 'Calculate exactly how much concrete you need for slabs, driveways, footings, and more.',
    url: SITE_URL,
    inLanguage: locale,
    applicationCategory: 'WebApplication',
    operatingSystem: 'Web',
  };

  const faqItems = [
    {
      question: "How much concrete do I need for a 10x10 patio?",
      answer: "For a 10x10 ft patio with 4 inches thick concrete, you'll need approximately 1.23 cubic yards (including waste). This is roughly 55 bags of 80lb concrete mix, or you can order 1.25 yards of ready-mix concrete.",
    },
    {
      question: "Should I use bags or ready-mix concrete?",
      answer: "For projects under 0.5 cubic yards (about 22 bags), bagged concrete is usually more economical and practical. For projects over 1 cubic yard (45+ bags), ready-mix is typically more efficient and cost-effective. Between 0.5-1 cubic yard, either option works depending on your timeline and physical capability.",
    },
    {
      question: "How many 80lb bags equal one cubic yard?",
      answer: "You need approximately 45 bags of 80lb concrete mix to make one cubic yard of concrete. For 60lb bags, you'll need about 60 bags, and for 40lb bags, about 90 bags per cubic yard.",
    },
    {
      question: "How thick should concrete be for a driveway?",
      answer: "For a residential driveway that supports regular passenger vehicles, 5 inches (minimum 4 inches) is recommended. For heavier vehicles or RVs, consider 6 inches or more. Always check local building codes for specific requirements in your area.",
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-gray-50 to-white">
      <Header locale={locale} />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-white border-b shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-12 text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Concrete Calculator
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-6">
              Calculate exactly how much concrete you need. Get smart recommendations
              for bags vs ready-mix and avoid over-ordering or running short.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center gap-2">
                <span className="text-green-600 text-lg">✓</span>
                <span>Instant calculations</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-600 text-lg">✓</span>
                <span>Smart recommendations</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-600 text-lg">✓</span>
                <span>Cost comparison</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-green-600 text-lg">✓</span>
                <span>100% Free</span>
              </div>
            </div>
          </div>
        </section>

        {/* Calculator */}
        <ConcreteCalculator />

        {/* FAQ */}
        <section className="max-w-4xl mx-auto px-4 py-16">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Common Questions
          </h2>
          <FAQ
            items={faqItems}
            defaultOpenIndex={0}
            allowMultiple={false}
            showCategory={false}
          />
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webAppSchema) }}
        />
      </main>
      <Footer />
    </div>
  );
}
