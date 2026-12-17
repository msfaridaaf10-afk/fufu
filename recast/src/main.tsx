import { StrictMode, useEffect, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, MemoryRouter, useLocation, useNavigate } from 'react-router-dom';
import '@fontsource/anton/400.css';
import '@fontsource-variable/inter';
import '@fontsource-variable/jetbrains-mono';
import './styles/index.css';
import App from './App';

/** Hosted build (claude.ai artifact): routes live in memory, and a plain #name
 *  (e.g. #pitch, #the-problem) opens that page directly so links can be shared. */
const ARTIFACT = import.meta.env.VITE_ARTIFACT === '1';
const ROUTES = ['the-problem', 'how-it-works', 'families', 'schools', 'pot-makers', 'partners', 'impact', 'global', 'verify', 'research', 'about', 'contact', 'pitch'];

function HashSync() {
  const loc = useLocation();
  useEffect(() => {
    const name = loc.pathname.replace(/^\//, '');
    const want = ROUTES.includes(name) ? `#${name}` : '';
    try { if (location.hash !== want && (ROUTES.includes(location.hash.slice(1)) || want)) history.replaceState(null, '', want || location.pathname + location.search); } catch { /* sandboxed */ }
  }, [loc.pathname]);
  // a #name typed into the address bar (no reload) opens that page too
  const nav = useNavigate();
  useEffect(() => {
    const onHash = () => { const n = location.hash.slice(1); if (ROUTES.includes(n) || n === '') nav(n ? `/${n}` : '/'); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [nav]);
  return null;
}

function Router({ children }: { children: ReactNode }) {
  if (!ARTIFACT) return <BrowserRouter>{children}</BrowserRouter>;
  const start = location.hash.slice(1);
  return <MemoryRouter initialEntries={[ROUTES.includes(start) ? `/${start}` : '/']}><HashSync />{children}</MemoryRouter>;
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Router>
      <App />
    </Router>
  </StrictMode>,
);
