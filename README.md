# Intend India Experiences

A Next.js App Router website for Intend India Experiences, built with TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

- `/` — Homepage
- `/corporate` — Corporate Experience
- `/corporate/inquiry` — Corporate Inquiry
- `/celebrations` — Celebrations Experience
- `/celebrations/inquiry` — Celebration Inquiry

Corporate and celebration routes use separate nested layouts. Shared design tokens and responsive breakpoints are in `src/styles/tokens.css`.

## Design system

The centralized tokens define the homepage, corporate, and celebration palettes, semantic surface/text/accent roles, spacing, typography scale, layout widths, borders, motion, and responsive breakpoints. The section palette is selected by the corporate or celebration shell; the root scope uses the homepage palette.

Google Fonts are self-hosted through `next/font/google`: Cormorant Garamond (luxury), Bodoni Moda (editorial), Manrope (modern heading), and DM Sans (body). Shared type helpers are `.type-luxury`, `.type-editorial`, `.type-heading`, and `.type-body`.

## WhatsApp inquiries

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the official business number in international format using digits only, including the country code (no `+`, spaces, or punctuation). For local development, copy `.env.example` to `.env.local`; deployment environments must define the variable separately. This is a public contact number, not a private API credential. Rebuild the application after changing it.

Both inquiry forms validate their fields in the browser and prepare a formatted WhatsApp Click to Chat link. The visitor is taken to WhatsApp with a draft message and must press **Send** there; opening WhatsApp does not deliver or confirm an inquiry. The form does not post its personal data to the website backend.

## Search engine configuration

Set `SITE_URL` in the deployment environment to the approved HTTPS origin (for example, `https://www.example.com`) before deploying. It is used for absolute canonical and social URLs, the sitemap, and the sitemap reference in `robots.txt`. The production domain has not yet been confirmed, so the example value is intentionally blank. Until it is set, canonical paths remain relative, social image URLs are omitted, and the sitemap is empty.

## Checks

```bash
npm run lint
npm run typecheck
npm run build
```
