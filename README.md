# Advertising Company Website

A modern, professional commercial website for an advertising agency built with Next.js 14, TypeScript, and Tailwind CSS.

## Features

- 🚀 **Next.js 14** with App Router
- 💻 **TypeScript** for type safety
- 🎨 **Tailwind CSS** for modern styling
- 📱 **Fully Responsive** design
- ⚡ **Fast Performance** with optimized builds
- 🎯 **SEO Optimized** with metadata

## Sections

- **Hero Section** - Eye-catching landing with call-to-action
- **Services** - Showcase of advertising services
- **Portfolio** - Gallery of past campaigns and work
- **About** - Company story and statistics
- **Contact** - Contact form and information

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
└── components/
    ├── Header.tsx      # Navigation header
    ├── Footer.tsx      # Footer component
    ├── Hero.tsx        # Hero section
    ├── Services.tsx    # Services section
    ├── Portfolio.tsx   # Portfolio section
    ├── About.tsx       # About section
    └── Contact.tsx     # Contact section
```

## Customization

- Update colors in `tailwind.config.ts`
- Modify content in component files
- Replace placeholder images and icons
- Customize metadata in `src/app/layout.tsx`

## Technologies

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- ESLint

