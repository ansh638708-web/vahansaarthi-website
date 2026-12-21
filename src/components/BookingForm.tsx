import { useMemo, useState, type FormEvent } from 'react';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import { db } from '@/lib/supabase';
import { SERVICES, SITE, UP_DISTRICTS, waLink, type ServiceId } from '@/lib/site';
import { useLang } from '@/lib/i18n';

const CAR_OPTIONS = [
  'My own car: manual',
  'My own car: automatic',
  'Need car + driver: hatchback',
  'Need car + driver: sedan',
  'Need car + driver: SUV / MUV',
  'Need car + driver: tempo traveller',
];
const CAR_BY_SERVICE: Record<string, { label: string; options: string[] }> = {
  'car-cleaning': { label: 'Your car', options: ['Hatchback', 'Sedan', 'SUV / MUV', 'Luxury car', 'More than one car'] },
  'driving-training': { label: 'Your car (needed for practice)', options: ['My own car: manual', 'My own car: automatic'] },
};

const DURATION: Record<string, { label: string; options: string[] }> = {
  'full-time': { label: 'Duty hours', options: ['8 hours / day', '10 hours / day', '12 hours / day', 'Live-in driver'] },
  'part-time': { label: 'For how long', options: ['2–4 hours', 'Half day (up to 6 hours)', 'Full day (up to 12 hours)', 'Multiple days'] },
  occasion: { label: 'For how long', options: ['Half day', 'Full day', '2–3 days', 'More than 3 days'] },
  outstation: { label: 'Trip type', options: ['One-way', 'Round trip, same day', 'Round trip, multiple days'] },
  'car-cleaning': { label: 'Plan', options: ['Daily cleaning (monthly plan)', 'Weekly cleaning (monthly plan)', 'Monthly deep clean', 'One-time cleaning'] },
  'driving-training': { label: 'Training plan', options: ['7 days', '15 days', '30 days', 'Just a few practice sessions'] },
};

const label = 'block text-[13px] font-semibold text-slate-700';
const field =
  'mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[16px] text-ink outline-none transition focus:border-ink-3 focus:bg-white focus:ring-4 focus:ring-orange-100';

const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

export default function BookingForm({ initialService, compact = false }: { initialService?: string; compact?: boolean }) {
  const { t } = useLang();
  const startService = (SERVICES.find(s => s.id === initialService)?.id ?? 'part-time') as ServiceId;
  const [f, setF] = useState({
    name: '', phone: '', service: startService as string, city: '', pickup: '', drop: '',
    date: '', time: '', duration: '', car: (CAR_BY_SERVICE[startService] ?? { options: CAR_OPTIONS }).options[0], notes: '',
  });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState<null | { saved: boolean; wa: string }>(null);
  const set = (k: keyof typeof f) => (v: string) => setF(p => ({ ...p, [k]: v }));
  const svc = SERVICES.find(s => s.id === f.service);
  const dur = DURATION[f.service];
  const isPickup = ['airport', 'station', 'bus'].includes(f.service);
  const atHome = f.service === 'car-cleaning' || f.service === 'driving-training';
  const carSel = CAR_BY_SERVICE[f.service] ?? { label: 'Car', options: CAR_OPTIONS };
  const pickupLabel = f.service === 'airport' ? 'Airport / pickup point' : f.service === 'station' ? 'Railway station / pickup point' : f.service === 'bus' ? 'Bus stand / pickup point' : atHome ? 'Your address' : 'Pickup address';

  const message = useMemo(() => [
    f.service === 'car-cleaning' ? `Hello ${SITE.name}, I want a car cleaning plan.` : f.service === 'driving-training' ? `Hello ${SITE.name}, I want to learn driving in my car.` : `Hello ${SITE.name}, I want to book a driver.`,
    `Name: ${f.name || '-'}`,
    `Mobile: ${f.phone.replace(/\D/g, '')}`,
    `Service: ${svc?.title ?? f.service}`,
    `City / district: ${f.city || '-'}`,
    `Pickup: ${f.pickup || '-'}`,
    f.drop ? `Drop: ${f.drop}` : '',
    `Date & time: ${f.date || '-'} ${f.time || ''}`.trim(),
    dur && f.duration ? `${dur.label}: ${f.duration}` : '',
    `Car: ${f.car}`,
    f.notes ? `Notes: ${f.notes}` : '',
  ].filter(Boolean).join('\n'), [f, svc, dur]);

  async function submit(e: FormEvent) {
    e.preventDefault();
    const phone = f.phone.replace(/\D/g, '');
    if (f.name.trim().length < 2) return setErr(t('Please enter your name.'));
    if (!/^[6-9]\d{9}$/.test(phone)) return setErr(t('Please enter a valid 10-digit mobile number.'));
    if (!f.city) return setErr(t('Please choose your city or district.'));
    if (!f.pickup.trim()) return setErr(t('Please enter the pickup location.'));
    if (!f.date) return setErr(t('Please choose the date.'));
    setErr(''); setBusy(true);
    let saved = false;
    if (db) {
      const { error } = await db.from('bookings').insert({
        name: f.name.trim().slice(0, 100), phone, service: f.service, city: f.city,
        pickup: f.pickup.trim().slice(0, 200), drop_location: f.drop.trim().slice(0, 200) || null,
        travel_date: f.date, travel_time: f.time || null, duration: f.duration || null,
        car: f.car, notes: f.notes.trim().slice(0, 500) || null,
      });
      saved = !error;
    }
    setBusy(false);
    setDone({ saved, wa: waLink(message) });
  }

  if (done) {
    return (
      <div className="rounded-3xl border border-slate-200 bg-white p-6 text-center shadow-xl shadow-ink/10 sm:p-8">
        <CheckCircle2 className="mx-auto size-14 text-emerald-500" />
        <h3 className="mt-3 text-2xl font-extrabold text-ink">{t(done.saved ? 'Booking request received!' : 'Almost done!')}</h3>
        <p className="mx-auto mt-2 max-w-sm text-slate-600">
          {t(done.saved
            ? 'Our team will call you shortly to confirm the driver and the price. You can also send the details on WhatsApp for a faster reply.'
            : 'Please send your booking details to us on WhatsApp to confirm.')}
        </p>
        <a href={done.wa} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#22c55e] px-6 py-3 font-bold text-white">
          <MessageCircle className="size-5" />{t("Send on WhatsApp")}
        </a>
        <button type="button" onClick={() => setDone(null)} className="mt-3 block w-full text-sm font-semibold text-slate-500 underline">{t("Make another booking")}</button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="rounded-3xl border border-slate-200 bg-white p-5 shadow-xl shadow-ink/10 sm:p-7">
      <span className="inline-block rounded-full bg-saffron-50 px-3 py-1 text-xs font-bold text-saffron-2">{t("Free enquiry · No advance")}</span>
      <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-ink">{t(f.service === 'car-cleaning' ? 'Book car cleaning' : f.service === 'driving-training' ? 'Book driving lessons' : 'Book a driver')}</h3>
      <p className="mt-1 text-sm text-slate-500">{t("Share the details and we will call you to confirm.")}</p>

      <div className={`mt-5 grid gap-3.5 ${compact ? '' : 'sm:grid-cols-2'}`}>
        <label className={`${label} sm:col-span-2`}>{t("Service")}
          <select className={field} value={f.service} onChange={e => { const v = e.target.value; setF(p => ({ ...p, service: v, duration: '', car: (CAR_BY_SERVICE[v] ?? { options: CAR_OPTIONS }).options[0] })); }}>
            {SERVICES.map(s => <option key={s.id} value={s.id}>{t(s.title)}</option>)}
          </select>
        </label>
        <label className={label}>{t("Your name")}<input className={field} autoComplete="name" value={f.name} onChange={e => set('name')(e.target.value)} placeholder={t("Full name")} /></label>
        <label className={label}>{t("Mobile number")}<input className={field} type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" value={f.phone} onChange={e => set('phone')(e.target.value)} placeholder={t("10-digit mobile")} /></label>
        <label className={`${label} sm:col-span-2`}>{t("City / district")}
          <input className={field} list="up-districts" value={f.city} onChange={e => set('city')(e.target.value)} placeholder={t("Type or choose, e.g. Lucknow")} />
          <datalist id="up-districts">{UP_DISTRICTS.map(d => <option key={d} value={d} />)}</datalist>
        </label>
        <label className={`${label} sm:col-span-2`}>{t(pickupLabel)}<input className={field} value={f.pickup} onChange={e => set('pickup')(e.target.value)} placeholder={t(isPickup ? 'e.g. Charbagh Railway Station' : 'House, area and landmark')} /></label>
        {!atHome && <label className={`${label} sm:col-span-2`}>{t("Drop location")} <span className="font-normal text-slate-400">{t("(optional)")}</span><input className={field} value={f.drop} onChange={e => set('drop')(e.target.value)} placeholder={t("Where should the driver drop you?")} /></label>}
        <label className={label}>{t(atHome ? 'Start date' : 'Date')}<input className={field} type="date" min={today()} value={f.date} onChange={e => set('date')(e.target.value)} /></label>
        <label className={label}>{t(atHome ? 'Preferred time' : 'Time')}<input className={field} type="time" value={f.time} onChange={e => set('time')(e.target.value)} /></label>
        {dur && (
          <label className={`${label} sm:col-span-2`}>{t(dur.label)}
            <select className={field} value={f.duration} onChange={e => set('duration')(e.target.value)}>
              <option value="">{t("Choose")}</option>
              {dur.options.map(o => <option key={o} value={o}>{t(o)}</option>)}
            </select>
          </label>
        )}
        <label className={`${label} sm:col-span-2`}>{t(carSel.label)}
          <select className={field} value={f.car} onChange={e => set('car')(e.target.value)}>
            {carSel.options.map(o => <option key={o} value={o}>{t(o)}</option>)}
          </select>
        </label>
        {!compact && <label className={`${label} sm:col-span-2`}>{t("Anything else?")} <span className="font-normal text-slate-400">{t("(optional)")}</span><textarea className={`${field} min-h-24`} maxLength={500} value={f.notes} onChange={e => set('notes')(e.target.value)} placeholder={t("Flight / train number, number of passengers, language preference…")} /></label>}
      </div>
      {err && <p role="alert" className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{err}</p>}
      <button type="submit" disabled={busy} className="mt-5 w-full rounded-xl bg-saffron py-3.5 text-[16px] font-extrabold text-ink shadow-md transition hover:bg-saffron-2 disabled:opacity-60">
        {t(busy ? 'Sending…' : atHome ? 'Get a quote' : 'Get my driver')}
      </button>
      <p className="mt-3 text-center text-xs text-slate-500">{t("Price is confirmed on call before we start. No advance payment needed to enquire.")}</p>
    </form>
  );
}
