import { useCallback, useEffect, useRef, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ASSETS } from './assets';
import { BagDrawer } from './components/BagDrawer';
import { Header } from './components/Header';
import { BagProvider, useBag } from './context/BagContext';
import { BotanicalsPage } from './pages/BotanicalsPage';
import { CraftPage } from './pages/CraftPage';
import { JournalPage } from './pages/JournalPage';
import { ProductPage } from './pages/ProductPage';
import { ShopPage } from './pages/ShopPage';
import { type LoadedCanvasImages, StoryPage } from './pages/StoryPage';
import type { NavStyle } from './types';
import { loadImage } from './utils/canvasKeying';
import { buildLayout } from './utils/storyLayout';

function AppShell() {
  const location = useLocation();
  const { drawerOpen, setDrawerOpen } = useBag();

  const [ready, setReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [navStyle, setNavStyle] = useState<NavStyle>({
    padX: 48,
    padTop: 22,
    brandSize: 26,
    linkSize: 12.5,
    linkGap: 26,
    wrap: false,
  });

  const navRef = useRef<HTMLElement | null>(null);
  const loadedCanvasImgsRef = useRef<LoadedCanvasImages>({});
  const storyJumpRef = useRef<((state: number) => void) | undefined>(undefined);

  const isStory = location.pathname === '/';

  const registerJumpToState = useCallback((fn: ((state: number) => void) | undefined) => {
    storyJumpRef.current = fn;
  }, []);

  // Preload story canvas images & self-hosted font readiness once
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    window.scrollTo(0, 0);

    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onMq = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener?.('change', onMq);

    const failsafe = setTimeout(() => setReady(true), 2500);

    Promise.all([
      loadImage(ASSETS.dunes).then((img) => {
        loadedCanvasImgsRef.current.dunes = img;
      }),
      loadImage(ASSETS.fl_l).then((img) => {
        loadedCanvasImgsRef.current.fl_l = img;
      }),
      loadImage(ASSETS.fl_r).then((img) => {
        loadedCanvasImgsRef.current.fl_r = img;
      }),
      loadImage(ASSETS.funnel).then((img) => {
        loadedCanvasImgsRef.current.funnel = img;
      }),
      document.fonts?.ready || Promise.resolve(),
    ])
      .catch(() => {})
      .finally(() => {
        clearTimeout(failsafe);
        setReady(true);
      });

    return () => {
      clearTimeout(failsafe);
      mq.removeEventListener?.('change', onMq);
    };
  }, []);

  // Scroll to top & close drawer Escape handling on non-story pages
  useEffect(() => {
    if (isStory) return;
    window.scrollTo(0, 0);

    const updateNav = () => {
      const navBottom = navRef.current
        ? navRef.current.getBoundingClientRect().bottom
        : 64;
      setNavStyle(buildLayout(window.innerWidth, window.innerHeight, navBottom).nav);
    };
    updateNav();
    const timer = setTimeout(updateNav, 250);
    window.addEventListener('resize', updateNav);

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener('keydown', onEsc);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateNav);
      window.removeEventListener('keydown', onEsc);
    };
  }, [isStory, location.pathname, drawerOpen, setDrawerOpen]);

  return (
    <div
      style={{
        fontFamily: "'Marcellus', Georgia, serif",
        color: '#5a2e1f',
        minHeight: '100vh',
        background: isStory ? 'transparent' : '#fbeee3',
        userSelect: isStory ? 'none' : 'auto',
        WebkitUserSelect: isStory ? 'none' : 'auto',
        overscrollBehavior: 'none',
      }}
    >
      <Header
        navRef={navRef}
        navStyle={navStyle}
        ready={ready}
        reducedMotion={reducedMotion}
        onStoryJump={(state) => storyJumpRef.current?.(state)}
      />

      <Routes>
        <Route
          path="/"
          element={
            <StoryPage
              ready={ready}
              reducedMotion={reducedMotion}
              navRef={navRef}
              loadedCanvasImgsRef={loadedCanvasImgsRef}
              onNavStyleChange={setNavStyle}
              registerJumpToState={registerJumpToState}
            />
          }
        />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/product/:productId" element={<ProductPage />} />
        <Route path="/botanicals" element={<BotanicalsPage />} />
        <Route path="/craft" element={<CraftPage />} />
        <Route path="/journal" element={<JournalPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <BagDrawer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <BagProvider>
        <AppShell />
      </BagProvider>
    </BrowserRouter>
  );
}
