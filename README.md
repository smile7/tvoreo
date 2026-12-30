# Tvoreo — началната страница

Next.js (App Router) + TypeScript + собствен CSS. Начална страница на `/` (BG) и `/en` (EN).

## Пускане
    npm install
    npm run dev          # http://localhost:3000
    npm run build && npm start

## Променливи (Vercel → Settings → Environment Variables)
- Индексиране (Google и др.): по подразбиране **включено** на production и локално; **изключено** на Vercel preview. По желание: `TVOREO_INDEX=1` (принудително on) или `TVOREO_INDEX=0` (принудително off).
- Доставка на запитвания от оценителя и кратката форма (`/api/lead`), едно от двете:
  - `RESEND_API_KEY` + `LEAD_TO` (имейл/и със запетая) + по желание `LEAD_FROM`: имейл през Resend (домейнът трябва да е потвърден в Resend).
  - `LEAD_WEBHOOK_URL`: JSON към webhook (Slack, Make, Zapier, CRM).
  Без тях локално и на preview формите показват „Демо режим“ и нищо не се изпраща. На production посетителят вижда грешка с имейла за контакт, също и когато доставката се провали.
  Всяко запитване получава вътрешен етикет hot / warm / early (вижда се само в имейла до екипа).

## SEO / AI
- Мета, Open Graph, Twitter карта, canonical и hreflang (bg, en, x-default → en) се генерират в `lib/seo.ts`. Картинки за споделяне: `public/og/`.
- Всеки език има собствен root layout (`app/(bg)`, `app/(en)`), за да са страниците статични и с верен `lang`.
- JSON-LD (`lib/structured-data.ts`): ProfessionalService (с каталог услуги, без цени), Person, WebSite, WebPage, CreativeWork (All4Ruse), FAQPage.
- `/llms.txt` и `/llms-full.txt` се сглобяват от речниците (`lib/llms.ts`); `robots.txt`, `sitemap.xml`.
- Английска версия: `/en` (преводите са в `lib/i18n/en.ts`, българските в `lib/i18n/bg.ts`).
