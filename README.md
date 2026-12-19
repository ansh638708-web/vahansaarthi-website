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
- Deploy: pushing to `main` builds and publishes to GitHub Pages (`.github/workflows/deploy.yml`).

Local: `npm install`, then `npm run dev`.
