import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import type { User } from '@supabase/supabase-js';
import { CalendarCheck, Car, FileText, IdCard, LogOut, MessageCircle, Phone, RefreshCw, Search, UserRound, X } from 'lucide-react';
import { db, DOC_BUCKET, type Booking, type Driver } from '@/lib/supabase';
import { SERVICES, SITE } from '@/lib/site';

const field = 'block w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none focus:border-ink-3 focus:ring-4 focus:ring-orange-100';
const B_STATUS = { new: 'New', contacted: 'Contacted', confirmed: 'Confirmed', completed: 'Completed', cancelled: 'Cancelled' } as const;
const B_COLOR: Record<string, string> = { new: 'bg-blue-50 text-blue-700', contacted: 'bg-amber-50 text-amber-700', confirmed: 'bg-violet-50 text-violet-700', completed: 'bg-emerald-50 text-emerald-700', cancelled: 'bg-slate-100 text-slate-600' };
const D_STATUS = { pending: 'Pending review', approved: 'Approved', rejected: 'Rejected' } as const;
const D_COLOR: Record<string, string> = { pending: 'bg-amber-50 text-amber-700', approved: 'bg-emerald-50 text-emerald-700', rejected: 'bg-red-50 text-red-700' };
const svcName = (id: string) => id === 'enquiry' ? 'Website enquiry (call back)' : SERVICES.find(s => s.id === id)?.title ?? id;
const fmt = (d: string) => new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
const wa = (phone: string, text: string) => `https://wa.me/91${phone}?text=${encodeURIComponent(text)}`;

function Login() {
  const [email, setEmail] = useState(''), [pass, setPass] = useState(''), [err, setErr] = useState(''), [busy, setBusy] = useState(false);
  async function submit(e: FormEvent) {
    e.preventDefault(); if (!db) return;
    setBusy(true); setErr('');
    const { error } = await db.auth.signInWithPassword({ email: email.trim(), password: pass });
    setBusy(false); if (error) setErr(/invalid/i.test(error.message) ? 'Wrong email or password.' : error.message);
  }
  return (
    <form onSubmit={submit} className="mx-auto mt-16 max-w-sm space-y-4 rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
      <h1 className="text-center text-2xl font-extrabold text-ink">{SITE.name} Admin</h1>
      <input className={field} type="email" autoComplete="username" placeholder="Admin email" value={email} onChange={e => setEmail(e.target.value)} />
      <input className={field} type="password" autoComplete="current-password" placeholder="Password" value={pass} onChange={e => setPass(e.target.value)} />
      {err && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{err}</p>}
      <button disabled={busy} className="w-full rounded-xl bg-ink py-3 font-bold text-white">{busy ? 'Signing in…' : 'Sign in'}</button>
    </form>
  );
}

function Pill({ cls, children }: { cls: string; children: React.ReactNode }) {
  return <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap ${cls}`}>{children}</span>;
}

function Panel({ user }: { user: User }) {
  const [tab, setTab] = useState<'bookings' | 'drivers'>('bookings');
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [msg, setMsg] = useState('');
  const [q, setQ] = useState(''), [bs, setBs] = useState(''), [ds, setDs] = useState('pending');
  const [open, setOpen] = useState<Driver | null>(null);
  const [photos, setPhotos] = useState<Record<string, string>>({});

  const load = useCallback(async () => {
    if (!db) return;
    const [b, d] = await Promise.all([
      db.from('bookings').select('*').order('created_at', { ascending: false }).limit(2000),
      db.from('drivers').select('*').order('created_at', { ascending: false }).limit(2000),
    ]);
    if (b.error || d.error) setMsg('Could not load data: ' + (b.error ?? d.error)?.message);
    setBookings((b.data ?? []) as Booking[]); setDrivers((d.data ?? []) as Driver[]);
    const paths = ((d.data ?? []) as Driver[]).map(x => x.photo_path).filter(Boolean) as string[];
    if (paths.length) {
      const { data } = await db.storage.from(DOC_BUCKET).createSignedUrls(paths, 3600);
      const m: Record<string, string> = {}; (data ?? []).forEach(x => { if (x.path && x.signedUrl) m[x.path] = x.signedUrl; }); setPhotos(m);
    }
  }, []);
  useEffect(() => { load(); }, [load]);

  const B = useMemo(() => bookings.filter(b => (!bs || b.status === bs) && (!q || [b.name, b.phone, b.city, b.pickup, b.drop_location, svcName(b.service)].join(' ').toLowerCase().includes(q.toLowerCase()))), [bookings, bs, q]);
  const D = useMemo(() => drivers.filter(d => (!ds || d.status === ds) && (!q || [d.full_name, d.phone, d.city, d.area].join(' ').toLowerCase().includes(q.toLowerCase()))), [drivers, ds, q]);

  async function setBooking(id: number, patch: Partial<Booking>) {
    const { error } = await db!.from('bookings').update(patch).eq('id', id);
    if (error) return setMsg('Could not update: ' + error.message);
    setBookings(p => p.map(b => b.id === id ? { ...b, ...patch } : b));
  }
  async function delBooking(id: number) {
    if (!window.confirm('Delete this booking?')) return;
    const { error } = await db!.from('bookings').delete().eq('id', id);
    if (error) return setMsg('Could not delete: ' + error.message);
    setBookings(p => p.filter(b => b.id !== id));
  }
  async function setDriver(id: string, patch: Partial<Driver>) {
    const { error } = await db!.from('drivers').update(patch).eq('id', id);
    if (error) return setMsg('Could not update driver: ' + error.message);
    setDrivers(p => p.map(d => d.id === id ? { ...d, ...patch } : d));
    setOpen(o => o && o.id === id ? { ...o, ...patch } : o);
  }
  async function delDriver(d: Driver) {
    if (!window.confirm(`Delete ${d.full_name} and all documents permanently?`)) return;
    const { error } = await db!.from('drivers').delete().eq('id', d.id);
    if (error) return setMsg('Could not delete: ' + error.message);
    const files = [d.photo_path, d.id_doc_path, d.license_doc_path].filter(Boolean) as string[];
    if (files.length) await db!.storage.from(DOC_BUCKET).remove(files);
    setDrivers(p => p.filter(x => x.id !== d.id)); setOpen(null);
  }
  async function view(path: string | null) {
    if (!path) return;
    const w = window.open('', '_blank');
    const { data } = await db!.storage.from(DOC_BUCKET).createSignedUrl(path, 600);
    if (data && w) w.location.href = data.signedUrl; else if (data) location.href = data.signedUrl; else w?.close();
  }

  const nNew = bookings.filter(b => b.status === 'new').length, nPend = drivers.filter(d => d.status === 'pending').length;
  const kpis = [
    ['New bookings', nNew, CalendarCheck], ['Total bookings', bookings.length, Car],
    ['Drivers to review', nPend, UserRound], ['Approved drivers', drivers.filter(d => d.status === 'approved').length, UserRound],
  ] as const;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><h1 className="text-2xl font-extrabold text-ink">{SITE.name} CRM</h1><p className="text-sm text-slate-500">{user.email}</p></div>
        <div className="flex gap-2">
          <button onClick={load} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-semibold"><RefreshCw className="size-4" />Refresh</button>
          <button onClick={() => db?.auth.signOut()} className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 font-semibold"><LogOut className="size-4" />Sign out</button>
        </div>
      </div>
      {msg && <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700">{msg}</p>}

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {kpis.map(([l, n, Icon], i) => (
          <div key={l} className={`flex items-center gap-3 rounded-2xl border p-4 ${i === 0 || (i === 2 && n > 0) ? 'border-transparent bg-ink text-white' : 'border-slate-200 bg-white'}`}>
            <span className={`grid size-11 place-items-center rounded-xl ${i === 0 || (i === 2 && n > 0) ? 'bg-white/10 text-saffron' : 'bg-sky-soft text-ink-3'}`}><Icon className="size-5" /></span>
            <div><span className={`block text-xs font-semibold ${i === 0 || (i === 2 && n > 0) ? 'text-slate-300' : 'text-slate-500'}`}>{l}</span><b className="text-2xl">{n}</b></div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <div className="flex rounded-xl bg-slate-100 p-1">
          {(['bookings', 'drivers'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} className={`rounded-lg px-4 py-2 font-bold capitalize ${tab === t ? 'bg-white text-ink shadow-sm' : 'text-slate-500'}`}>
              {t}{t === 'bookings' && nNew ? ` (${nNew} new)` : ''}{t === 'drivers' && nPend ? ` (${nPend} pending)` : ''}
            </button>
          ))}
        </div>
        <div className="relative min-w-60 flex-1"><Search className="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-slate-400" /><input className={`${field} pl-9`} placeholder="Search name, phone, city…" value={q} onChange={e => setQ(e.target.value)} /></div>
        {tab === 'bookings'
          ? <select className={`${field} w-auto`} value={bs} onChange={e => setBs(e.target.value)}><option value="">All statuses</option>{Object.entries(B_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>
          : <select className={`${field} w-auto`} value={ds} onChange={e => setDs(e.target.value)}><option value="">All drivers</option>{Object.entries(D_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select>}
      </div>

      {tab === 'bookings' ? (
        <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full text-sm">
            <thead className="bg-sky-soft text-left text-xs font-bold tracking-wide text-slate-500 uppercase">
              <tr><th className="px-4 py-3">Received</th><th className="px-4 py-3">Customer</th><th className="px-4 py-3">Service</th><th className="px-4 py-3">Trip</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Notes</th><th className="px-4 py-3">Actions</th></tr>
            </thead>
            <tbody>
              {B.map(b => (
                <tr key={b.id} className="border-t border-slate-100 align-top">
                  <td className="px-4 py-3 whitespace-nowrap">{fmt(b.created_at)}</td>
                  <td className="px-4 py-3"><b>{b.name || '—'}</b><div className="text-slate-500">{b.phone}</div></td>
                  <td className="px-4 py-3"><b>{svcName(b.service)}</b><div className="text-slate-500">{b.car}</div>{b.duration && <div className="text-slate-500">{b.duration}</div>}</td>
                  <td className="px-4 py-3 min-w-56"><div><b>{b.city}</b></div><div className="text-slate-600">From: {b.pickup || '—'}</div>{b.drop_location && <div className="text-slate-600">To: {b.drop_location}</div>}<div className="text-slate-500">{b.travel_date} {b.travel_time ?? ''}</div>{b.notes && <div className="mt-1 text-slate-500 italic">“{b.notes}”</div>}</td>
                  <td className="px-4 py-3"><select value={b.status} onChange={e => setBooking(b.id, { status: e.target.value as Booking['status'] })} className={`rounded-lg border-0 px-2 py-1.5 text-xs font-bold ${B_COLOR[b.status]}`}>{Object.entries(B_STATUS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}</select></td>
                  <td className="px-4 py-3 min-w-44"><textarea defaultValue={b.admin_notes ?? ''} onBlur={e => e.target.value !== (b.admin_notes ?? '') && setBooking(b.id, { admin_notes: e.target.value || null })} placeholder="Add a note…" className="w-full rounded-lg border border-slate-200 p-2 text-sm" rows={2} /></td>
                  <td className="px-4 py-3"><div className="flex flex-wrap gap-1.5">
                    <a href={`tel:+91${b.phone}`} className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 font-semibold"><Phone className="size-3.5" />Call</a>
                    <a href={wa(b.phone, `Hello${b.name ? ' ' + b.name : ''}, this is ${SITE.name} about your driver booking (${svcName(b.service)}, ${b.travel_date ?? ''}).`)} target="_blank" rel="noopener" className="inline-flex items-center gap-1 rounded-lg bg-[#22c55e] px-2.5 py-1.5 font-semibold text-white"><MessageCircle className="size-3.5" />WhatsApp</a>
                    <button onClick={() => delBooking(b.id)} className="rounded-lg border border-red-200 px-2.5 py-1.5 font-semibold text-red-600">Delete</button>
                  </div></td>
                </tr>
              ))}
              {!B.length && <tr><td colSpan={7} className="px-4 py-12 text-center text-slate-500">{bookings.length ? 'No bookings match these filters.' : 'No bookings yet. They appear here when customers fill the booking form.'}</td></tr>}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {D.map(d => (
            <button key={d.id} onClick={() => setOpen(d)} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left transition hover:border-ink-3">
              {d.photo_path && photos[d.photo_path] ? <img src={photos[d.photo_path]} alt="" className="size-14 flex-none rounded-full object-cover" /> : <span className="grid size-14 flex-none place-items-center rounded-full bg-ink font-bold text-white">{d.full_name[0]?.toUpperCase()}</span>}
              <span className="min-w-0 flex-1"><b className="block truncate text-ink">{d.full_name}</b><span className="block truncate text-sm text-slate-500">{[d.city, d.experience != null ? `${d.experience} yrs` : null, d.availability].filter(Boolean).join(' · ')}</span>
                <span className="mt-1 flex flex-wrap gap-1.5"><Pill cls={D_COLOR[d.status]}>{D_STATUS[d.status]}</Pill><Pill cls={[d.photo_path, d.id_doc_path, d.license_doc_path].every(Boolean) ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}>Docs {[d.photo_path, d.id_doc_path, d.license_doc_path].filter(Boolean).length}/3</Pill></span></span>
            </button>
          ))}
          {!D.length && <p className="col-span-full rounded-2xl border border-slate-200 bg-white px-4 py-12 text-center text-slate-500">{drivers.length ? 'No drivers in this list.' : 'No drivers have registered yet.'}</p>}
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-50 flex justify-end bg-ink/50" onClick={() => setOpen(null)}>
          <aside className="h-full w-full max-w-lg overflow-y-auto bg-white p-6" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-3">
              {open.photo_path && photos[open.photo_path] ? <img src={photos[open.photo_path]} alt="" className="size-16 rounded-full object-cover" /> : <span className="grid size-16 place-items-center rounded-full bg-ink text-xl font-bold text-white">{open.full_name[0]}</span>}
              <div className="flex-1"><h2 className="text-xl font-extrabold text-ink">{open.full_name}</h2><Pill cls={D_COLOR[open.status]}>{D_STATUS[open.status]}</Pill></div>
              <button onClick={() => setOpen(null)} aria-label="Close" className="grid size-10 place-items-center rounded-xl border border-slate-200"><X className="size-5" /></button>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
              {open.status !== 'approved' && <button onClick={() => setDriver(open.id, { status: 'approved', reject_reason: null })} className="rounded-xl bg-emerald-600 px-4 py-2.5 font-bold text-white">✓ Approve</button>}
              {open.status === 'approved' && <button onClick={() => setDriver(open.id, { status: 'pending' })} className="rounded-xl border border-amber-300 px-4 py-2.5 font-bold text-amber-700">Move to pending</button>}
              {open.status !== 'rejected' && <button onClick={() => { const r = window.prompt('Reason for rejection (the driver will see this):', 'Please upload a clear driving licence.'); if (r !== null) setDriver(open.id, { status: 'rejected', reject_reason: r || null }); }} className="rounded-xl border border-red-300 px-4 py-2.5 font-bold text-red-600">✕ Reject</button>}
              <a href={`tel:+91${open.phone}`} className="rounded-xl border border-slate-200 px-4 py-2.5 font-bold">Call</a>
              <a href={wa(open.phone, `Hello ${open.full_name}, this is ${SITE.name} about your driver registration.`)} target="_blank" rel="noopener" className="rounded-xl bg-[#22c55e] px-4 py-2.5 font-bold text-white">WhatsApp</a>
            </div>
            {open.status === 'rejected' && open.reject_reason && <p className="mt-4 rounded-xl bg-red-50 p-3 text-sm"><b>Rejection reason:</b> {open.reject_reason}</p>}
            <h3 className="mt-6 text-xs font-bold tracking-wide text-slate-500 uppercase">Documents</h3>
            <div className="mt-2 space-y-2">
              {([['Photo', open.photo_path, UserRound], [open.id_type || 'ID proof', open.id_doc_path, IdCard], ['Driving licence', open.license_doc_path, FileText]] as const).map(([l, p, Icon]) => (
                <div key={l} className={`flex items-center gap-3 rounded-xl border p-3 ${p ? 'border-slate-200' : 'border-dashed border-amber-300 bg-amber-50'}`}>
                  <Icon className="size-5 text-ink-3" /><span className="flex-1 font-semibold">{l}</span>
                  {p ? <button onClick={() => view(p)} className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-semibold">View</button> : <span className="text-sm font-semibold text-amber-700">Missing</span>}
                </div>
              ))}
            </div>
            <h3 className="mt-6 text-xs font-bold tracking-wide text-slate-500 uppercase">Profile</h3>
            <dl className="mt-2 grid grid-cols-[120px_1fr] gap-x-3 gap-y-2 text-sm">
              {([['Phone', open.phone], ['Email', open.email], ['City', [open.area, open.city].filter(Boolean).join(', ')], ['Experience', open.experience != null ? `${open.experience} years` : null], ['Licence', open.license_type], ['Availability', open.availability], ['Vehicles', open.vehicles?.join(', ')], ['Languages', open.languages], ['Joined', fmt(open.created_at)]] as const).map(([k, v]) => (
                <div key={k} className="contents"><dt className="font-semibold text-slate-500">{k}</dt><dd>{v || '—'}</dd></div>
              ))}
            </dl>
            {open.about && <p className="mt-4 rounded-xl bg-sky-soft p-3 text-sm whitespace-pre-wrap">{open.about}</p>}
            <h3 className="mt-6 text-xs font-bold tracking-wide text-slate-500 uppercase">Private note</h3>
            <textarea key={open.id} defaultValue={open.admin_notes ?? ''} onBlur={e => e.target.value !== (open.admin_notes ?? '') && setDriver(open.id, { admin_notes: e.target.value || null })} rows={3} className="mt-2 w-full rounded-xl border border-slate-200 p-3 text-sm" placeholder="Only you can see this note" />
            <button onClick={() => delDriver(open)} className="mt-6 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-bold text-red-600">Delete driver and documents</button>
          </aside>
        </div>
      )}
    </div>
  );
}

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [admin, setAdmin] = useState<boolean | null>(null);
  useEffect(() => {
    if (!db) return;
    const { data } = db.auth.onAuthStateChange((_e, s) => {
      const u = s?.user ?? null; setUser(u);
      if (!u) { setAdmin(null); return; }
      setTimeout(async () => { const { data: ok } = await db!.rpc('is_admin'); setAdmin(!!ok); }, 0);
    });
    return () => data.subscription.unsubscribe();
  }, []);
  if (!db) return <p className="py-24 text-center text-slate-500">The CRM will work after the database is connected.</p>;
  if (!user) return <Login />;
  if (admin === null) return <p className="py-24 text-center text-slate-500">Checking access…</p>;
  if (!admin) return (
    <div className="mx-auto mt-16 max-w-sm rounded-3xl border border-slate-200 bg-white p-8 text-center">
      <h1 className="text-xl font-extrabold text-ink">Access denied</h1><p className="mt-2 text-slate-600">This account is not a {SITE.name} admin.</p>
      <button onClick={() => db?.auth.signOut()} className="mt-4 rounded-xl border border-slate-200 px-4 py-2.5 font-semibold">Sign out</button>
    </div>
  );
  return <Panel user={user} />;
}
