'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';

export default function Portfolio() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="portfolio" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {t.portfolio.title}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t.portfolio.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.portfolio.items.map((item, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 p-8 hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
            >
              <div className="text-6xl mb-4 transform group-hover:scale-110 transition-transform">
                {item.image}
              </div>
              <div className="mb-2">
                <span className="text-xs font-semibold text-primary uppercase tracking-wide">
                  {item.category}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                {item.title}
              </h3>
              <p className="text-gray-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
