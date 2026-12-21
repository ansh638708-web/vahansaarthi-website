import { useSearchParams } from 'react-router';
import { BadgeCheck, MessageCircle, Phone } from 'lucide-react';
import BookingForm from '@/components/BookingForm';
import { SITE, telLink, waLink } from '@/lib/site';
import { useLang } from '@/lib/i18n';

export default function Book() {
  const [params] = useSearchParams();
  const { t } = useLang();
  return (
    <section className="bg-sky-soft py-12 sm:py-16">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 md:px-6 lg:grid-cols-[minmax(0,.85fr)_minmax(0,1.15fr)]">
        <div className="min-w-0">
          <span className="text-sm font-bold text-saffron-2">{t("Driver booking")}</span>
          <h1 className="mt-2 text-[clamp(30px,4vw,46px)] leading-tight font-extrabold tracking-tight text-ink">{t("Book a verified driver in Uttar Pradesh")}</h1>
          <p className="mt-4 text-[17px] text-slate-600">{t("Fill in the details and our team will call you to confirm the driver and the price. Prefer to talk? Call or WhatsApp us.")}</p>
          <ul className="mt-6 space-y-3 text-[15.5px] text-slate-700">
            {['Documents of every driver checked', 'Drivers for your own car, or car + driver', 'Price confirmed on call before the trip', 'All 75 districts of Uttar Pradesh'].map(x => (
              <li key={x} className="flex gap-2.5"><BadgeCheck className="size-5 flex-none text-emerald-500" />{t(x)}</li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a href={telLink} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 font-bold text-ink shadow-sm">
              <span className="grid size-11 place-items-center rounded-xl bg-ink text-white"><Phone className="size-5" /></span>
              <span>{t("Call us")}<br /><span className="font-semibold text-slate-500">{SITE.phoneDisplay}</span></span>
            </a>
            <a href={waLink('Hello VahanSaarthi, I want to book a driver.')} target="_blank" rel="noopener" className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 font-bold text-ink shadow-sm">
              <span className="grid size-11 place-items-center rounded-xl bg-[#22c55e] text-white"><MessageCircle className="size-5" /></span>
              <span>{t("WhatsApp")}<br /><span className="font-semibold text-slate-500">{SITE.phoneDisplay}</span></span>
            </a>
          </div>
        </div>
        <BookingForm initialService={params.get('service') ?? undefined} />
      </div>
    </section>
  );
}
