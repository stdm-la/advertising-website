# Add Bilingual Support and Physical Advertising Focus

## Summary
This PR implements bilingual support (Spanish/English) with Spanish as the default language and updates the website content to focus on physical advertising products relevant to the Costa Rica market.

## Changes

### 🌐 Internationalization
- Added `LanguageContext` for language state management
- Created comprehensive translation files for Spanish and English
- Implemented language switcher in header (ES/EN buttons)
- Language preference saved to localStorage
- All components fully translated

### 📦 Physical Advertising Services
Updated Services section with 8 physical advertising services:
- **Publicidad Exterior** (Outdoor Advertising) - Billboards and spectaculars
- **Señalización** (Signage) - LED, neon, and traditional signs
- **Material Promocional** (Promotional Materials) - Brochures, flyers, banners
- **Diseño de Empaques** (Packaging Design) - Product packaging
- **Publicidad Impresa** (Print Advertising) - Magazine and newspaper campaigns
- **Diseño Punto de Venta** (Point of Sale Design) - Retail displays
- **Vinilos Vehiculares** (Vehicle Wraps) - Vehicle advertising
- **Instalaciones para Eventos** (Event Installations) - Trade show booths

### 🎨 Portfolio Updates
Updated Portfolio section with 8 physical product campaign examples relevant to Costa Rica market:
- Supermarket billboard campaigns
- Gourmet product packaging redesign
- Shopping center signage systems
- Beverage launch campaigns
- Fleet vehicle wraps
- Pharmacy point-of-sale displays
- Automotive print campaigns
- Agroindustrial fair booths

### 📝 Localization
- All components (Hero, Services, Portfolio, About, Contact, Header, Footer) fully translated
- Contact information updated to San José, Costa Rica
- Content tailored for Costa Rican advertising market
- Metadata updated to reflect physical advertising focus

## Files Changed
- `src/lib/translations.ts` - New translation system
- `src/contexts/LanguageContext.tsx` - Language state management
- `src/components/LanguageSwitcher.tsx` - Language selector component
- `src/app/layout.tsx` - Added LanguageProvider
- `src/components/Header.tsx` - Added language switcher
- `src/components/Hero.tsx` - Added translations
- `src/components/Services.tsx` - Updated to physical products + translations
- `src/components/Portfolio.tsx` - Updated to physical campaigns + translations
- `src/components/About.tsx` - Added translations
- `src/components/Contact.tsx` - Added translations
- `src/components/Footer.tsx` - Added translations

## Testing
- ✅ All components render correctly in both languages
- ✅ Language switcher works and persists preference
- ✅ No linter errors
- ✅ Services and Portfolio sections focus on physical products

