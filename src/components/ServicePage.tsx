import type { ComponentType } from 'react';
import { BadgeCheck, Check, MessageCircle, Phone } from 'lucide-react';
import BookingForm from '@/components/BookingForm';
import ShinyText from '@/components/ShinyText';
import { SITE, telLink, waLink } from '@/lib/site';
import { useLang } from '@/lib/i18n';

type Icon = ComponentType<{ className?: string }>;
export type Plan = { name: string; tag?: string; desc: string; features: string[]; highlight?: boolean };

export default function ServicePage(p: {
  serviceId: string;
  badge: string;
  title: string;
  highlight: string;
  subtitle: string;
  heroPoints: string[];
  plansTitle: string;
  plansSub: string;
  plans: Plan[];
  includesTitle: string;
  includes: { icon: Icon; title: string; text: string }[];
  steps: [string, string][];
  faqs: [string, string][];
  note?: string;
  waText: string;
}) {
  const { t } = useLang();
  const goForm = () => document.getElementById('enquire')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  return (
    <>
      {/* hero */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,rgba(255,115,2,.28),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(255,177,92,.12),transparent_50%)]" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 pt-12 pb-16 md:px-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,.95fr)] lg:pt-16 lg:pb-20">
          <div className="min-w-0 lg:pt-8">
            <span className="inline-flex rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold">
              <ShinyText text={t(p.badge)} color="#cbd5e1" shineColor="#ffffff" speed={3} />
            </span>
            <h1 className="mt-5 text-[clamp(34px,4.8vw,56px)] leading-[1.05] font-extrabold tracking-tight text-white">
              {t(p.title)} <span className="text-saffron">{t(p.highlight)}</span>
            </h1>
            <p className="mt-5 max-w-xl text-[17.5px] leading-relaxed text-slate-300">{t(p.subtitle)}</p>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {p.heroPoints.map(x => (
                <li key={x} className="flex gap-2.5 text-[15.5px] font-medium text-slate-200"><BadgeCheck className="size-5 flex-none text-saffron" />{t(x)}</li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <button type="button" onClick={goForm} className="rounded-xl bg-saffron px-6 py-3.5 font-extrabold text-ink shadow-lg shadow-saffron/20 transition hover:bg-saffron-2">{t("Get a quote")}</button>
              <a href={waLink(p.waText)} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 font-bold text-white ring-1 ring-white/20 transition hover:bg-white/15"><MessageCircle className="size-5" />{t("WhatsApp us")}</a>
              <a href={telLink} className="inline-flex items-center gap-2 px-3 py-3.5 font-bold text-slate-200 hover:text-white"><Phone className="size-5" />{SITE.phoneDisplay}</a>
            </div>
          </div>
          <div id="enquire" className="min-w-0 scroll-mt-28"><BookingForm initialService={p.serviceId} compact /></div>
        </div>
      </section>

      {/* plans */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold tracking-wide text-saffron-2 uppercase">{t("Plans")}</span>
            <h2 className="mt-2 text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight text-ink">{t(p.plansTitle)}</h2>
            <p className="mt-3 text-[17px] text-slate-600">{t(p.plansSub)}</p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {p.plans.map(pl => (
              <div key={pl.name} className={`relative flex flex-col rounded-3xl border p-7 ${pl.highlight ? 'border-transparent bg-ink text-white shadow-2xl shadow-ink/25 lg:-my-3' : 'border-slate-200 bg-white'}`}>
                {pl.tag && <span className={`absolute -top-3.5 left-7 rounded-full px-3 py-1 text-xs font-bold ${pl.highlight ? 'bg-saffron text-ink' : 'bg-slate-900 text-white'}`}>{t(pl.tag)}</span>}
                <h3 className="text-2xl font-extrabold">{t(pl.name)}</h3>
                <p className={`mt-2 text-[15px] ${pl.highlight ? 'text-slate-300' : 'text-slate-600'}`}>{t(pl.desc)}</p>
                <div className={`mt-5 border-y py-4 ${pl.highlight ? 'border-white/10' : 'border-slate-100'}`}>
                  <span className={`text-sm font-semibold ${pl.highlight ? 'text-slate-400' : 'text-slate-500'}`}>{t("Price")}</span>
                  <div className="text-xl font-extrabold">{t("Shared on call")}</div>
                  <span className={`text-xs ${pl.highlight ? 'text-slate-400' : 'text-slate-500'}`}>{t("Depends on your city and car")}</span>
                </div>
                <ul className="mt-5 space-y-2.5">
                  {pl.features.map(f => (
                    <li key={f} className="flex gap-2.5 text-[15px]"><Check className={`mt-0.5 size-4.5 flex-none ${pl.highlight ? 'text-saffron' : 'text-emerald-600'}`} />{t(f)}</li>
                  ))}
                </ul>
                <button type="button" onClick={goForm} className={`mt-7 rounded-xl py-3 font-extrabold transition ${pl.highlight ? 'bg-saffron text-ink hover:bg-saffron-2' : 'bg-ink text-white hover:bg-ink-2'}`}>{t(`Choose ${pl.name.toLowerCase()}`)}</button>
              </div>
            ))}
          </div>
          {p.note && <p className="mx-auto mt-10 max-w-3xl rounded-2xl bg-sky-soft p-4 text-center text-[14.5px] text-slate-600">{t(p.note)}</p>}
        </div>
      </section>

      {/* includes */}
      <section className="bg-sky-soft py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="mx-auto max-w-2xl text-center text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight text-ink">{t(p.includesTitle)}</h2>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {p.includes.map(x => (
              <div key={x.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="grid size-12 place-items-center rounded-xl bg-saffron-50 text-saffron-2"><x.icon className="size-6" /></span>
                <h3 className="mt-4 text-lg font-bold text-ink">{t(x.title)}</h3>
                <p className="mt-1.5 text-[15px] text-slate-600">{t(x.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* steps */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <h2 className="text-center text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight text-ink">{t("How it works")}</h2>
          <ol className="relative mt-12 grid gap-8 md:grid-cols-4">
            <div className="absolute top-7 right-[12%] left-[12%] hidden h-0.5 bg-gradient-to-r from-saffron via-ink-3 to-saffron md:block" aria-hidden="true" />
            {p.steps.map(([s, d], i) => (
              <li key={s} className="relative text-center">
                <span className="relative mx-auto grid size-14 place-items-center rounded-2xl bg-ink text-xl font-extrabold text-saffron ring-8 ring-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-ink">{t(s)}</h3>
                <p className="mt-1.5 text-[15px] text-slate-600">{t(d)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* faq */}
      <section className="bg-sky-soft py-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="text-center text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight text-ink">{t("Questions, answered")}</h2>
          <div className="mt-10 space-y-3">
            {p.faqs.map(([q, a], i) => (
              <details key={q} open={i === 0} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold text-ink">
                  {t(q)}<span className="grid size-8 flex-none place-items-center rounded-full bg-saffron-50 text-xl text-saffron-2 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">{t(a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* cta */}
      <section className="bg-white py-16">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-6 rounded-3xl bg-gradient-to-br from-saffron to-saffron-2 px-6 py-10 sm:px-12">
          <div className="max-w-xl">
            <h2 className="text-[clamp(24px,3vw,34px)] font-extrabold tracking-tight text-ink">{t("Ready to start?")}</h2>
            <p className="mt-2 text-[17px] text-ink/80">{t("Tell us your city and timing. We will confirm the plan and the price on call.")}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={goForm} className="rounded-xl bg-ink px-6 py-3.5 font-extrabold text-white">{t("Get a quote")}</button>
            <a href={waLink(p.waText)} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 font-bold text-ink"><MessageCircle className="size-5" />{t("WhatsApp")}</a>
          </div>
        </div>
      </section>
    </>
  );
}
