import { useEffect, useState, type FormEvent } from 'react';
import { useLocation } from 'react-router';
import { CheckCircle2, MapPin, MessageCircle, Phone, User, X } from 'lucide-react';
import { db } from '@/lib/supabase';
import { SITE, UP_DISTRICTS, waLink } from '@/lib/site';
import { LangToggle, useLang } from '@/lib/i18n';

const DONE_KEY = 'vs_lead_done';     // set once the visitor has sent their details
const CLOSED_KEY = 'vs_lead_closed'; // time the visitor last closed the popup
const SHOW_AFTER_MS = 7000;
const REST_DAYS = 3;                 // after closing, stay quiet for this many days

const field = 'block w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pr-3.5 pl-11 text-[16px] text-ink outline-none transition focus:border-ink-3 focus:bg-white focus:ring-4 focus:ring-orange-100';

function shouldShow() {
  try {
    if (localStorage.getItem(DONE_KEY)) return false;
    const closed = Number(localStorage.getItem(CLOSED_KEY) || 0);
    return Date.now() - closed > REST_DAYS * 864e5;
  } catch { return false; }
}

export default function LeadPopup() {
  const { t, lang } = useLang();
  const { pathname } = useLocation();
  const quietPage = pathname.startsWith('/admin') || pathname.startsWith('/driver');
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ name: '', phone: '', location: '' });
  const [err, setErr] = useState('');
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (quietPage || !shouldShow()) return;
    const id = setTimeout(() => { if (shouldShow()) setOpen(true); }, SHOW_AFTER_MS);
    return () => clearTimeout(id);
  }, [quietPage]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }); // eslint-disable-line react-hooks/exhaustive-deps

  function close() {
    setOpen(false);
    if (!sent) try { localStorage.setItem(CLOSED_KEY, String(Date.now())); } catch { /* ignore */ }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const phone = f.phone.replace(/\D/g, '');
    if (f.name.trim().length < 2) return setErr(t('Please enter your name.'));
    if (!/^[6-9]\d{9}$/.test(phone)) return setErr(t('Please enter a valid 10-digit mobile number.'));
    if (f.location.trim().length < 2) return setErr(t('Please enter your location.'));
    setErr(''); setBusy(true);
    let ok = false;
    if (db) {
      const { error } = await db.from('bookings').insert({
        name: f.name.trim().slice(0, 100), phone, service: 'enquiry',
        city: f.location.trim().slice(0, 80), notes: 'Website welcome popup',
      });
      ok = !error;
    }
    setSaved(ok);
    try { localStorage.setItem(DONE_KEY, String(Date.now())); } catch { /* ignore */ }
    setBusy(false); setSent(true);
  }

  if (!open || quietPage) return null;

  const wa = waLink(`Hello ${SITE.name}, I need a driver.\nName: ${f.name.trim()}\nMobile: ${f.phone.replace(/\D/g, '')}\nLocation: ${f.location.trim()}`);

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-ink/60 p-4 backdrop-blur-sm" onClick={close}>
      <div role="dialog" aria-modal="true" aria-labelledby="lead-title" onClick={e => e.stopPropagation()}
        className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl shadow-black/40 animate-in fade-in zoom-in-95 duration-300">
        <div className="relative bg-ink px-6 pt-6 pb-7 text-white">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,115,2,.45),transparent_60%)]" />
          <div className="relative flex items-center justify-between gap-3">
            <LangToggle dark />
            <button type="button" onClick={close} aria-label={t('Close')} className="grid size-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"><X className="size-5" /></button>
          </div>
          <h2 id="lead-title" className="relative mt-5 text-[26px] leading-tight font-extrabold tracking-tight">
            {sent ? t('Thank you!') : lang === 'hi' ? <><span className="text-saffron">VahanSaarthi</span> में आपका स्वागत है</> : <>Welcome to <span className="text-saffron">VahanSaarthi</span></>}
          </h2>
          {!sent && <p className="relative mt-2 text-[15px] text-slate-300">{t('Share your name, number and location. Our team will call you back with the right driver.')}</p>}
        </div>

        {sent ? (
          <div className="px-6 py-7 text-center">
            <CheckCircle2 className="mx-auto size-14 text-emerald-500" />
            <p className="mx-auto mt-3 max-w-xs text-slate-600">{t(saved ? 'We have received your details. Our team will call you shortly.' : 'Please tap below to send your details to us on WhatsApp.')}</p>
            <a href={wa} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#22c55e] px-6 py-3 font-bold text-white"><MessageCircle className="size-5" />{t('Chat on WhatsApp')}</a>
            <button type="button" onClick={close} className="mt-3 block w-full text-sm font-semibold text-slate-500 underline">{t('Continue to website')}</button>
          </div>
        ) : (
          <form onSubmit={submit} noValidate className="space-y-3.5 px-6 py-6">
            <label className="relative block">
              <span className="sr-only">{t('Your name')}</span>
              <User className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-slate-400" />
              <input className={field} autoComplete="name" value={f.name} onChange={e => setF(p => ({ ...p, name: e.target.value }))} placeholder={t('Your name')} />
            </label>
            <label className="relative block">
              <span className="sr-only">{t('Mobile number')}</span>
              <Phone className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-slate-400" />
              <input className={field} type="tel" inputMode="numeric" maxLength={10} autoComplete="tel-national" value={f.phone} onChange={e => setF(p => ({ ...p, phone: e.target.value }))} placeholder={t('10-digit mobile number')} />
            </label>
            <label className="relative block">
              <span className="sr-only">{t('Your location')}</span>
              <MapPin className="pointer-events-none absolute top-1/2 left-3.5 size-5 -translate-y-1/2 text-slate-400" />
              <input className={field} list="lead-districts" value={f.location} onChange={e => setF(p => ({ ...p, location: e.target.value }))} placeholder={t('Your city / area, e.g. Lucknow')} />
              <datalist id="lead-districts">{UP_DISTRICTS.map(d => <option key={d} value={d} />)}</datalist>
            </label>
            {err && <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{err}</p>}
            <button type="submit" disabled={busy} className="w-full rounded-xl bg-saffron py-3.5 text-[16px] font-extrabold text-ink shadow-md transition hover:bg-saffron-2 disabled:opacity-60">
              {t(busy ? 'Sending…' : 'Login')}
            </button>
            <p className="text-center text-xs text-slate-500">{t('Free service. We never share your number.')}</p>
          </form>
        )}
      </div>
    </div>
  );
}
