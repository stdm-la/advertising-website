'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { getServiceBySlug } from '@/lib/services';

export default function ServicePage() {
  const params = useParams();
  const { language } = useLanguage();
  const slug = params?.slug as string;

  const service = getServiceBySlug(slug, language);
  const t = language === 'es'
    ? {
        backToServices: 'Volver a Servicios',
        ourFeatures: 'Nuestras Características',
        getQuote: 'Solicitar Cotización',
        notFound: 'Servicio no encontrado',
        notFoundDesc: 'El servicio que buscas no existe.',
      }
    : {
        backToServices: 'Back to Services',
        ourFeatures: 'Our Features',
        getQuote: 'Get a Quote',
        notFound: 'Service Not Found',
        notFoundDesc: 'The service you are looking for does not exist.',
      };

  if (!service) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{t.notFound}</h1>
          <p className="text-gray-600 mb-8">{t.notFoundDesc}</p>
          <Link
            href="/"
            className="inline-block bg-primary text-white px-6 py-3 rounded-full hover:bg-primary-dark transition-colors"
          >
            {t.backToServices}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <section className="bg-gradient-to-br from-primary via-primary-light to-secondary text-white py-32 pt-40">
        <div className="container mx-auto px-4">
          <Link
            href="/#services"
            className="inline-flex items-center text-white/90 hover:text-white mb-6 transition-colors"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M15 19l-7-7 7-7" />
            </svg>
            {t.backToServices}
          </Link>
          <div className="text-7xl mb-6">{service.icon}</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">{service.title}</h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl">
            {service.fullDescription}
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            {t.ourFeatures}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {service.features.map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow"
              >
                <div className="flex items-start">
                  <div className="text-primary text-2xl mr-4">✓</div>
                  <p className="text-gray-700 text-lg">{feature}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl p-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              {language === 'es'
                ? '¿Listo para comenzar?'
                : 'Ready to Get Started?'}
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              {language === 'es'
                ? 'Contáctanos hoy para una consulta gratuita y descubre cómo podemos ayudar a que tu marca destaque.'
                : 'Contact us today for a free consultation and discover how we can help your brand stand out.'}
            </p>
          <Link
            href="/#contact"
            className="inline-block bg-primary text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-dark transition-colors transform hover:scale-105"
          >
              {t.getQuote}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

