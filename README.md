# Cardlino Digital Solutions — Landing Page

One-page site for Cardlino Digital Solutions, a CAC-registered technology business
("Empowering Lives Through Technology."). Built with Next.js 16, React 19 and Tailwind CSS 4.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

All copy lives in `src/lib/site.ts`. Brand colours (navy, green, silver) are sampled from the
client's shield logo and set as tokens in `src/app/globals.css`. The logo mark is redrawn as
SVG in `src/components/Logo.tsx` so it stays sharp on light and dark backgrounds.

The enquiry form opens WhatsApp with a pre-filled message. Nothing is stored on the site.

## To confirm with the client

- Is **0907 097 0162** on WhatsApp? Every WhatsApp button uses it.
- The exact VTU items offered (the site lists airtime, data, electricity tokens and cable TV).
- The live domain (placeholder: `https://www.cardlino.com` in `src/lib/site.ts`).
- The hero phone screen is an illustration of the services. If Cardlino has its own app or VTU
  portal, link to it and match the screen to the real product.
- Optional: CAC RC/BN number, email address, office address and social handles.
