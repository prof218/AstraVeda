# MS Astrology — Mahender Singh

**Live:** https://astraveda-six.vercel.app

*First Time, Original Intelligence Applied in Vedic Science.*

A simple website for astrologer **Mahender Singh**: 30 years of practice across Vedic Astrology, BNN, Lal Kitab, KP Astrology, Numerology and Graphology. Consultations by phone and email.

## Pages

| Route | Content |
| --- | --- |
| `/` | Animated cosmic hero, introduction, life areas, approach, how it works, fees, FAQ |
| `/about` | Mahender Singh's story, six disciplines and approach |
| `/services` | Life areas, consultation types and fees |
| `/book-consultation` | Booking form that opens WhatsApp or email with the request ready to send |
| `/contact` | WhatsApp, phone, email and hours |
| `/privacy-policy`, `/terms` | Legal pages |

## Features

- **Light and dark theme** — toggle in the header; follows the device by default and remembers the choice. Light theme uses cream, maroon and gerua (saffron); dark theme uses deep space and purple.
- **Animated hero** — Sun, tilted zodiac ring, orbiting planets with real axial rotation, Saturn's rings, nebula, galaxy, comet and Earth's night-side horizon. Respects reduced-motion settings.
- **Booking without a backend** — the visitor chooses a consultation, enters birth details and a question, and taps *Send on WhatsApp* or *Send by Email*.
- Fully responsive, with a dedicated phone layout for the hero.

## Consultations & fees

| Consultation | Duration | Fee |
| --- | --- | --- |
| Ask 1 Question | 10 minutes (phone) | ₹1,100 |
| Phone Consultation | 30 minutes | ₹2,100 |
| Email Consultation | Up to 3 questions, reply in 7–10 days | ₹1,100 |

## Contact

WhatsApp / phone: +91-9205573935 · Email: contactmsastrologer@gmail.com

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, GSAP and Motion. Content lives in `src/data/` (`site.ts`, `astrologer.ts`, `pricing.ts`). Pushes to `main` deploy automatically to Vercel.
