import { Component, lazy, Suspense, useEffect, useRef, useState, type PropsWithChildren } from 'react';
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BookOpen, BriefcaseBusiness, House, LayoutGrid, Library, X } from 'lucide-react';
import { modules, units, unitPath } from '../content/curriculum';
import { Curriculum, Dashboard, ModuleOverview, NotFound } from '../features/learning/Pages';
const LessonPage = lazy(() => import('../features/learning/LessonPage').then(module => ({ default: module.LessonPage })));
import { PortfolioProvider } from '../features/portfolio/PortfolioState';
const PortfolioPage = lazy(() => import('../features/portfolio/Portfolio').then(module => ({ default: module.PortfolioPage })));
const ResourcesPage = lazy(() => import('../features/learning/Resources').then(module => ({ default: module.ResourcesPage })));
import { ScrollEnhancements } from './ScrollEnhancements';

class ErrorBoundary extends Component<PropsWithChildren, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <main><h1>Halaman gagal dimuat</h1><p>Silakan muat ulang aplikasi.</p><a href="/">Kembali ke beranda</a></main> : this.props.children; }
}
export function App() { return <ErrorBoundary><PortfolioProvider><Shell /></PortfolioProvider></ErrorBoundary>; }

const primaryLinks = [
  { to: '/', label: 'Beranda', Icon: House },
  { to: '/curriculum', label: 'Kurikulum', Icon: BookOpen },
  { to: '/portfolio', label: 'Portofolio', Icon: BriefcaseBusiness },
  { to: '/resources', label: 'Referensi', Icon: Library },
];

// Run after suspended content commits so deep links receive the actual page title.
function RouteTitle() {
  const location = useLocation();
  useEffect(() => {
    document.title = (document.querySelector('#main h1')?.textContent ?? 'Page to Hero') + ' | Page to Hero';
  }, [location.pathname]);
  return null;
}

function Shell() {
  const [mobile, setMobile] = useState(() => window.matchMedia?.('(max-width: 899px)').matches ?? false);
  const [open, setOpen] = useState(() => !(window.matchMedia?.('(max-width: 899px)').matches ?? false));
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const location = useLocation();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  const toggle = useRef<HTMLButtonElement>(null);
  const mobileNavToggle = useRef<HTMLButtonElement>(null);
  const mobileNavPanel = useRef<HTMLElement>(null);
  const drawer = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isMobile = () => mobile;
  const coursePath = location.pathname.startsWith('/learn/') || location.pathname.startsWith('/modules/');
  useEffect(() => {
    if (!window.matchMedia) return;
    const query = window.matchMedia('(max-width: 899px)');
    const onChange = (event: MediaQueryListEvent) => { setMobile(event.matches); setOpen(!event.matches); };
    query.addEventListener?.('change', onChange);
    return () => query.removeEventListener?.('change', onChange);
  }, []);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    main.current?.focus({ preventScroll: true });
    if (navigator.userAgent?.includes('jsdom') === false) window.scrollTo(0, 0);
    if (isMobile()) setOpen(false);
    setMobileNavOpen(false);
  }, [location.pathname]);
  useEffect(() => {
    if (!open || !mobile) return;
    drawer.current?.querySelector<HTMLElement>('a, button')?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
      if (event.key !== 'Tab' || !drawer.current) return;
      const focusable = [...drawer.current.querySelectorAll<HTMLElement>('a, button')];
      const firstItem = focusable[0], lastItem = focusable.at(-1);
      if (event.shiftKey && document.activeElement === firstItem) { event.preventDefault(); lastItem?.focus(); }
      else if (!event.shiftKey && document.activeElement === lastItem) { event.preventDefault(); firstItem?.focus(); }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, mobile]);
  useEffect(() => {
    if (!mobileNavOpen || !mobile) return;
    mobileNavPanel.current?.querySelector<HTMLElement>('a, button')?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') { setMobileNavOpen(false); mobileNavToggle.current?.focus(); }
      if (event.key !== 'Tab' || !mobileNavPanel.current) return;
      const focusable = [...mobileNavPanel.current.querySelectorAll<HTMLElement>('a, button')];
      const firstItem = focusable[0], lastItem = focusable.at(-1);
      if (event.shiftKey && document.activeElement === firstItem) { event.preventDefault(); lastItem?.focus(); }
      else if (!event.shiftKey && document.activeElement === lastItem) { event.preventDefault(); firstItem?.focus(); }
    }
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileNavOpen, mobile]);
  useEffect(() => {
    if (!mobile || (!open && !mobileNavOpen)) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previousOverflow; };
  }, [mobile, open, mobileNavOpen]);
  function closeDrawer() { setOpen(false); if (isMobile()) toggle.current?.focus(); }
  return <>
    <ScrollEnhancements pathname={location.pathname} />
    <a className="skip-link" href="#main">Lewati ke konten</a>
    <header className="site-header" inert={mobile && open}>
      <Link className="brand" to="/">Page to Hero<span>MSI Course / Dengklek Tech</span></Link>
      <nav className="primary-nav" aria-label="Navigasi utama">{primaryLinks.map(({ to, label, Icon }) => { const active = location.pathname === to || (to === '/curriculum' && coursePath); return <Link key={to} to={to} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined} onClick={() => setMobileNavOpen(false)}><span className="nav-label"><Icon size={18} strokeWidth={1.8} aria-hidden="true" />{label}</span>{active && <motion.span layoutId="primary-pill" className="nav-pill" transition={reduceMotion ? { duration: 0 } : { type: 'spring', stiffness: 360, damping: 34 }} />}</Link>; })}</nav>
      <button ref={mobileNavToggle} className="mobile-nav-toggle" type="button" aria-label={mobileNavOpen ? 'Tutup menu utama' : 'Buka menu utama'} aria-expanded={mobileNavOpen} aria-controls="mobile-primary-nav" onClick={() => { setOpen(false); setMobileNavOpen(value => !value); }}><LayoutGrid size={19} aria-hidden="true" /><span>Menu</span></button>
      <nav id="mobile-primary-nav" ref={mobileNavPanel} className="mobile-primary-nav" role={mobileNavOpen && mobile ? 'dialog' : undefined} aria-modal={mobileNavOpen && mobile ? true : undefined} aria-label="Menu utama" hidden={!mobileNavOpen}><button className="mobile-nav-close" type="button" aria-label="Tutup menu utama" onClick={() => { setMobileNavOpen(false); mobileNavToggle.current?.focus(); }}><X size={20} aria-hidden="true" /></button>{primaryLinks.map(({ to, label, Icon }) => { const active = location.pathname === to || (to === '/curriculum' && coursePath); return <Link key={to} to={to} className={active ? 'active' : ''} aria-current={active ? 'page' : undefined} onClick={() => setMobileNavOpen(false)}><Icon size={18} aria-hidden="true" />{label}</Link>; })}</nav>
      <span className="header-balance" aria-hidden="true" />
    </header>
    <AnimatePresence>{mobile && mobileNavOpen && <motion.button key="global-backdrop" className="global-backdrop" type="button" aria-label="Tutup menu utama" onClick={() => { setMobileNavOpen(false); mobileNavToggle.current?.focus(); }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .18 }} />}</AnimatePresence>
    <div className={'shell ' + (open ? 'expanded' : '')}>
      <div className="sidebar-region"><button ref={toggle} className="toggle" aria-label={open ? 'Sembunyikan kurikulum' : 'Tampilkan kurikulum'} aria-expanded={open} aria-controls="curriculum-nav" onClick={() => { setMobileNavOpen(false); setOpen(value => !value); }}><span className="two-line-icon" aria-hidden="true" /></button></div>
      <AnimatePresence>{open && isMobile() && <motion.button key="backdrop" className="drawer-backdrop" type="button" aria-label="Tutup kurikulum" onClick={closeDrawer} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduceMotion ? 0 : .2 }} />}</AnimatePresence>
      <motion.aside id="curriculum-nav" ref={drawer} className={open ? 'is-open' : ''} hidden={!open && !mobile} inert={!open && mobile} aria-hidden={!open && mobile ? true : undefined} role={open && mobile ? 'dialog' : undefined} aria-modal={open && mobile ? true : undefined} aria-label="Kurikulum" initial={false} animate={mobile ? { x: open ? '0%' : '-100%', opacity: open ? 1 : 0 } : { x: 0, opacity: 1 }} transition={{ duration: reduceMotion ? 0 : .27, ease: 'easeOut' }}><div className="drawer-head"><span>Kurikulum</span><button type="button" aria-label="Tutup kurikulum" onClick={closeDrawer}><X size={20} aria-hidden="true" /></button></div><nav aria-label="Modul dan unit">{modules.map(module => <div className="nav-module" key={module.id}><NavLink className="module-link" to={'/modules/' + module.id} onClick={() => { if (isMobile()) setOpen(false); }}><span className="module-number">{module.id}</span><span>{module.title}</span></NavLink><ul>{units.filter(unit => unit.moduleId === module.id).map(unit => <li key={unit.id}><NavLink to={unitPath(unit)} onClick={() => { if (isMobile()) setOpen(false); }}>{({ isActive }) => <><span className="unit-index">{unit.id}</span><span>{unit.title}{isActive && <span className="current">Sedang dibuka</span>}</span></>}</NavLink></li>)}</ul></div>)}</nav></motion.aside>
      <main id="main" ref={main} tabIndex={-1} inert={mobile && (open || mobileNavOpen)}><Suspense fallback={<p role="status">Memuat halaman?</p>}><RouteTitle /><Routes><Route path="/" element={<Dashboard />} /><Route path="/curriculum" element={<Curriculum />} /><Route path="/modules/:moduleId" element={<ModuleOverview />} /><Route path="/learn/:moduleId/:unitId" element={<LessonPage />} /><Route path="/portfolio" element={<PortfolioPage />} /><Route path="/resources" element={<ResourcesPage />} /><Route path="*" element={<NotFound />} /></Routes></Suspense><footer>Interactive Lab · Belajar dan verifikasi bersama tutor.</footer></main>
    </div>
  </>;
}
