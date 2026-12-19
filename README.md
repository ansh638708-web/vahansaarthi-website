# VahanSaarthi

Driver booking website for Uttar Pradesh: full-time, part-time, occasion and outstation drivers, plus airport, railway station and bus stand pickups.

| Path | What it is |
|---|---|
| `/#/` | Home page with services, how it works, cities, FAQ and a booking form |
| `/#/book` | Full booking / enquiry form |
| `/#/driver` | Driver portal: register, profile, photo, ID proof and driving licence upload |
| `/#/admin` | Admin CRM: bookings and driver approval |

Stack: React + TypeScript + Vite, Tailwind CSS, React Bits components (Aurora, SplitText, ShinyText, SpotlightCard, CountUp), Supabase (database, auth, private file storage).

- Contact details: `src/lib/site.ts`
- Supabase URL / publishable key: `src/lib/supabase.ts` (never commit the secret key)
- Database setup: `supabase/schema.sql`
- Deploy: run `npm run build`, then publish the `dist` folder to the `gh-pages` branch (GitHub Pages serves that branch).

Local: `npm install`, then `npm run dev`.
