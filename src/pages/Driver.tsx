import { useEffect, useState, type FormEvent } from 'react';
import type { User } from '@supabase/supabase-js';
import { BadgeCheck, Camera, FileText, IdCard, Lock, LogOut } from 'lucide-react';
import { db, DOC_BUCKET, type Driver } from '@/lib/supabase';
import { SITE, UP_DISTRICTS, VEHICLE_TYPES, waLink } from '@/lib/site';
import { isImage, isPdf, MAX_PDF, mb, prepareDoc, preparePhoto } from '@/lib/files';
import { useLang } from '@/lib/i18n';

const label = 'block text-[13px] font-semibold text-slate-700';
const field = 'mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-[16px] text-ink outline-none transition focus:border-ink-3 focus:bg-white focus:ring-4 focus:ring-orange-100';
const btn = 'rounded-xl bg-saffron px-6 py-3 font-extrabold text-ink shadow-sm transition hover:bg-saffron-2 disabled:opacity-60';
const ID_TYPES = ['Aadhaar card', 'PAN card', 'Voter ID', 'Passport'];
const LICENSE_TYPES = ['LMV (car)', 'LMV + transport / commercial', 'HMV (heavy vehicle)', 'Other'];
const AVAILABILITY = ['Full-time', 'Part-time', 'Full-time or part-time', 'Trips & occasions only'];

function Msg({ text, ok }: { text: string; ok?: boolean }) {
  if (!text) return null;
  return <p role="alert" className={`rounded-lg px-3 py-2 text-sm font-semibold ${ok ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{text}</p>;
}

/* ---------------- sign up / log in ---------------- */
// Drivers log in with mobile number + password. Behind the scenes the number
// becomes a login id like 9876543210@driver.vahansaarthi.in (no mail is sent).
const PHONE_DOMAIN = '@driver.vahansaarthi.in';
const loginId = (v: string) => v.includes('@') ? v.trim() : v.replace(/\D/g, '').slice(-10) + PHONE_DOMAIN;
const phoneFromUser = (u: User) => u.email?.endsWith(PHONE_DOMAIN) ? u.email.slice(0, -PHONE_DOMAIN.length) : '';
function Auth() {
  const { t } = useLang();
  const [mode, setMode] = useState<'up' | 'in'>('up');
  const [phone, setPhone] = useState(''), [pass, setPass] = useState('');
  const [msg, setMsg] = useState({ text: '', ok: false }), [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!db) return;
    const isOldEmail = mode === 'in' && phone.includes('@');
    if (!isOldEmail && !/^[6-9]\d{9}$/.test(phone.replace(/\D/g, '').slice(-10))) return setMsg({ text: t('Please enter a valid 10-digit mobile number.'), ok: false });
    if (pass.length < 6) return setMsg({ text: t('Password must be at least 6 characters.'), ok: false });
    setBusy(true); setMsg({ text: '', ok: false });
    const res = mode === 'up'
      ? await db.auth.signUp({ email: loginId(phone), password: pass })
      : await db.auth.signInWithPassword({ email: loginId(phone), password: pass });
    setBusy(false);
    if (res.error) {
      const m = res.error.message;
      return setMsg({ text: /registered/i.test(m) ? t('This mobile number is already registered. Please log in.') : /invalid login/i.test(m) ? t('Wrong mobile number or password.') : m, ok: false });
    }
    if (mode === 'up' && !res.data.session) { setMode('in'); setMsg({ text: t('Account created. Please confirm your email, then log in.'), ok: true }); }
  }
  return (
    <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-2 [&>*]:min-w-0">
      <div>
        <span className="text-sm font-bold text-saffron-2">{t("For drivers")}</span>
        <h1 className="mt-2 text-[clamp(30px,4vw,46px)] leading-tight font-extrabold tracking-tight text-ink">{t("Drive with VahanSaarthi")}</h1>
        <p className="mt-4 text-[17px] text-slate-600">{t("Register free, upload your documents, and get full-time, part-time and trip duties in your city once our team approves your profile.")}</p>
        <ul className="mt-6 space-y-3 text-[15.5px] text-slate-700">
          {['Free registration', 'Duties near you, across Uttar Pradesh', 'Full-time, part-time and occasion work', 'Support from our team on WhatsApp'].map(x => (
            <li key={x} className="flex gap-2.5"><BadgeCheck className="size-5 flex-none text-emerald-500" />{t(x)}</li>
          ))}
        </ul>
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 text-sm text-slate-600">
          <b className="text-ink">{t("Keep ready:")}</b> {t("your photo, ID proof (Aadhaar or PAN) and driving licence. Photos from your phone gallery are fine.")}
        </div>
      </div>
      <form onSubmit={submit} noValidate className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-ink/10 sm:p-8">
        <div className="grid grid-cols-2 rounded-xl bg-slate-100 p-1">
          {(['up', 'in'] as const).map(m => (
            <button key={m} type="button" onClick={() => { setMode(m); setMsg({ text: '', ok: false }); }}
              className={`rounded-lg py-2.5 text-[15px] font-bold ${mode === m ? 'bg-white text-ink shadow-sm' : 'text-slate-500'}`}>{t(m === 'up' ? 'Register' : 'Log in')}</button>
          ))}
        </div>
        <div className="mt-5 space-y-4">
          <label className={label}>{t("Mobile number")}<input className={field} type="tel" inputMode="tel" autoComplete="tel-national" value={phone} onChange={e => setPhone(e.target.value)} placeholder={t("e.g. 9876543210")} /></label>
          <label className={label}>{t("Password")}<input className={field} type="password" autoComplete={mode === 'up' ? 'new-password' : 'current-password'} value={pass} onChange={e => setPass(e.target.value)} placeholder={t("At least 6 characters")} /></label>
          <Msg {...msg} />
          <button type="submit" disabled={busy} className={`${btn} w-full`}>{t(busy ? 'Please wait…' : mode === 'up' ? 'Create driver account' : 'Log in')}</button>
        </div>
      </form>
    </div>
  );
}

/* ---------------- file picker with feedback ---------------- */
function FilePick({ label: l, icon: Icon, accept, file, onFile, have, onView, hint }: {
  label: string; icon: typeof Camera; accept: string; file: File | null; onFile: (f: File | null) => void;
  have?: string | null; onView?: () => void; hint?: string;
}) {
  const { t } = useLang();
  const bad = file && ((!isImage(file) && !isPdf(file)) || (isPdf(file) && file.size > MAX_PDF));
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-4">
      <div className="flex items-center gap-2 font-bold text-ink"><Icon className="size-5 text-ink-3" />{t(l)}</div>
      <input type="file" accept={accept} onChange={e => onFile(e.target.files?.[0] ?? null)}
        className="mt-3 block w-full text-[15px] file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-ink file:px-4 file:py-2 file:font-semibold file:text-white" />
      {file && <p className={`mt-2 text-sm font-semibold ${bad ? 'text-red-600' : 'text-ink-3'}`}>
        {bad ? `${file.name}: ${t(accept.includes('pdf') ? 'please choose a photo or a PDF under 10 MB.' : 'please choose a photo.')}` : `📎 ${file.name} (${mb(file.size)})${isImage(file) && file.size > 1.5e6 ? ', ' + t('will be resized automatically') : ''}`}
      </p>}
      {!file && have && <p className="mt-2 flex flex-wrap items-center gap-2 text-sm font-semibold text-emerald-700">✓ {t("Uploaded")} {onView && <button type="button" onClick={onView} className="underline">{t("View")}</button>}<span className="font-normal text-slate-500">· {t("choose a new file to replace")}</span></p>}
      {hint && <p className="mt-2 text-[13px] text-slate-500">{t(hint)}</p>}
    </div>
  );
}

/* ---------------- profile ---------------- */
function Profile({ user }: { user: User }) {
  const { t } = useLang();
  const [cur, setCur] = useState<Driver | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [f, setF] = useState({ full_name: '', phone: phoneFromUser(user), city: '', area: '', experience: '', license_type: LICENSE_TYPES[0], availability: AVAILABILITY[2], languages: '', about: '', id_type: '' });
  const [vehicles, setVehicles] = useState<string[]>([]);
  const [files, setFiles] = useState<{ photo: File | null; id: File | null; license: File | null }>({ photo: null, id: null, license: null });
  const [photoUrl, setPhotoUrl] = useState('');
  const [consent, setConsent] = useState(false);
  const [msg, setMsg] = useState({ text: '', ok: false });
  const [busy, setBusy] = useState('');
  const set = (k: keyof typeof f) => (v: string) => setF(p => ({ ...p, [k]: v }));

  async function load() {
    if (!db) return;
    const { data, error } = await db.from('drivers').select('*').eq('id', user.id).maybeSingle();
    if (error) { setMsg({ text: 'Could not load your profile: ' + error.message, ok: false }); return; }
    const d = data as Driver | null;
    setCur(d); setLoaded(true);
    if (!d) return;
    setF({ full_name: d.full_name ?? '', phone: d.phone ?? phoneFromUser(user), city: d.city ?? '', area: d.area ?? '', experience: d.experience?.toString() ?? '', license_type: d.license_type ?? LICENSE_TYPES[0], availability: d.availability ?? AVAILABILITY[2], languages: d.languages ?? '', about: d.about ?? '', id_type: d.id_type ?? '' });
    setVehicles(d.vehicles ?? []); setConsent(!!d.consent_at);
    if (d.photo_path) {
      const { data: s } = await db.storage.from(DOC_BUCKET).createSignedUrl(d.photo_path, 3600);
      if (s) setPhotoUrl(s.signedUrl);
    }
  }
  useEffect(() => { load(); }, [user.id]); // eslint-disable-line react-hooks/exhaustive-deps

  async function view(path?: string | null) {
    if (!db || !path) return;
    const w = window.open('', '_blank');
    const { data } = await db.storage.from(DOC_BUCKET).createSignedUrl(path, 600);
    if (data && w) w.location.href = data.signedUrl; else if (data) location.href = data.signedUrl; else w?.close();
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!db) return;
    const phone = f.phone.replace(/\D/g, '');
    const err = (x: string) => setMsg({ text: t(x), ok: false });
    if (f.full_name.trim().length < 2) return err('Please enter your full name.');
    if (!/^[6-9]\d{9}$/.test(phone)) return err('Please enter a valid 10-digit mobile number.');
    if (!f.city) return err('Please choose your city / district.');
    if (!vehicles.length) return err('Please choose the vehicles you can drive.');
    if (!files.photo && !cur?.photo_path) return err('Please upload your photo.');
    if (!f.id_type) return err('Please choose your ID proof type.');
    if (!files.id && !cur?.id_doc_path) return err('Please upload your ID proof.');
    if (!files.license && !cur?.license_doc_path) return err('Please upload your driving licence.');
    if (!consent) return err('Please tick the box to confirm your documents.');
    const uploaded: string[] = [], old: string[] = [];
    try {
      const ts = Date.now(), uid = user.id;
      let photo_path = cur?.photo_path ?? null, id_doc_path = cur?.id_doc_path ?? null, license_doc_path = cur?.license_doc_path ?? null;
      const put = async (path: string, blob: Blob, type: string) => {
        const { error } = await db!.storage.from(DOC_BUCKET).upload(path, blob, { contentType: type, upsert: false });
        if (error) throw new Error('Upload failed: ' + error.message);
        uploaded.push(path); return path;
      };
      if (files.photo) { setBusy(t('Uploading photo…')); const b = await preparePhoto(files.photo); if (photo_path) old.push(photo_path); photo_path = await put(`${uid}/photo-${ts}.jpg`, b, 'image/jpeg'); }
      if (files.id) { setBusy(t('Uploading ID proof…')); const d = await prepareDoc(files.id); if (id_doc_path) old.push(id_doc_path); id_doc_path = await put(`${uid}/id-${ts}.${d.ext}`, d.blob, d.type); }
      if (files.license) { setBusy(t('Uploading driving licence…')); const d = await prepareDoc(files.license); if (license_doc_path) old.push(license_doc_path); license_doc_path = await put(`${uid}/licence-${ts}.${d.ext}`, d.blob, d.type); }
      setBusy(t('Saving…'));
      const exp = f.experience === '' ? null : Math.max(0, Math.min(60, parseInt(f.experience, 10) || 0));
      const { error } = await db.from('drivers').upsert({
        id: uid, full_name: f.full_name.trim(), phone, email: phoneFromUser(user) ? null : user.email, city: f.city, area: f.area.trim() || null,
        experience: exp, vehicles, license_type: f.license_type, availability: f.availability, languages: f.languages.trim() || null,
        about: f.about.trim() || null, photo_path, id_type: f.id_type, id_doc_path, license_doc_path,
        consent_at: cur?.consent_at ?? new Date().toISOString(),
      }, { onConflict: 'id' });
      if (error) throw new Error('Could not save: ' + error.message);
      if (old.length) await db.storage.from(DOC_BUCKET).remove(old);
      setFiles({ photo: null, id: null, license: null });
      setMsg({ text: t('Saved! Your profile has been sent to the VahanSaarthi team for review.'), ok: true });
      await load();
    } catch (ex) {
      if (uploaded.length) await db.storage.from(DOC_BUCKET).remove(uploaded);
      setMsg({ text: (ex as Error).message, ok: false });
    } finally { setBusy(''); }
  }

  const status = cur?.status;
  const banner = !cur
    ? ['bg-sky-soft border-blue-200', '📝', t('Complete your profile'), t('Fill in your details and upload your documents to apply.')]
    : status === 'approved'
      ? ['bg-emerald-50 border-emerald-200', '✅', t('Profile approved'), t('You are a verified VahanSaarthi driver. Our team will contact you for duties.')]
      : status === 'rejected'
        ? ['bg-red-50 border-red-200', '⚠️', t('Profile not approved'), cur.reject_reason ? `${t('Reason:')} ${cur.reject_reason} ${t('Please fix this and save again.')}` : t('Please update your details or contact us on WhatsApp.')]
        : ['bg-amber-50 border-amber-200', '⏳', t('Profile under review'), t('Our team is checking your documents. Any change sends the profile back for review.')];

  if (!loaded && !msg.text) return <p className="py-20 text-center text-slate-500">{t("Loading your profile…")}</p>;

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div><h1 className="text-[clamp(26px,3.4vw,38px)] font-extrabold tracking-tight text-ink">{t("Your driver profile")}</h1><p className="text-slate-500">{t("Signed in as")} {phoneFromUser(user) ? '+91 ' + phoneFromUser(user) : user.email}</p></div>
        <button type="button" onClick={() => db?.auth.signOut()} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-semibold text-slate-700"><LogOut className="size-4" />{t("Log out")}</button>
      </div>
      <div className={`mt-6 flex gap-3 rounded-2xl border p-4 ${banner[0]}`}><span className="text-2xl">{banner[1]}</span><div><b className="text-ink">{banner[2]}</b><p className="text-[15px] text-slate-700">{banner[3]}</p></div></div>

      <form onSubmit={save} noValidate className="mt-6 space-y-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
        <div className="flex items-center gap-4">
          <span className="grid size-20 flex-none place-items-center overflow-hidden rounded-full bg-sky-soft ring-4 ring-white shadow">
            {files.photo && isImage(files.photo) ? <img src={URL.createObjectURL(files.photo)} alt="" className="size-full object-cover" /> : photoUrl ? <img src={photoUrl} alt="" className="size-full object-cover" /> : <Camera className="size-7 text-slate-400" />}
          </span>
          <div><b className="text-ink">{f.full_name || t('Your name')}</b><p className="text-sm text-slate-500">{t("Your photo is only seen by the VahanSaarthi team and customers you are booked with.")}</p></div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className={label}>{t("Full name")}<input className={field} value={f.full_name} onChange={e => set('full_name')(e.target.value)} autoComplete="name" /></label>
          <label className={label}>{t("Mobile number")}<input className={field} type="tel" inputMode="numeric" maxLength={10} value={f.phone} onChange={e => set('phone')(e.target.value)} placeholder={t("10-digit mobile")} /></label>
          <label className={label}>{t("City / district")}<input className={field} list="drv-districts" value={f.city} onChange={e => set('city')(e.target.value)} placeholder={t("e.g. Lucknow")} /><datalist id="drv-districts">{UP_DISTRICTS.map(d => <option key={d} value={d} />)}</datalist></label>
          <label className={label}>{t("Area / locality")}<input className={field} value={f.area} onChange={e => set('area')(e.target.value)} placeholder={t("e.g. Gomti Nagar")} /></label>
          <label className={label}>{t("Driving experience (years)")}<input className={field} type="number" min={0} max={60} inputMode="numeric" value={f.experience} onChange={e => set('experience')(e.target.value)} /></label>
          <label className={label}>{t("Licence type")}<select className={field} value={f.license_type} onChange={e => set('license_type')(e.target.value)}>{LICENSE_TYPES.map(o => <option key={o} value={o}>{t(o)}</option>)}</select></label>
          <label className={label}>{t("Availability")}<select className={field} value={f.availability} onChange={e => set('availability')(e.target.value)}>{AVAILABILITY.map(o => <option key={o} value={o}>{t(o)}</option>)}</select></label>
          <label className={label}>{t("Languages")}<input className={field} value={f.languages} onChange={e => set('languages')(e.target.value)} placeholder="Hindi, English" /></label>
        </div>

        <fieldset>
          <legend className={label}>{t("Vehicles you can drive")}</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {VEHICLE_TYPES.map(v => {
              const on = vehicles.includes(v);
              return <button key={v} type="button" aria-pressed={on} onClick={() => setVehicles(p => on ? p.filter(x => x !== v) : [...p, v])}
                className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${on ? 'border-ink-3 bg-ink text-white' : 'border-slate-200 bg-slate-50 text-slate-700'}`}>{on ? '✓ ' : ''}{t(v)}</button>;
            })}
          </div>
        </fieldset>

        <label className={label}>{t("About you")} <span className="font-normal text-slate-400">{t("(optional)")}</span><textarea className={`${field} min-h-24`} maxLength={600} value={f.about} onChange={e => set('about')(e.target.value)} placeholder={t("Experience, routes you know well, cars you have driven…")} /></label>

        <div>
          <div className="flex flex-wrap items-center gap-2"><h2 className="text-lg font-bold text-ink">{t("Documents")}</h2><span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700"><Lock className="size-3.5" />{t("Private: only you and our team can see these")}</span></div>
          <div className="mt-3 grid gap-4 md:grid-cols-3">
            <FilePick label="Your photo" icon={Camera} accept="image/*" file={files.photo} onFile={p => setFiles(s => ({ ...s, photo: p }))} have={cur?.photo_path} onView={() => view(cur?.photo_path)} hint="A clear photo of your face. Any size, we resize it." />
            <div className="space-y-3">
              <label className={label}>{t("ID proof type")}<select className={field} value={f.id_type} onChange={e => set('id_type')(e.target.value)}><option value="">{t("Choose")}</option>{ID_TYPES.map(o => <option key={o} value={o}>{t(o)}</option>)}</select></label>
              <FilePick label="ID proof" icon={IdCard} accept="image/*,application/pdf,.pdf" file={files.id} onFile={p => setFiles(s => ({ ...s, id: p }))} have={cur?.id_doc_path} onView={() => view(cur?.id_doc_path)} hint="For Aadhaar, a masked Aadhaar is recommended." />
            </div>
            <FilePick label="Driving licence" icon={FileText} accept="image/*,application/pdf,.pdf" file={files.license} onFile={p => setFiles(s => ({ ...s, license: p }))} have={cur?.license_doc_path} onView={() => view(cur?.license_doc_path)} hint="Photo of the front (and back if needed), or a PDF up to 10 MB." />
          </div>
        </div>

        <label className="flex gap-3 text-[14.5px] font-semibold text-slate-700">
          <input type="checkbox" checked={consent} onChange={e => setConsent(e.target.checked)} className="mt-0.5 size-5 flex-none accent-ink" />
          {t('I confirm these documents are mine and genuine, and I allow VahanSaarthi to use them only to verify my driver profile.')}
        </label>
        <Msg {...msg} />
        <div className="flex flex-wrap gap-3">
          <button type="submit" disabled={!!busy} className={btn}>{busy || t(cur ? 'Save changes' : 'Submit for review')}</button>
          <a href={waLink(`Hello ${SITE.name}, I have a question about my driver registration.`)} target="_blank" rel="noopener" className="rounded-xl border border-slate-200 px-5 py-3 font-semibold text-slate-700">{t("Questions? WhatsApp us")}</a>
        </div>
      </form>
    </div>
  );
}

export default function DriverPortal() {
  const { t } = useLang();
  const [user, setUser] = useState<User | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!db) { setReady(true); return; }
    const { data } = db.auth.onAuthStateChange((_e, s) => { setUser(s?.user ?? null); setReady(true); });
    return () => data.subscription.unsubscribe();
  }, []);
  return (
    <section className="bg-sky-soft py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {!db ? (
          <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 text-center">
            <h1 className="text-2xl font-extrabold text-ink">{t("Driver registration opens soon")}</h1>
            <p className="mt-2 text-slate-600">{t("Please WhatsApp us your name, city and experience, and we will register you.")}</p>
            <a href={waLink(`Hello ${SITE.name}, I want to register as a driver.`)} target="_blank" rel="noopener" className={`${btn} mt-5 inline-block`}>{t("WhatsApp us")}</a>
          </div>
        ) : !ready ? <p className="py-20 text-center text-slate-500">{t("Loading…")}</p> : user ? <Profile user={user} /> : <Auth />}
      </div>
    </section>
  );
}
