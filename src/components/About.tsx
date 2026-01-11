'use client';

import ImageWithFallback from './ImageWithFallback';
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';

export default function About() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              {t.about.title}
            </h2>
            <p className="text-xl text-gray-300">
              {t.about.subtitle}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative h-96 rounded-2xl overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="/images/about/about-team.jpg"
                alt="Our team"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-900/50 to-transparent"></div>
            </div>
            <div>
              <h3 className="text-3xl font-bold mb-4 text-secondary-light">
                {t.about.storyTitle}
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                {t.about.story1}
              </p>
              <p className="text-gray-300 leading-relaxed">
                {t.about.story2}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-secondary-light mb-2">500+</div>
                <div className="text-gray-300">{t.about.campaigns}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-secondary-light mb-2">200+</div>
                <div className="text-gray-300">{t.about.clients}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-secondary-light mb-2">15+</div>
                <div className="text-gray-300">{t.about.awards}</div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl text-center">
                <div className="text-4xl font-bold text-secondary-light mb-2">98%</div>
                <div className="text-gray-300">{t.about.satisfaction}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
