# Master Lungo — MVP Frontend

This is the first responsive frontend prototype for Master Lungo.

## Run locally
Open `index.html` in a modern browser. No build step is required.

## Included
- Responsive Arabic RTL landing page and website shell
- Nine language cards
- Course / CEFR level showcase (A1–C1)
- Kids learning area showcase
- Translator interface shell
- Three-day trial signup modal (frontend validation only)
- Responsive navigation and UI interactions
- CSS 3D-inspired visual elements and floating multilingual words

## Important: prototype, not production
The UI is not connected to authentication, a database, payment processing, course video hosting, ebooks, exam scoring, certificate issuance, or a translation provider. The translator does not fabricate translations. Signup currently validates the form locally and does not create an account.

## Recommended production architecture
- Web: Next.js + TypeScript + Tailwind
- Mobile: React Native + Expo
- API: NestJS / Node.js
- Database: PostgreSQL
- Authentication: managed auth or secure server-side sessions
- Media: object storage + video delivery/CDN
- Payments: country-appropriate providers with DZD/USD/EUR support
- Translation and speech: dedicated translation, speech recognition and TTS APIs

## Production gates
Before launch, implement and test:
1. User accounts, email verification, password reset and role-based access.
2. Trial entitlement timestamps, anti-abuse controls, billing, cancellation and receipts.
3. Course CMS, protected media, ebook access and progress tracking.
4. Chapter quizzes, final exams, grading rules and auditable certificates.
5. Kids-safe content, parental consent and privacy controls.
6. Translation API, speech-to-text and text-to-speech with quotas.
7. Automated unit, integration, accessibility, security and end-to-end tests.
8. Android/iOS builds, store compliance and device testing.
