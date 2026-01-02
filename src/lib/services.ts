import { translations, Language } from './translations';

export function getServiceBySlug(slug: string, language: Language) {
  const services = translations[language].services.items;
  return services.find(service => service.slug === slug);
}

export function getAllServiceSlugs() {
  // Use Spanish slugs as the canonical slugs (they work for both languages)
  return translations.es.services.items.map(service => service.slug);
}

