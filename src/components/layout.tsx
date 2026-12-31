import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { SITE, telLink, waLink } from '@/lib/site';
import { LangToggle, useLang } from '@/lib/i18n';

const LOGO_MARK = `${import.meta.env.BASE_URL}logo-mark.png`;

/** Logo: the car-with-glasses mark + wordmark. */
export function Logo({ light = false }: { light?: boolean }) {
  const { t } = useLang();
  return (
    <span className="flex items-center gap-2.5">
      <span className={`grid h-12 w-[68px] place-items-center overflow-hidden rounded-xl ${light ? 'bg-white px-1' : ''}`}>
        <img src={LOGO_MARK} alt="" width={256} height={256} className="h-full w-full scale-[1.35] object-contain" />
      </span>
      <span className="leading-tight">
        <b className={`block text-[20px] font-extrabold tracking-tight ${light ? 'text-white' : 'text-black'}`}>
          Vahan<span className="text-saffron">Saarthi</span>
        </b>
        <small className={`block text-[12px] font-semibold ${light ? 'text-slate-300' : 'text-slate-500'}`}>{t(SITE.tagline)}</small>
      </span>
    </span>
  );
}

const LINKS = [
  { to: '/', label: 'Home' },
  { to: '/#services', label: 'Services' },
  { to: '/car-cleaning', label: 'Car cleaning' },
  { to: '/learn-driving', label: 'Learn driving' },
  { to: '/#how', label: 'How it works' },
  { to: '/#faq', label: 'FAQ' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { t } = useLang();
  const linkCls = 'rounded-lg px-3 py-2 text-[15px] font-medium text-slate-700 hover:bg-sky-soft hover:text-ink';
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="hidden bg-ink text-[13px] text-slate-300 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 md:px-6">
          <span>{t("Driver booking in all 75 districts of Uttar Pradesh")}</span>
          <span className="flex items-center gap-5">
            <a href={telLink} className="flex items-center gap-1.5 hover:text-white"><Phone className="size-3.5" />{SITE.phoneDisplay}</a>
            <a href={waLink('Hello VahanSaarthi, I want to book a driver.')} target="_blank" rel="noopener" className="flex items-center gap-1.5 hover:text-white"><MessageCircle className="size-3.5" />{t("WhatsApp")}</a>
            <SocialLinks size="sm" />
          </span>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:px-6">
        <Link to="/" className="mr-auto" aria-label={`${SITE.name} home`} onClick={() => setOpen(false)}><Logo /></Link>
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {LINKS.map(l => <Link key={l.to} to={l.to} onClick={() => { if (l.to === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }} className={linkCls}>{t(l.label)}</Link>)}
          <NavLink to="/driver" className={({ isActive }) => `${linkCls} ${isActive ? 'bg-sky-soft text-ink' : ''}`}>{t("Driver login")}</NavLink>
        </nav>
        <LangToggle />
        <Link to="/book" className="hidden rounded-xl bg-saffron px-5 py-2.5 text-[15px] font-bold text-ink shadow-sm transition hover:bg-saffron-2 sm:inline-flex">{t("Book a driver")}</Link>
        <button type="button" className="grid size-11 place-items-center rounded-xl border border-slate-200 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(o => !o)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>
      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 pb-4 lg:hidden" aria-label="Mobile">
          {LINKS.map(l => <Link key={l.to} to={l.to} onClick={() => { setOpen(false); if (l.to === '/') window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="block border-b border-slate-100 py-3 font-medium text-slate-700">{t(l.label)}</Link>)}
          <Link to="/driver" onClick={() => setOpen(false)} className="block border-b border-slate-100 py-3 font-medium text-slate-700">{t("Driver login / register")}</Link>
          <Link to="/book" onClick={() => setOpen(false)} className="mt-3 block rounded-xl bg-saffron py-3 text-center font-bold text-ink">{t("Book a driver")}</Link>
        </nav>
      )}
    </header>
  );
}

function InstagramIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" /><circle cx="12" cy="12" r="4.2" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function FacebookIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 21.9v-7.4h2.5l.4-2.9h-2.9V9.8c0-.8.2-1.4 1.4-1.4h1.6V5.8c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.1H7.8v2.9h2.6v7.4A10 10 0 1 1 13.5 21.9z" />
    </svg>
  );
}

const SOCIALS = [
  { href: SITE.instagram, label: 'Instagram', Icon: InstagramIcon, bg: 'hover:bg-[linear-gradient(45deg,#f9a825,#e1306c,#833ab4)]' },
  { href: SITE.facebook, label: 'Facebook', Icon: FacebookIcon, bg: 'hover:bg-[#1877f2]' },
];

export function SocialLinks({ size = 'md' }: { size?: 'sm' | 'md' }) {
  const box = size === 'sm' ? 'size-7' : 'size-10';
  const icon = size === 'sm' ? 'size-3.5' : 'size-[18px]';
  return (
    <div className="flex items-center gap-2">
      {SOCIALS.map(({ href, label, Icon, bg }) => (
        <a key={label} href={href} target="_blank" rel="noopener" aria-label={`VahanSaarthi on ${label}`} title={label}
          className={`grid ${box} place-items-center rounded-full bg-white/10 text-white transition hover:-translate-y-0.5 ${bg}`}>
          <Icon className={icon} />
        </a>
      ))}
    </div>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-ink text-slate-400">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 md:px-6 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-1">
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed">{t("Verified, experienced drivers for your car, for a few hours, a full day or every day, anywhere in Uttar Pradesh.")}</p>
          <p className="mb-3 mt-6 text-sm font-semibold text-white">{t("Follow us")}</p>
          <SocialLinks />
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">{t("Services")}</h4>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/book?service=full-time">{t("Full-time driver")}</Link></li>
            <li><Link className="hover:text-white" to="/book?service=part-time">{t("Part-time driver")}</Link></li>
            <li><Link className="hover:text-white" to="/book?service=occasion">{t("Occasions & events")}</Link></li>
            <li><Link className="hover:text-white" to="/book?service=airport">{t("Airport pickup & drop")}</Link></li>
            <li><Link className="hover:text-white" to="/book?service=station">{t("Railway station / bus stand")}</Link></li>
            <li><Link className="hover:text-white" to="/car-cleaning">{t("Car cleaning plans")}</Link></li>
            <li><Link className="hover:text-white" to="/learn-driving">{t("Learn driving in your car")}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">{t("Company")}</h4>
          <ul className="space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/#how">{t("How it works")}</Link></li>
            <li><Link className="hover:text-white" to="/#faq">{t("FAQ")}</Link></li>
            <li><Link className="hover:text-white" to="/driver">{t("Join as a driver")}</Link></li>
            <li><Link className="hover:text-white" to="/book">{t("Book a driver")}</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 font-semibold text-white">{t("Contact")}</h4>
          <ul className="space-y-2 text-sm">
            <li><a className="hover:text-white" href={telLink}>📞 {SITE.phoneDisplay}</a></li>
            <li><a className="hover:text-white" href={waLink('Hello VahanSaarthi, I want to book a driver.')} target="_blank" rel="noopener">💬 {t("WhatsApp")}: {SITE.phoneDisplay}</a></li>
            <li><a className="hover:text-white" href={SITE.instagram} target="_blank" rel="noopener">📸 {t("Instagram")}</a></li>
            <li><a className="hover:text-white" href={SITE.facebook} target="_blank" rel="noopener">👍 {t("Facebook")}</a></li>
            <li>📍 {t("Serving all of Uttar Pradesh")}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-4 py-5 text-[13px] md:px-6">
          <span>© {new Date().getFullYear()} {SITE.name}. {t("All rights reserved.")}</span>
          <span>{t("Privacy · Terms")}</span>
        </div>
      </div>
    </footer>
  );
}

export function FloatingButtons() {
  return (
    <div className="fixed right-4 bottom-4 z-50 flex flex-col gap-3">
      <a href={waLink('Hello VahanSaarthi, I want to book a driver.')} target="_blank" rel="noopener" aria-label="Chat on WhatsApp"
        className="grid size-14 place-items-center rounded-full bg-[#22c55e] text-white shadow-lg shadow-black/20 transition hover:scale-105">
        <svg viewBox="0 0 24 24" className="size-7" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.7 1.2 1.6 2 1.1 1 2 1.3 2.3 1.4.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.5.2.5.3.1.2.1.7-.2 1.2z" /></svg>
      </a>
      <a href={telLink} aria-label="Call VahanSaarthi" className="grid size-14 place-items-center rounded-full bg-ink text-white shadow-lg shadow-black/20 transition hover:scale-105">
        <Phone className="size-6" />
      </a>
    </div>
  );
}
