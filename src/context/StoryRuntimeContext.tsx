'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ASSETS } from '../assets';
import { BagDrawer } from '../components/BagDrawer';
import { Header } from '../components/Header';
import type { NavStyle } from '../types';
import { loadImage } from '../utils/canvasKeying';
import { buildLayout } from '../utils/storyLayout';
import { BagProvider, useBag } from './BagContext';

export interface LoadedCanvasImages {
  dunes?: HTMLImageElement;
  fl_l?: HTMLImageElement;
  fl_r?: HTMLImageElement;
  funnel?: HTMLImageElement;
}

interface StoryRuntimeContextValue {
  ready: boolean;
  reducedMotion: boolean;
  navStyle: NavStyle;
  setNavStyle: React.Dispatch<React.SetStateAction<NavStyle>>;
  navRef: React.RefObject<HTMLElement | null>;
  loadedCanvasImgsRef: React.MutableRefObject<LoadedCanvasImages>;
  registerJumpToState: (fn: ((targetState: number) => void) | undefined) => void;
  triggerStoryJump: (targetState: number) => void;
}

const StoryRuntimeContext = createContext<StoryRuntimeContextValue | null>(null);

export function useStoryRuntime(): StoryRuntimeContextValue {
  const ctx = useContext(StoryRuntimeContext);
  if (!ctx) {
    throw new Error('useStoryRuntime must be used inside AppShell');
  }
  return ctx;
}

function AppShellInner({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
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

  const isStory = pathname === '/';

  const registerJumpToState = useCallback((fn: ((state: number) => void) | undefined) => {
    storyJumpRef.current = fn;
  }, []);

  const triggerStoryJump = useCallback((state: number) => {
    storyJumpRef.current?.(state);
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
  }, [isStory, pathname, drawerOpen, setDrawerOpen]);

  return (
    <StoryRuntimeContext.Provider
      value={{
        ready,
        reducedMotion,
        navStyle,
        setNavStyle,
        navRef,
        loadedCanvasImgsRef,
        registerJumpToState,
        triggerStoryJump,
      }}
    >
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
        <Header />
        {children}
        <BagDrawer />
      </div>
    </StoryRuntimeContext.Provider>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <BagProvider>
      <AppShellInner>{children}</AppShellInner>
    </BagProvider>
  );
}
