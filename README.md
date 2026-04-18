# Billows Landing Page

A modern, SEO-optimized landing page built with Next.js, React, TypeScript, and Tailwind CSS.

## Tech Stack

- **Next.js 14+** - React framework with App Router for optimal SEO
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **React** - UI component library

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
landing/
├── app/              # Next.js App Router pages
│   ├── layout.tsx    # Root layout with metadata
│   ├── page.tsx      # Homepage
│   └── globals.css   # Global styles
├── components/       # Reusable React components
├── lib/              # Utility functions
├── public/           # Static assets (images, icons, etc.)
└── package.json      # Dependencies
```

## SEO Features

- Server-side rendering (SSR)
- Static site generation (SSG)
- Optimized metadata
- Semantic HTML
- Fast page loads

## Deployment

This project can be easily deployed to:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any Node.js hosting platform

TypeScript compiles automatically during the build process - no extra steps needed!

