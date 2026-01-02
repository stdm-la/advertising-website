import { Language, translations } from './translations';

export function getProductBySlug(slug: string, language: Language) {
  const products = translations[language].products.items;
  return products.find(product => product.slug === slug);
}

export function getAllProductSlugs() {
  // Use Spanish slugs as the canonical slugs (they work for both languages)
  return translations.es.products.items.map(product => product.slug);
}

