import { Link } from 'react-router';
import {
  BadgeCheck, Bus, CalendarDays, Clock3, IndianRupee, MapPin, MessageCircle, Phone, Plane, Route, ShieldCheck,
  Sparkles, TrainFront, UserCheck,
} from 'lucide-react';
import Aurora from '@/components/Aurora';
import SplitText from '@/components/SplitText';
import ShinyText from '@/components/ShinyText';
import SpotlightCard from '@/components/SpotlightCard';
import CountUp from '@/components/CountUp';
import BookingForm from '@/components/BookingForm';
import { CITIES, SERVICES, SITE, telLink, waLink } from '@/lib/site';

const ICONS = { calendar: CalendarDays, clock: Clock3, sparkles: Sparkles, plane: Plane, train: TrainFront, bus: Bus, route: Route } as const;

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

export default function Home() {
  return (
    <>
      {/* ---------- hero ---------- */}
      <section className="relative isolate overflow-hidden bg-ink">
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
          <Aurora colorStops={['#1d3170', '#f59e0b', '#2563eb']} amplitude={1.1} blend={0.55} speed={0.6} />
        </div>
        <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-ink/30 via-ink/60 to-ink" />
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 px-4 pt-12 pb-16 md:px-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,.9fr)] lg:pt-16 lg:pb-24">
          <div className="min-w-0 lg:pt-12">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold backdrop-blur">
              <MapPin className="size-4 text-saffron" />
              <ShinyText text={`Now booking in all 75 districts of ${SITE.region}`} color="#cbd5e1" shineColor="#ffffff" speed={3} />
            </span>
            <SplitText
              tag="h1"
              text="Hire a trusted driver, anytime, anywhere in UP"
              className="mt-5 text-[clamp(36px,5.2vw,60px)] leading-[1.05] font-extrabold tracking-tight text-white"
              splitType="words"
              trigger="load"
              delay={60}
              duration={0.7}
              textAlign="left"
            />
            <p className="mt-5 max-w-xl text-[17.5px] leading-relaxed text-slate-300">
              Full-time and part-time drivers, drivers for weddings and occasions, and on-time pickups from airports, railway stations and bus stands.
              Verified, experienced drivers for your car, booked in minutes.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/book" className="rounded-xl bg-saffron px-6 py-3.5 font-extrabold text-ink shadow-lg shadow-saffron/20 transition hover:bg-saffron-2">Book a driver</Link>
              <a href={waLink('Hello VahanSaarthi, I want to book a driver.')} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 font-bold text-white ring-1 ring-white/20 backdrop-blur transition hover:bg-white/15">
                <MessageCircle className="size-5" />WhatsApp us
              </a>
              <a href={telLink} className="inline-flex items-center gap-2 rounded-xl px-4 py-3.5 font-bold text-slate-200 hover:text-white"><Phone className="size-5" />{SITE.phoneDisplay}</a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px] font-medium text-slate-300">
              {['Verified drivers', 'Your car or ours', 'Price confirmed before trip'].map(t => (
                <li key={t} className="flex items-center gap-2"><BadgeCheck className="size-5 text-saffron" />{t}</li>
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
            [SERVICES.length, '', 'driver services'],
            [CITIES.length, '+', 'major cities'],
            [24, '×7', 'online booking'],
          ].map(([n, suf, l]) => (
            <div key={String(l)} className="text-center">
              <div className="text-[34px] font-extrabold tracking-tight text-ink"><CountUp to={Number(n)} suffix={String(suf)} duration={1.6} trigger="view" /></div>
              <div className="text-sm font-medium text-slate-500">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- services ---------- */}
      <section id="services" className="bg-sky-soft py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold text-saffron-2">Our services</span>
            <h2 className="mt-2 text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight text-ink">A driver for every need</h2>
            <p className="mt-3 text-[17px] text-slate-600">Daily duty, a few hours, a special occasion or a pickup at the station. Choose the service and book in a minute.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map(s => {
              const Icon = ICONS[s.icon];
              return (
                <SpotlightCard key={s.id} theme="light" spotlightColor="rgba(245, 158, 11, 0.22)" className="flex flex-col rounded-2xl p-6">
                  <span className="grid size-12 place-items-center rounded-xl bg-ink text-saffron"><Icon className="size-6" /></span>
                  <h3 className="mt-4 text-xl font-bold text-ink">{s.title}</h3>
                  <p className="mt-2 text-[15px] text-slate-600">{s.short}</p>
                  <ul className="mt-4 space-y-1.5 text-sm text-slate-600">
                    {s.points.map(p => <li key={p} className="flex gap-2"><BadgeCheck className="mt-0.5 size-4 flex-none text-emerald-500" />{p}</li>)}
                  </ul>
                  <Link to={`/book?service=${s.id}`} className="mt-5 font-bold text-ink-3 hover:text-saffron-2">Book this service →</Link>
                </SpotlightCard>
              );
            })}
            <div className="flex flex-col justify-center rounded-2xl bg-ink p-6 text-white">
              <h3 className="text-xl font-bold">Not sure what to book?</h3>
              <p className="mt-2 text-slate-300">Tell us your plan on WhatsApp and we will suggest the right driver and plan.</p>
              <a href={waLink('Hello VahanSaarthi, please help me choose a driver service.')} target="_blank" rel="noopener" className="mt-5 inline-flex w-fit items-center gap-2 rounded-xl bg-saffron px-5 py-3 font-bold text-ink"><MessageCircle className="size-5" />Ask on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- how it works ---------- */}
      <section id="how" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold text-saffron-2">How it works</span>
            <h2 className="mt-2 text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight text-ink">Book a driver in 4 simple steps</h2>
          </div>
          <ol className="relative mt-12 grid gap-8 md:grid-cols-4">
            <div className="absolute top-7 right-[12%] left-[12%] hidden h-0.5 bg-gradient-to-r from-saffron via-ink-3 to-saffron md:block" aria-hidden="true" />
            {STEPS.map(([t, d], i) => (
              <li key={t} className="relative text-center">
                <span className="relative mx-auto grid size-14 place-items-center rounded-2xl bg-ink text-xl font-extrabold text-saffron ring-8 ring-white">{i + 1}</span>
                <h3 className="mt-4 text-lg font-bold text-ink">{t}</h3>
                <p className="mt-1.5 text-[15px] text-slate-600">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- why ---------- */}
      <section className="bg-ink py-20 text-white">
        <div className="mx-auto max-w-7xl px-4 md:px-6">
          <div className="grid items-end gap-6 md:grid-cols-2">
            <h2 className="text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight">Why families and businesses choose {SITE.name}</h2>
            <p className="text-[17px] text-slate-300">A saarthi guides the journey. Our drivers are checked, trained on courtesy and safety, and matched to your need.</p>
          </div>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY.map(w => (
              <div key={w.title} className="rounded-2xl border border-white/10 bg-white/[.04] p-6">
                <w.icon className="size-8 text-saffron" />
                <h3 className="mt-4 text-lg font-bold">{w.title}</h3>
                <p className="mt-2 text-[15px] text-slate-300">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- cities ---------- */}
      <section id="cities" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 text-center md:px-6">
          <span className="text-sm font-bold text-saffron-2">Service area</span>
          <h2 className="mt-2 text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight text-ink">Drivers across Uttar Pradesh</h2>
          <p className="mx-auto mt-3 max-w-2xl text-[17px] text-slate-600">Booking open in all 75 districts. Popular cities:</p>
          <div className="mx-auto mt-8 flex max-w-4xl flex-wrap justify-center gap-2.5">
            {CITIES.map(c => (
              <Link key={c} to="/book" className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 font-semibold text-ink transition hover:border-saffron hover:bg-saffron-50">
                <MapPin className="size-4 text-saffron-2" />{c}
              </Link>
            ))}
            <span className="inline-flex items-center rounded-full bg-ink px-4 py-2 font-semibold text-white">+ all other districts</span>
          </div>
        </div>
      </section>

      {/* ---------- driver CTA ---------- */}
      <section className="bg-gradient-to-br from-saffron to-saffron-2 py-16">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6 px-4 md:px-6">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(26px,3.2vw,38px)] font-extrabold tracking-tight text-ink">Are you a driver? Join {SITE.name}</h2>
            <p className="mt-2 text-[17px] text-ink/80">Register free with your photo, ID proof and driving licence. Get full-time, part-time and trip duties near you.</p>
          </div>
          <Link to="/driver" className="rounded-xl bg-ink px-7 py-4 font-extrabold text-white shadow-lg transition hover:bg-ink-2">Register as a driver</Link>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section id="faq" className="bg-sky-soft py-20">
        <div className="mx-auto max-w-3xl px-4 md:px-6">
          <h2 className="text-center text-[clamp(28px,3.6vw,42px)] font-extrabold tracking-tight text-ink">Frequently asked questions</h2>
          <div className="mt-10 space-y-3">
            {FAQS.map(([q, a], i) => (
              <details key={q} open={i === 0} className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold text-ink">
                  {q}<span className="grid size-8 flex-none place-items-center rounded-full bg-sky-soft text-xl text-ink-3 transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-[15.5px] leading-relaxed text-slate-600">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- final CTA ---------- */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl rounded-3xl bg-ink px-6 py-12 text-center text-white sm:px-12">
          <h2 className="text-[clamp(26px,3.4vw,40px)] font-extrabold tracking-tight">Need a driver today?</h2>
          <p className="mx-auto mt-3 max-w-xl text-[17px] text-slate-300">Call or WhatsApp us, or fill the booking form. We will confirm your driver quickly.</p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/book" className="rounded-xl bg-saffron px-6 py-3.5 font-extrabold text-ink">Book a driver</Link>
            <a href={telLink} className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 font-bold ring-1 ring-white/20"><Phone className="size-5" />Call {SITE.phoneDisplay}</a>
          </div>
        </div>
      </section>
    </>
  );
}
