# Prarthana Singh — Professional Portfolio Website

Editorial corporate portfolio built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lucide React, and EmailJS.

## Getting Started

```bash
npm install
npm run dev
```

## Customization Guide

1. **Profile Photo**: Add a portrait photograph at `public/images/portrait.jpg`. Until provided, the Hero frame renders a refined corporate monogram placeholder (`PS`).
2. **LinkedIn Profile**: Set `linkedinUrl` in `src/data/portfolio.ts` (`PORTFOLIO_PROFILE.linkedinUrl`) to automatically display the LinkedIn icon in the Hero section.
3. **Resume PDF**: Replace `public/Prarthana_Singh_Resume.pdf` at any time to update the downloadable resume.
4. **Contact Form (EmailJS)**:
   - Copy `.env.example` to `.env`.
   - Fill in `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and `VITE_EMAILJS_PUBLIC_KEY` from your EmailJS dashboard.
   - Until configured, the form reports a clear delivery notice and provides a direct `mailto:` fallback without showing a false success message.

## Verification

```bash
npm run build
npm run lint
```
