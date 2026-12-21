/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { HI } from './hi';

// English is written directly in the components; t() swaps in the Hindi from hi.ts.
// A string missing from hi.ts simply stays in English.
export type Lang = 'en' | 'hi';
type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (s: string) => string };

const KEY = 'vs_lang';
const LangCtx = createContext<Ctx>({ lang: 'en', setLang: () => {}, t: s => s });

function initialLang(): Lang {
  try {
    const q = new URLSearchParams(location.search).get('lang');
    if (q === 'hi' || q === 'en') return q;
    return localStorage.getItem(KEY) === 'hi' ? 'hi' : 'en';
  } catch { return 'en'; }
}

const missing = new Set<string>();

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang);
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem(KEY, lang); } catch { /* private mode */ }
  }, [lang]);
  const t = useCallback((s: string) => {
    if (lang !== 'hi' || !s) return s;
    const h = HI[s];
    if (h === undefined && import.meta.env.DEV && !missing.has(s)) { missing.add(s); console.warn('[i18n missing]', s); }
    return h ?? s;
  }, [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, t]);
  return <LangCtx.Provider value={value}>{children}</LangCtx.Provider>;
}

export const useLang = () => useContext(LangCtx);

/** EN | हिंदी switch. */
export function LangToggle({ dark = false }: { dark?: boolean }) {
  const { lang, setLang } = useLang();
  const base = dark ? 'bg-white/10 ring-1 ring-white/15' : 'bg-slate-100 ring-1 ring-slate-200';
  const on = dark ? 'bg-saffron text-ink' : 'bg-ink text-white shadow-sm';
  const off = dark ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-ink';
  return (
    <div role="group" aria-label="Language / भाषा" className={`inline-flex rounded-full p-0.5 text-[13px] font-bold ${base}`}>
      {([['en', 'EN'], ['hi', 'हिंदी']] as const).map(([l, txt]) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}
          className={`rounded-full px-3 py-1 transition ${lang === l ? on : off}`}>{txt}</button>
      ))}
    </div>
  );
}
