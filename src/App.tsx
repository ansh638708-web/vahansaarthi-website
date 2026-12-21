import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { FloatingButtons, Footer, Navbar } from '@/components/layout';
import Home from '@/pages/Home';
import Book from '@/pages/Book';
import LeadPopup from '@/components/LeadPopup';
const DriverPortal = lazy(() => import('@/pages/Driver'));
const Admin = lazy(() => import('@/pages/Admin'));
const CarCleaning = lazy(() => import('@/pages/CarCleaning'));
const LearnDriving = lazy(() => import('@/pages/LearnDriving'));

/** Scroll to #section links, or to the top on page change. */
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1);
      const t = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 60);
      return () => clearTimeout(t);
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  return (
    <div className="min-h-dvh bg-white">
      <ScrollManager />
      {!isAdmin && <Navbar />}
      <main className={isAdmin ? 'min-h-dvh bg-sky-soft' : ''}>
        <Suspense fallback={<p className="py-24 text-center text-slate-500">Loading…</p>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/book" element={<Book />} />
          <Route path="/driver" element={<DriverPortal />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/car-cleaning" element={<CarCleaning />} />
          <Route path="/learn-driving" element={<LearnDriving />} />
          <Route path="*" element={<Home />} />
        </Routes>
        </Suspense>
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <FloatingButtons />}
      {!isAdmin && <LeadPopup />}
    </div>
  );
}
