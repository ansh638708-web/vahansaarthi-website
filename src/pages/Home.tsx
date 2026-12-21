import { useState } from 'react';
import { Link } from 'react-router';
import {
  ArrowRight, BadgeCheck, Bus, CalendarDays, Clock3, Droplets, GraduationCap, IndianRupee, MapPin, MessageCircle, Phone, Plane,
  Route, ShieldCheck, Sparkles, TrainFront, UserCheck,
} from 'lucide-react';
import Aurora from '@/components/Aurora';
import SplitText from '@/components/SplitText';
import ShinyText from '@/components/ShinyText';
import SpotlightCard from '@/components/SpotlightCard';
import CountUp from '@/components/CountUp';
import BookingForm from '@/components/BookingForm';
import { CITIES, SERVICE_GROUPS, SERVICES, SITE, telLink, waLink } from '@/lib/site';
import { useLang } from '@/lib/i18n';

const ICONS = { calendar: CalendarDays, clock: Clock3, sparkles: Sparkles, plane: Plane, train: TrainFront, bus: Bus, route: Route, droplets: Droplets, graduation: GraduationCap } as const;

const STEPS = [
  ['Tell us what you need', 'Fill the booking form or WhatsApp us with the service, city, date and time.'],
  ['We confirm on call', 'Our team calls you to confirm the driver, timing and the price. No hidden charges.'],
  ['Your driver arrives', 'A verified, experienced driver reaches your pickup point on time.'],
  ['Pay after the service', 'Pay as agreed once the trip or duty is done. Book again anytime.'],
];

const WHY = [
  { icon: ShieldCheck, title: 'Verified drivers', text: 'Every driver submits a photo, ID proof and driving licence, which our team checks before approval.' },
  { icon: UserCheck, title: 'Experienced & polite', text: 'Drivers who know city traffic and highways, and treat your family and your car with care.' },
  { icon: Clock3, title: 'On time, every time', text: 'Pickups planned around your flight, train or bus, with a replacement if a driver is unavailable.' },
  { icon: IndianRupee, title: 'Clear pricing', text: 'The price is confirmed with you on call before the trip. No surprises later.' },
];

const FAQS = [
  ['Do you provide only the driver, or the car too?', 'Both. Most customers book a driver for their own car. If you need a car as well, choose "Need car + driver" in the form and we will arrange it.'],
  ['Which places do you cover?', `We take bookings across all 75 districts of ${SITE.region}, including Lucknow, Kanpur, Prayagraj, Varanasi, Agra, Noida, Ghaziabad, Meerut and Gorakhpur.`],
  ['How are drivers verified?', 'Drivers register on our driver portal with their photo, ID proof (Aadhaar or PAN) and driving licence. Our team checks these before a driver is approved.'],
  ['How is the price decided?', 'It depends on the service, hours or distance, city and the type of car. We confirm the exact price with you on call before the booking.'],
  ['Can I book for an airport, railway station or bus stand pickup?', 'Yes. Share your flight, train or bus details in the form and the driver will reach on time, even early in the morning or late at night.'],
  ['Can I book a full-time driver?', 'Yes. Choose "Full-time driver", select the duty hours and we will share suitable drivers for a monthly arrangement.'],
];

function Services() {
  const { t } = useLang();
  const [group, setGroup] = useState<(typeof SERVICE_GROUPS)[number]['id']>('driver');
  const g = SERVICE_GROUPS.find(x => x.id === group)!;
  const list = SERVICES.filter(s => s.group === group);
  return (
    <section id="services" className="bg-sky-soft py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="max-w-2xl">
            <span className="text-sm font-bold tracking-wide text-saffron-2 uppercase">{t("Our services")}</span>
            <h2 className="mt-2 text-[clamp(30px,3.8vw,46px)] leading-tight font-extrabold tracking-tight text-ink">{t("Everything your car needs, in one place")}</h2>
            <p className="mt-3 text-[17px] text-slate-600">{t("Professional drivers, on-time pickups, doorstep car cleaning and driving lessons in your own car, across Uttar Pradesh.")}</p>
          </div>
          <div role="tablist" aria-label="Service categories" className="flex max-w-full gap-1 overflow-x-auto rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm">
            {SERVICE_GROUPS.map(x => (
              <button key={x.id} role="tab" aria-selected={group === x.id} onClick={() => setGroup(x.id)}
                className={`rounded-xl px-4 py-2.5 text-[15px] font-bold whitespace-nowrap transition ${group === x.id ? 'bg-ink text-white shadow' : 'text-slate-600 hover:bg-sky-soft'}`}>
                {t(x.label)}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-8 text-[15px] font-medium text-slate-500">{t(g.blurb)}</p>
        <div className={`mt-5 grid gap-5 sm:grid-cols-2 ${list.length > 2 ? 'lg:grid-cols-3' : ''}`}>
          {list.map((s, i) => {
            const Icon = ICONS[s.icon];
            const href = s.page || `/book?service=${s.id}`;
            return (
              <SpotlightCard key={s.id} theme="light" spotlightColor="rgba(255, 115, 2, 0.18)" className="group flex flex-col rounded-3xl p-7">
                <div className="flex items-start justify-between gap-3">
                  <span className="grid size-14 place-items-center rounded-2xl bg-ink text-saffron shadow-md"><Icon className="size-7" /></span>
                  {s.popular ? <span className="rounded-full bg-saffron px-3 py-1 text-xs font-extrabold text-ink">{t("Most booked")}</span> : <span className="text-sm font-bold text-slate-300">0{i + 1}</span>}
                </div>
                <h3 className="mt-5 text-[21px] font-extrabold tracking-tight text-ink">{t(s.title)}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-600">{t(s.short)}</p>
                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-5 text-[14.5px] text-slate-700">
                  {s.points.map(p => <li key={p} className="flex gap-2.5"><BadgeCheck className="mt-0.5 size-4.5 flex-none text-saffron-2" />{t(p)}</li>)}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-3 pt-6">
                  <Link to={href} className="inline-flex items-center gap-2 rounded-xl bg-ink px-4 py-2.5 text-sm font-bold whitespace-nowrap text-white transition group-hover:bg-saffron group-hover:text-ink">
                    {t(s.page ? 'View plans' : 'Book now')}<ArrowRight className="size-4" />
                  </Link>
                  <a href={waLink(`Hello ${SITE.name}, I want to know about: ${s.title}.`)} target="_blank" rel="noopener" className="text-sm font-semibold whitespace-nowrap text-slate-500 hover:text-ink">{t("Ask on WhatsApp")}</a>
                </div>
              </SpotlightCard>
            );
          })}
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl bg-ink p-6 text-white sm:p-8">
          <div><h3 className="text-xl font-bold">{t("Not sure what to book?")}</h3><p className="mt-1 text-slate-300">{t("Tell us your plan on WhatsApp and we will suggest the right service.")}</p></div>
          <a href={waLink(`Hello ${SITE.name}, please help me choose a service.`)} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl bg-saffron px-5 py-3 font-bold text-ink"><MessageCircle className="size-5" />{t("Ask on WhatsApp")}</a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { t, lang } = useLang();
  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
          <Aurora colorStops={['#3a2a1c', '#ff7302', '#ffb15c']} amplitude={1.1} blend={0.55} speed={0.6} />
        </div>
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink/30 via-ink/60 to-ink" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 pt-12 pb-16 md:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:pt-16 lg:pb-24">
          <div className="min-w-0 lg:pt-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold backdrop-blur">
              <MapPin className="size-4 text-saffron" />
              <ShinyText text={t('Now booking in all 75 districts of Uttar Pradesh')} color="#cbd5e1" shineColor="#ffffff" speed={3} />
            </span>
            <SplitText
              key={lang}
              tag="h1"
              text={t('Hire a trusted driver, anytime, anywhere in UP')}
              className="mt-5 text-[clamp(36px,5.2vw,60px)] leading-[1.05] font-extrabold tracking-tight text-white"
              splitType="words"
              trigger="load"
              delay={60}
              duration={0.7}
              textAlign="left"
            />
            <p className="mt-5 max-w-xl text-[17.5px] leading-relaxed text-slate-300">
              {t('Full-time and part-time drivers, drivers for weddings and occasions, and on-time pickups from airports, railway stations and bus stands. Verified, experienced drivers for your car, booked in minutes.')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/book" className="rounded-xl bg-saffron px-6 py-3.5 font-extrabold text-ink shadow-lg shadow-saffron/20 transition hover:bg-saffron-2">{t("Book a driver")}</Link>
              <a href={waLink('Hello VahanSaarthi, I want to book a driver.')} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 font-bold text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/15">
                <MessageCircle className="size-5" />{t("WhatsApp us")}
              </a>
              <a href={telLink} className="inline-flex items-center gap-2 rounded-xl px-4 py-3.5 font-bold text-slate-200 hover:text-white"><Phone className="size-5" />{SITE.phoneDisplay}</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium text-slate-300">
              {['Verified drivers', 'Your car or ours', 'Price confirmed before trip'].map(x => (
                <li key={x} className="flex items-center gap-2"><BadgeCheck className="size-5 text-saffron" />{t(x)}</li>
              ))}
            </ul>
          </div>
          <div id="book" className="min-w-0 lg:pl-4"><BookingForm compact /></div>
        </div>
      </section>

      {/* ---------- stats ---------- */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-6 px-4 py-8 md:grid-cols-4 md:px-6">
          {[
            [75, '', 'districts covered'],
            [SERVICES.length, '', 'services'],
            [CITIES.length, '+', 'major cities'],
            [24, '×7', 'online booking'],
          ].map(([n, suf, l]) => (
            <div key={String(l)} className="text-center">
              <div className="text-[34px] font-extrabold tracking-tight text-ink"><CountUp to={Number(n)} suffix={String(suf)} duration={1.6} trigger="view" /></div>
              <div className="text-sm font-medium text-slate-500">{t(String(l))}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- services ---------- */}
      <Services />

      {/* ---------- how it works ---------- */}
      <section id="how" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold text-saffron-2">{t("How it works")}</span>
            <h2 className="mt-2 text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight text-ink">{t("Book a driver in 4 simple steps")}</h2>
          </div>
          <ol className="relative mt-12 grid gap-8 md:grid-cols-4">
            <div className="absolute top-7 right-[12%] left-[12%] hidden h-0.5 bg-gradient-to-r from-saffron via-ink-3 to-saffron md:block" aria-hidden="true" />
            {STEPS.map(([s, d], i) => (
              <li key={s} className="relative text-center">
                <span className="relative mx-auto grid size-14 place-items-center rounded-2xl bg-ink text-xl font-extrabold text-saffron ring-8 ring-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-ink">{t(s)}</h3>
                <p className="mt-1.5 text-[15px] text-slate-600">{t(d)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- why ---------- */}
      <section className="bg-ink py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid items-end gap-6 md:grid-cols-2">
            <h2 className="text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight">{t("Why families and businesses choose VahanSaarthi")}</h2>
            <p className="text-[17px] text-slate-300">{t("A saarthi guides the journey. Our drivers are checked, trained on courtesy and safety, and matched to your need.")}</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map(w => (
              <div key={w.title} className="rounded-2xl border border-white/10 bg-white/[.04] p-6">
                <w.icon className="size-8 text-saffron" />
                <h3 className="mt-4 text-lg font-bold">{t(w.title)}</h3>
                <p className="mt-2 text-[15px] text-slate-300">{t(w.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- cities ---------- */}
      <section id="cities" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 text-center md:px-6">
          <span className="text-sm font-bold text-saffron-2">{t("Service area")}</span>
          <h2 className="mt-2 text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight text-ink">{t("Drivers across Uttar Pradesh")}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-[17px] text-slate-600">{t("Booking open in all 75 districts. Popular cities:")}</p>
          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {CITIES.map(c => (
              <Link key={c} to="/book" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 font-semibold text-ink transition hover:border-saffron hover:bg-saffron-50">
                <MapPin className="size-4 text-saffron-2" />{t(c)}
              </Link>
            ))}
            <span className="inline-flex items-center rounded-full bg-ink px-4 py-2 font-semibold text-white">{t("+ all other districts")}</span>
          </div>
        </div>
      </section>

      {/* ---------- driver CTA ---------- */}
      <section className="bg-gradient-to-br from-saffron to-saffron-2 py-16">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 md:px-6">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(26px,3.2vw,38px)] font-extrabold tracking-tight text-ink">{t("Are you a driver? Join VahanSaarthi")}</h2>
            <p className="mt-2 text-[17px] text-ink/80">{t("Register free with your photo, ID proof and driving licence. Get full-time, part-time and trip duties near you.")}</p>
          </div>
          <Link to="/driver" className="rounded-xl bg-ink px-7 py-4 font-extrabold text-white shadow-lg transition hover:bg-ink-2">{t("Register as a driver")}</Link>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="bg-sky-soft py-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="text-center text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight text-ink">{t("Frequently asked questions")}</h2>
          <div className="mt-10 space-y-3">
            {FAQS.map(([q, a], i) => (
              <details key={q} open={i === 0} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold text-ink">
                  {t(q)}<span className="grid size-8 flex-none place-items-center rounded-full bg-sky-soft text-xl text-ink-3 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">{t(a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- final CTA ---------- */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl rounded-3xl bg-ink px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-[clamp(26px,3.4vw,40px)] font-extrabold tracking-tight">{t("Need a driver today?")}</h2>
          <p className="mx-auto mt-3 max-w-xl text-[17px] text-slate-300">{t("Call or WhatsApp us, or fill the booking form. We will confirm your driver quickly.")}</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/book" className="rounded-xl bg-saffron px-6 py-3.5 font-extrabold text-ink">{t("Book a driver")}</Link>
            <a href={telLink} className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 font-bold ring-1 ring-white/20"><Phone className="size-5" />{t("Call")} {SITE.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
