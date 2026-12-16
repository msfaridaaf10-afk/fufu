import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { Nav } from './components/Nav';
import { Cursor } from './components/Cursor';
import { Loader } from './components/Loader';
import { SourcesProvider } from './components/ui';
import { WorldProvider } from './components/World';
import { startLenis } from './lib/motion';
import Home from './pages/Home';

const Problem = lazy(() => import('./pages/Problem'));
const HowItWorks = lazy(() => import('./pages/HowItWorks'));
const Families = lazy(() => import('./pages/Families'));
const Schools = lazy(() => import('./pages/Schools'));
const PotMakers = lazy(() => import('./pages/PotMakers'));
const Partners = lazy(() => import('./pages/Partners'));
const Impact = lazy(() => import('./pages/Impact'));
const Global = lazy(() => import('./pages/Global'));
const Verify = lazy(() => import('./pages/Verify'));
const Research = lazy(() => import('./pages/Research'));
const FieldNote = lazy(() => import('./pages/FieldNote'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const Pitch = lazy(() => import('./pages/Pitch'));
const NotFound = lazy(() => import('./pages/NotFound'));

export default function App() {
  const loc = useLocation();
  const pitch = loc.pathname.startsWith('/pitch');
  useEffect(() => { startLenis(); }, []);
  return (
    <WorldProvider>
      <SourcesProvider>
        <Loader />
        {!pitch && <Nav />}
        <Cursor />
        <div className="grain" aria-hidden />
        <Suspense fallback={<div className="min-h-[100svh]" />}>
          <AnimatePresence mode="wait">
            <Routes location={loc} key={loc.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/the-problem" element={<Problem />} />
              <Route path="/how-it-works" element={<HowItWorks />} />
              <Route path="/families" element={<Families />} />
              <Route path="/schools" element={<Schools />} />
              <Route path="/pot-makers" element={<PotMakers />} />
              <Route path="/partners" element={<Partners />} />
              <Route path="/impact" element={<Impact />} />
              <Route path="/global" element={<Global />} />
              <Route path="/verify" element={<Verify />} />
              <Route path="/research" element={<Research />} />
              <Route path="/research/:slug" element={<FieldNote />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/pitch" element={<Pitch />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </SourcesProvider>
    </WorldProvider>
  );
}
