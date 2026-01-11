'use client';

import Link from "next/link";
import { useLanguage } from '@/contexts/LanguageContext';
import { translations } from '@/lib/translations';

export default function Footer() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">CreativeAds</h3>
            <p className="text-gray-400">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.footer.products}</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/#products" className="hover:text-white transition-colors">{language === 'es' ? 'Publicidad Exterior' : 'Outdoor Advertising'}</Link></li>
              <li><Link href="/#products" className="hover:text-white transition-colors">{language === 'es' ? 'Señalización' : 'Signage'}</Link></li>
              <li><Link href="/#products" className="hover:text-white transition-colors">{language === 'es' ? 'Material Promocional' : 'Promotional Materials'}</Link></li>
              <li><Link href="/#products" className="hover:text-white transition-colors">{language === 'es' ? 'Diseño de Empaques' : 'Packaging Design'}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.footer.company}</h4>
            <ul className="space-y-2 text-gray-400">
              <li><Link href="/#about" className="hover:text-white transition-colors">{t.nav.about}</Link></li>
              <li><Link href="/#portfolio" className="hover:text-white transition-colors">{t.nav.portfolio}</Link></li>
              <li><Link href="/#contact" className="hover:text-white transition-colors">{t.nav.contact}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">{t.footer.connect}</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Facebook</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} CreativeAds. {t.footer.rights}</p>
        </div>
      </div>
    </footer>
  );
}
