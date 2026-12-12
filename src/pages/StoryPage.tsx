import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, Sparkles } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ASSETS } from '../assets';
import { useBag } from '../context/BagContext';
import { SOAP_CATALOG } from '../data/catalog';
import { CHAPTERS } from '../data/editorial';
import { INGREDIENT_META } from '../data/ingredients';
import type { NavStyle, StoryLayout } from '../types';
import { drawFunnelKeyed, drawWhiteKeyed } from '../utils/canvasKeying';
import { clamp, EASE_OUT, lerp } from '../utils/math';
import { ASPECT, buildLayout } from '../utils/storyLayout';

export interface LoadedCanvasImages {
  dunes?: HTMLImageElement;
  fl_l?: HTMLImageElement;
  fl_r?: HTMLImageElement;
  funnel?: HTMLImageElement;
}

interface StoryPageProps {
  ready: boolean;
  reducedMotion: boolean;
  navRef: React.RefObject<HTMLElement | null>;
  loadedCanvasImgsRef: React.MutableRefObject<LoadedCanvasImages>;
  onNavStyleChange: (nav: NavStyle) => void;
  registerJumpToState: (fn: ((targetState: number) => void) | undefined) => void;
}

interface ScrollEngineState {
  currentY: number;
  targetY: number;
  isWheelActive: boolean;
  tween: {
    startY: number;
    endY: number;
    startTime: number;
    duration: number;
  } | null;
  lastWheelTime: number;
  lastNativeScrollTime: number;
  lastNativeY: number;
  direction: number;
  touchDown: boolean;
  settleTimer: ReturnType<typeof setTimeout> | undefined;
}

export function StoryPage({
  ready,
  reducedMotion,
  navRef,
  loadedCanvasImgsRef,
  onNavStyleChange,
  registerJumpToState,
}: StoryPageProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { drawerOpen, setDrawerOpen } = useBag();

  const [activeChapter, setActiveChapter] = useState(0);
  const [isCollectionView, setIsCollectionView] = useState(false);

  const trackRef = useRef<HTMLDivElement | null>(null);
  const bgFieldRef = useRef<HTMLDivElement | null>(null);
  const bgProdRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);
  const blendsRef = useRef<HTMLDivElement | null>(null);
  const markRef = useRef<HTMLDivElement | null>(null);
  const dunesCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const flLeftCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const flRightCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const funnelWrapRef = useRef<HTMLDivElement | null>(null);
  const funnelCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const dropRef = useRef<HTMLDivElement | null>(null);
  const ingrRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const labelRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const prodRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const hintRef = useRef<HTMLDivElement | null>(null);

  const layoutRef = useRef<StoryLayout | null>(null);
  const stepPxRef = useRef(900);
  const lastWidthRef = useRef(0);
  const initialStateParam = Number(searchParams.get('state'));
  const progressRef = useRef(
    Number.isFinite(initialStateParam) ? clamp(Math.round(initialStateParam), 0, 7) : 0
  );

  const scrollEngineRef = useRef<ScrollEngineState>({
    currentY: 0,
    targetY: 0,
    isWheelActive: false,
    tween: null,
    lastWheelTime: 0,
    lastNativeScrollTime: 0,
    lastNativeY: 0,
    direction: 1,
    touchDown: false,
    settleTimer: undefined,
  });

  // Hide scrollbars on story route only
  useEffect(() => {
    document.documentElement.classList.add('sw-story-mode');
    document.body.classList.add('sw-story-mode');
    return () => {
      document.documentElement.classList.remove('sw-story-mode');
      document.body.classList.remove('sw-story-mode');
    };
  }, []);

  // Re-draw keyed canvases whenever Story mounts or preloaded images become ready
  useEffect(() => {
    const imgs = loadedCanvasImgsRef.current;
    if (imgs.dunes && dunesCanvasRef.current) drawWhiteKeyed(dunesCanvasRef.current, imgs.dunes);
    if (imgs.fl_l && flLeftCanvasRef.current) drawWhiteKeyed(flLeftCanvasRef.current, imgs.fl_l);
    if (imgs.fl_r && flRightCanvasRef.current) drawWhiteKeyed(flRightCanvasRef.current, imgs.fl_r);
    if (imgs.funnel && funnelCanvasRef.current) drawFunnelKeyed(funnelCanvasRef.current, imgs.funnel);
  }, [ready, loadedCanvasImgsRef]);

  // Render a single Smart Animate frame at progress P in [0, 7]
  const renderFrame = useCallback((P: number) => {
    const L = layoutRef.current;
    if (!L) return;

    const clamped = clamp(P, 0, 7);
    const i0 = Math.min(6, Math.floor(clamped));
    const i1 = i0 + 1;
    const t = clamped - i0;
    const A = L.states[i0];
    const B = L.states[i1];
    const { u, ox, oy } = L;

    if (bgFieldRef.current) {
      bgFieldRef.current.style.opacity = lerp(A.bgField, B.bgField, t).toFixed(4);
    }
    if (bgProdRef.current) {
      bgProdRef.current.style.opacity = lerp(A.bgProd, B.bgProd, t).toFixed(4);
    }

    if (headlineRef.current) {
      const hx = ox + lerp(A.headline.x, B.headline.x, t) * u;
      const hy = oy + lerp(A.headline.y, B.headline.y, t) * u;
      headlineRef.current.style.fontSize = `${L.fs.headline}px`;
      headlineRef.current.style.transform = `translate3d(${hx}px, ${hy}px, 0)`;
    }

    if (blendsRef.current) {
      const bx = ox + lerp(A.blends.x, B.blends.x, t) * u;
      const by = oy + lerp(A.blends.y, B.blends.y, t) * u;
      const bo = lerp(A.blends.o, B.blends.o, t);
      blendsRef.current.style.fontSize = `${L.fs.blends}px`;
      blendsRef.current.style.opacity = bo.toFixed(4);
      blendsRef.current.style.transform = `translate3d(${bx}px, ${by}px, 0) translate(-50%, -50%)`;
    }

    if (markRef.current) {
      const mx = ox + lerp(A.mark.x, B.mark.x, t) * u;
      const my = oy + lerp(A.mark.y, B.mark.y, t) * u;
      const mo = lerp(A.mark.o, B.mark.o, t);
      markRef.current.style.fontSize = `${L.fs.mark}px`;
      markRef.current.style.opacity = mo.toFixed(4);
      markRef.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    }

    if (dunesCanvasRef.current) {
      const dy = lerp(A.dunesDy, B.dunesDy, t) * u;
      dunesCanvasRef.current.style.width = `${L.dunesW}px`;
      dunesCanvasRef.current.style.height = `${L.dunesH}px`;
      dunesCanvasRef.current.style.marginLeft = `${-L.dunesW / 2}px`;
      dunesCanvasRef.current.style.transform = `translate3d(0, ${L.dunesTopPx + dy}px, 0)`;
    }

    const flDy = lerp(A.flDy, B.flDy, t);
    if (flLeftCanvasRef.current) {
      flLeftCanvasRef.current.style.width = `${L.flWBase}px`;
      flLeftCanvasRef.current.style.height = `${L.flLeftH}px`;
      flLeftCanvasRef.current.style.transform = `translate3d(${L.flLeftX}px, ${L.flLeftY + flDy}px, 0)`;
    }
    if (flRightCanvasRef.current) {
      flRightCanvasRef.current.style.width = `${L.flWBase}px`;
      flRightCanvasRef.current.style.height = `${L.flRightH}px`;
      flRightCanvasRef.current.style.transform = `translate3d(${L.flRightX}px, ${L.flRightY + flDy}px, 0)`;
    }

    INGREDIENT_META.forEach(({ id, labelId }) => {
      const el = ingrRefs.current[id];
      if (el) {
        const ia = A.ingr[id];
        const ib = B.ingr[id];
        const x = ox + lerp(ia.x, ib.x, t) * u;
        const y = oy + lerp(ia.y, ib.y, t) * u;
        const w = lerp(ia.w, ib.w, t);
        const r = lerp(ia.r, ib.r, t);
        const o = lerp(ia.o, ib.o, t);
        const baseW = 400 * u;
        const baseH = baseW * ASPECT[id];
        const sc = w / 400;
        el.style.width = `${baseW}px`;
        el.style.height = `${baseH}px`;
        el.style.opacity = o.toFixed(4);
        el.style.transform = `translate3d(${x - baseW / 2}px, ${y - baseH / 2}px, 0) rotate(${r}deg) scale(${sc})`;
      }

      const lbl = labelRefs.current[labelId];
      if (lbl) {
        const la = A.labels[id];
        const lb = B.labels[id];
        const lx = ox + lerp(la.x, lb.x, t) * u;
        const ly = oy + lerp(la.y, lb.y, t) * u;
        const lo = lerp(la.o, lb.o, t);
        lbl.style.fontSize = `${L.fs.label}px`;
        lbl.style.opacity = lo.toFixed(4);
        lbl.style.transform = `translate3d(${lx}px, ${ly}px, 0) translate(-50%, -50%)`;
      }
    });

    if (dropRef.current) {
      const dx = ox + lerp(A.drop.x, B.drop.x, t) * u;
      const dy = oy + lerp(A.drop.y, B.drop.y, t) * u;
      const dw = lerp(A.drop.w, B.drop.w, t);
      const doVal = lerp(A.drop.o, B.drop.o, t);
      const baseW = 400 * u;
      const baseH = baseW * ASPECT.drop;
      const sc = dw / 400;
      dropRef.current.style.width = `${baseW}px`;
      dropRef.current.style.height = `${baseH}px`;
      dropRef.current.style.opacity = doVal.toFixed(4);
      dropRef.current.style.transform = `translate3d(${dx - baseW / 2}px, ${dy - baseH / 2}px, 0) scale(${sc})`;
    }

    if (funnelWrapRef.current) {
      const fx = ox + lerp(A.funnel.x, B.funnel.x, t) * u;
      const fy = oy + lerp(A.funnel.y, B.funnel.y, t) * u;
      const fw = lerp(A.funnel.w, B.funnel.w, t) * u;
      const fh = fw * ASPECT.funnel;
      const fo = lerp(A.funnel.o, B.funnel.o, t);
      funnelWrapRef.current.style.width = `${fw}px`;
      funnelWrapRef.current.style.height = `${fh}px`;
      funnelWrapRef.current.style.opacity = fo.toFixed(4);
      funnelWrapRef.current.style.transform = `translate3d(${fx - fw / 2}px, ${fy - fh / 2}px, 0)`;
    }

    const prodKeys = [
      'p_l',
      'p_r',
      'p_m',
      'soap_l',
      'soap_r',
      'soap_m',
      'seal_l',
      'seal_r',
      'seal_m',
    ] as const;
    prodKeys.forEach((key) => {
      const el = prodRefs.current[key];
      if (!el) return;
      const pa = A.prod[key];
      const pb = B.prod[key];
      const px = ox + lerp(pa.x, pb.x, t) * u;
      const py = oy + lerp(pa.y, pb.y, t) * u;
      const pw = lerp(pa.w, pb.w, t);
      const po = lerp(pa.o, pb.o, t);
      const baseW = 400 * u;
      const baseH = baseW * ASPECT[key];
      const sc = pw / 400;
      const sxMirror = key === 'p_r' ? -sc : sc;
      el.style.width = `${baseW}px`;
      el.style.height = `${baseH}px`;
      el.style.opacity = po.toFixed(4);
      el.style.transform = `translate3d(${px - baseW / 2}px, ${py - baseH / 2}px, 0) scale(${sxMirror}, ${sc})`;
    });

    if (hintRef.current) {
      hintRef.current.style.opacity = clamp(1 - clamped * 3.5, 0, 1).toFixed(3);
    }

    const rounded = Math.round(clamped);
    setActiveChapter((prev) => (prev === rounded ? prev : rounded));
    const inCollection = clamped >= 6.65;
    setIsCollectionView((prev) => (prev === inCollection ? prev : inCollection));
  }, []);

  const rebuildLayout = useCallback(
    (forceStep = false) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const prevP = progressRef.current;

      if (forceStep || lastWidthRef.current !== vw) {
        lastWidthRef.current = vw;
        stepPxRef.current = Math.max(320, vh);
      }
      const stepPx = stepPxRef.current;
      const navBottom = navRef.current
        ? navRef.current.getBoundingClientRect().bottom
        : 64;
      const layout = buildLayout(vw, vh, navBottom);
      layoutRef.current = layout;
      onNavStyleChange(layout.nav);

      if (trackRef.current) {
        trackRef.current.style.height = `${7 * stepPx + vh}px`;
      }
      const newY = prevP * stepPx;
      scrollEngineRef.current.currentY = newY;
      scrollEngineRef.current.targetY = newY;
      window.scrollTo(0, newY);
      renderFrame(prevP);
    },
    [navRef, onNavStyleChange, renderFrame]
  );

  const jumpToState = useCallback(
    (targetState: number) => {
      const clampedState = clamp(Math.round(targetState), 0, 7);
      const stepPx = stepPxRef.current;
      const targetY = clampedState * stepPx;
      const eng = scrollEngineRef.current;
      clearTimeout(eng.settleTimer);

      if (reducedMotion) {
        eng.tween = null;
        eng.isWheelActive = false;
        eng.currentY = targetY;
        eng.targetY = targetY;
        window.scrollTo(0, targetY);
        progressRef.current = clampedState;
        renderFrame(clampedState);
        return;
      }

      const curP = eng.currentY / stepPx;
      const dist = Math.abs(clampedState - curP);
      const duration = clamp(Math.max(350, dist * 1000), 350, 1600);
      eng.isWheelActive = false;
      eng.tween = {
        startY: eng.currentY,
        endY: targetY,
        startTime: performance.now(),
        duration,
      };
    },
    [reducedMotion, renderFrame]
  );

  // Allow Header to trigger jumpToState(0) while on Story
  useEffect(() => {
    registerJumpToState(jumpToState);
    return () => registerJumpToState(undefined);
  }, [jumpToState, registerJumpToState]);

  const scheduleSettle = useCallback(() => {
    const eng = scrollEngineRef.current;
    clearTimeout(eng.settleTimer);
    if (eng.touchDown) return;

    eng.settleTimer = setTimeout(() => {
      if (eng.touchDown || eng.tween) return;
      const stepPx = stepPxRef.current;
      const curY = eng.isWheelActive ? eng.currentY : window.scrollY;
      const P = clamp(curY / stepPx, 0, 7);
      const frac = P - Math.floor(P);
      if (frac < 0.002 || frac > 0.998) return;

      let targetState: number;
      if (eng.direction >= 0) {
        targetState = frac > 0.12 ? Math.ceil(P) : Math.floor(P);
      } else {
        targetState = 1 - frac > 0.12 ? Math.floor(P) : Math.ceil(P);
      }
      targetState = clamp(targetState, 0, 7);
      const targetY = targetState * stepPx;

      if (reducedMotion) {
        eng.isWheelActive = false;
        eng.currentY = targetY;
        eng.targetY = targetY;
        window.scrollTo(0, targetY);
        progressRef.current = targetState;
        renderFrame(targetState);
        return;
      }

      const rem = Math.abs(targetState - P);
      const duration = Math.max(250, rem * 1000);
      eng.isWheelActive = false;
      eng.tween = {
        startY: curY,
        endY: targetY,
        startTime: performance.now(),
        duration,
      };
    }, 140);
  }, [reducedMotion, renderFrame]);

  // Master resize & Story scroll-engine effect
  useEffect(() => {
    rebuildLayout(true);
    const navTimer = setTimeout(() => rebuildLayout(false), 250);
    const onResize = () => rebuildLayout(false);
    window.addEventListener('resize', onResize);

    const onWheel = (e: WheelEvent) => {
      if (drawerOpen) return;
      if (reducedMotion) {
        scrollEngineRef.current.direction = e.deltaY >= 0 ? 1 : -1;
        scheduleSettle();
        return;
      }
      e.preventDefault();
      const eng = scrollEngineRef.current;
      const maxScroll = 7 * stepPxRef.current;
      if (eng.tween) {
        eng.targetY = eng.currentY;
        eng.tween = null;
      }
      if (!eng.isWheelActive) {
        eng.currentY = window.scrollY;
        eng.targetY = window.scrollY;
        eng.isWheelActive = true;
      }
      const delta =
        e.deltaMode === 1
          ? e.deltaY * 32
          : e.deltaMode === 2
          ? e.deltaY * window.innerHeight
          : e.deltaY;
      if (Math.abs(delta) > 0.5) {
        eng.direction = delta > 0 ? 1 : -1;
      }
      eng.targetY = clamp(eng.targetY + delta, 0, maxScroll);
      eng.lastWheelTime = performance.now();
      scheduleSettle();
    };

    const onTouchStart = () => {
      if (drawerOpen) return;
      const eng = scrollEngineRef.current;
      eng.touchDown = true;
      eng.tween = null;
      eng.isWheelActive = false;
      clearTimeout(eng.settleTimer);
    };

    const onTouchEnd = () => {
      if (drawerOpen) return;
      const eng = scrollEngineRef.current;
      eng.touchDown = false;
      scheduleSettle();
    };

    const onScroll = () => {
      const eng = scrollEngineRef.current;
      if (eng.tween || eng.isWheelActive) return;
      const y = window.scrollY;
      if (Math.abs(y - eng.lastNativeY) > 0.5) {
        eng.direction = y > eng.lastNativeY ? 1 : -1;
      }
      eng.lastNativeY = y;
      eng.currentY = y;
      eng.targetY = y;
      eng.lastNativeScrollTime = performance.now();
      if (!eng.touchDown && !drawerOpen) {
        scheduleSettle();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (drawerOpen) {
        if (e.key === 'Escape') setDrawerOpen(false);
        return;
      }
      const cur = Math.round(progressRef.current);
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === ' ') {
        e.preventDefault();
        jumpToState(cur + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        jumpToState(cur - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        jumpToState(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        jumpToState(7);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    let rafId = 0;
    const tick = (now: number) => {
      const eng = scrollEngineRef.current;
      const stepPx = stepPxRef.current;

      if (eng.tween) {
        const elapsed = now - eng.tween.startTime;
        const frac = clamp(elapsed / eng.tween.duration, 0, 1);
        const eased = EASE_OUT(frac);
        eng.currentY = lerp(eng.tween.startY, eng.tween.endY, eased);
        window.scrollTo(0, eng.currentY);
        if (frac >= 1) {
          eng.currentY = eng.tween.endY;
          eng.targetY = eng.tween.endY;
          eng.tween = null;
        }
      } else if (eng.isWheelActive) {
        const diff = eng.targetY - eng.currentY;
        if (Math.abs(diff) < 0.25) {
          eng.currentY = eng.targetY;
          eng.isWheelActive = false;
        } else {
          eng.currentY += diff * 0.1;
        }
        window.scrollTo(0, eng.currentY);
      } else {
        eng.currentY = window.scrollY;
      }

      const P = clamp(eng.currentY / stepPx, 0, 7);
      progressRef.current = P;
      renderFrame(P);

      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      clearTimeout(navTimer);
      clearTimeout(scrollEngineRef.current.settleTimer);
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [
    rebuildLayout,
    renderFrame,
    jumpToState,
    scheduleSettle,
    reducedMotion,
    drawerOpen,
    setDrawerOpen,
  ]);

  return (
    <>
      <div
        ref={trackRef}
        id="track"
        style={{ width: '1px', height: '7000px', pointerEvents: 'none' }}
        aria-hidden="true"
      />

      <main
        id="stage"
        style={{
          position: 'fixed',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <div
          id="bgSky"
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(180deg, #fbeee3 0%, #f8e2d1 45%, #f0c9ae 100%)',
            zIndex: 0,
          }}
        />

        <div
          ref={bgFieldRef}
          id="bgField"
          style={{
            position: 'absolute',
            inset: 0,
            background: '#e9a17c',
            opacity: 0,
            zIndex: 1,
            willChange: 'opacity',
          }}
        />

        <div
          ref={bgProdRef}
          id="bgProd"
          style={{
            position: 'absolute',
            inset: 0,
            background: '#f4d2bb',
            opacity: 0,
            zIndex: 2,
            willChange: 'opacity',
          }}
        />

        {/* Typography Layers */}
        <div
          ref={headlineRef}
          id="headline"
          className="sw-layer"
          style={{ zIndex: 3, transformOrigin: '0 0' }}
        >
          <h1
            style={{
              margin: 0,
              fontWeight: 400,
              color: '#c8653f',
              lineHeight: 0.86,
              letterSpacing: '0.01em',
              fontSize: 'inherit',
              opacity: ready ? 0.92 : 0,
              transform: ready ? 'translate3d(0,0,0)' : 'translate3d(0,24px,0)',
              transition: reducedMotion
                ? 'none'
                : 'opacity 1000ms cubic-bezier(0,0,0.58,1) 120ms, transform 1000ms cubic-bezier(0,0,0.58,1) 120ms',
            }}
          >
            <span style={{ display: 'block' }}>PURE</span>
            <span style={{ display: 'block' }}>EARTH</span>
          </h1>
        </div>

        <div
          ref={blendsRef}
          id="blends"
          className="sw-layer"
          style={{
            zIndex: 3,
            color: '#fff8f0',
            textAlign: 'center',
            whiteSpace: 'nowrap',
            letterSpacing: '0.02em',
            opacity: 0,
          }}
        >
          POURED
        </div>

        <div
          ref={markRef}
          id="mark"
          className="sw-layer"
          style={{
            zIndex: 3,
            color: '#5a2e1f',
            textAlign: 'center',
            whiteSpace: 'nowrap',
            letterSpacing: '0.01em',
            opacity: 0,
          }}
        >
          Saffronwood
        </div>

        {/* White-keyed Earth Dunes Canvas */}
        <canvas
          ref={dunesCanvasRef}
          id="dunes"
          className="sw-layer"
          style={{ zIndex: 4, left: '50%' }}
        />

        {/* Six Authentic Indian Ingredients + Labels */}
        {INGREDIENT_META.map(({ id, labelId, label }) => (
          <React.Fragment key={id}>
            <div
              ref={(el) => {
                ingrRefs.current[id] = el;
              }}
              id={id}
              className="sw-layer"
              style={{
                zIndex: 5,
                backgroundImage: `url(${ASSETS[id]})`,
                backgroundSize: 'contain',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat',
              }}
            />
            <div
              ref={(el) => {
                labelRefs.current[labelId] = el;
              }}
              id={labelId}
              className="sw-layer"
              style={{
                zIndex: 5,
                color: '#5a2e1f',
                letterSpacing: '0.06em',
                whiteSpace: 'nowrap',
                textAlign: 'center',
                opacity: 0,
              }}
            >
              {label}
            </div>
          </React.Fragment>
        ))}

        {/* Golden Botanical Oil Drop */}
        <div
          ref={dropRef}
          id="drop"
          className="sw-layer"
          style={{
            zIndex: 6,
            backgroundImage: `url(${ASSETS.drop})`,
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
            opacity: 0,
          }}
        />

        {/* Apricot-keyed Borosilicate Glass Funnel */}
        <div
          ref={funnelWrapRef}
          id="funnel"
          className="sw-layer"
          style={{ zIndex: 7, opacity: 0 }}
        >
          <canvas
            ref={funnelCanvasRef}
            style={{ width: '100%', height: '100%', display: 'block' }}
          />
        </div>

        {/* Side Plinths */}
        {(['p_l', 'p_r'] as const).map((key) => (
          <div
            key={key}
            ref={(el) => {
              prodRefs.current[key] = el;
            }}
            id={key}
            className="sw-layer"
            style={{
              zIndex: 8,
              backgroundImage: `url(${ASSETS.p_l})`,
              backgroundSize: 'contain',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />
        ))}

        {/* Side Soap Bars & Seals */}
        {(['soap_l', 'soap_r'] as const).map((key) => (
          <div
            key={key}
            ref={(el) => {
              prodRefs.current[key] = el;
            }}
            id={key}
            role={isCollectionView ? 'button' : undefined}
            tabIndex={isCollectionView ? 0 : -1}
            aria-label={SOAP_CATALOG.find((s) => s.id === key)?.name || 'Soap Bar'}
            onClick={() => isCollectionView && navigate(`/product/${key}`)}
            onKeyDown={(e) => {
              if (isCollectionView && (e.key === 'Enter' || e.key === ' ')) {
                e.preventDefault();
                navigate(`/product/${key}`);
              }
            }}
            className={`sw-layer ${isCollectionView ? 'sw-soap-hotspot' : ''}`}
            style={{
              zIndex: 9,
              pointerEvents: isCollectionView ? 'auto' : 'none',
              backgroundImage: `url(${ASSETS[key]})`,
              backgroundSize: 'contain',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />
        ))}

        {(['seal_l', 'seal_r'] as const).map((key) => (
          <div
            key={key}
            ref={(el) => {
              prodRefs.current[key] = el;
            }}
            id={key}
            className="sw-layer"
            style={{
              zIndex: 9,
              backgroundImage: `url(${ASSETS[key]})`,
              backgroundSize: 'contain',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />
        ))}

        {/* Center Plinth, Soap Bar & Seal */}
        <div
          ref={(el) => {
            prodRefs.current.p_m = el;
          }}
          id="p_m"
          className="sw-layer"
          style={{
            zIndex: 10,
            backgroundImage: `url(${ASSETS.p_m})`,
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />

        <div
          ref={(el) => {
            prodRefs.current.soap_m = el;
          }}
          id="soap_m"
          role={isCollectionView ? 'button' : undefined}
          tabIndex={isCollectionView ? 0 : -1}
          aria-label="Turmeric & Sandalwood Soap Bar"
          onClick={() => isCollectionView && navigate('/product/soap_m')}
          onKeyDown={(e) => {
            if (isCollectionView && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              navigate('/product/soap_m');
            }
          }}
          className={`sw-layer ${isCollectionView ? 'sw-soap-hotspot' : ''}`}
          style={{
            zIndex: 11,
            pointerEvents: isCollectionView ? 'auto' : 'none',
            backgroundImage: `url(${ASSETS.soap_m})`,
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />

        <div
          ref={(el) => {
            prodRefs.current.seal_m = el;
          }}
          id="seal_m"
          className="sw-layer"
          style={{
            zIndex: 11,
            backgroundImage: `url(${ASSETS.seal_m})`,
            backgroundSize: 'contain',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />

        {/* Corner Marigold Canvases */}
        <canvas ref={flLeftCanvasRef} id="fl_l" className="sw-layer" style={{ zIndex: 12 }} />
        <canvas ref={flRightCanvasRef} id="fl_r" className="sw-layer" style={{ zIndex: 12 }} />
      </main>

      {/* Scroll Cue (State 0) */}
      <div
        ref={hintRef}
        style={{
          position: 'fixed',
          bottom: '22px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 30,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '4px',
          color: '#fff8f0',
          textShadow: '0 1px 10px rgba(90, 46, 31, 0.45)',
          fontSize: '11px',
          letterSpacing: '0.16em',
          pointerEvents: 'none',
        }}
      >
        <span>SCROLL</span>
        <ArrowDown
          size={14}
          style={{
            animation: reducedMotion ? 'none' : 'swPulse 2.2s ease-in-out infinite',
          }}
        />
      </div>

      {/* State 7 CTA bridging directly into the 5-Bar Shop & Botanicals */}
      <div
        style={{
          position: 'fixed',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 30,
          display: 'flex',
          gap: '10px',
          opacity: isCollectionView ? 1 : 0,
          pointerEvents: isCollectionView ? 'auto' : 'none',
          transition: 'opacity 400ms ease',
        }}
      >
        <button
          type="button"
          onClick={() => navigate('/shop')}
          style={{
            background: 'rgba(90, 46, 31, 0.94)',
            color: '#fff8f0',
            border: '1px solid rgba(255, 248, 240, 0.22)',
            borderRadius: '999px',
            padding: '10px 22px',
            fontSize: '11px',
            letterSpacing: '0.14em',
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            fontFamily: "'Marcellus', Georgia, serif",
            boxShadow: '0 8px 24px rgba(90, 46, 31, 0.22)',
          }}
        >
          <Sparkles size={13} />
          SHOP ALL 5 BARS
          <ArrowRight size={13} />
        </button>
      </div>

      {/* Minimal 8-State Chapter Rail */}
      <aside
        aria-label="Story chapters"
        style={{
          position: 'fixed',
          right: '18px',
          top: '50%',
          transform: 'translateY(-50%)',
          zIndex: 35,
          display: 'flex',
          flexDirection: 'column',
          gap: '10px',
          alignItems: 'center',
        }}
      >
        {CHAPTERS.map((ch) => {
          const active = activeChapter === ch.index;
          return (
            <button
              key={ch.index}
              type="button"
              title={`${String(ch.index + 1).padStart(2, '0')} · ${ch.title}`}
              aria-label={`Jump to ${ch.title}`}
              aria-current={active ? 'step' : undefined}
              onClick={() => jumpToState(ch.index)}
              style={{
                width: active ? '8px' : '6px',
                height: active ? '22px' : '6px',
                borderRadius: '999px',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                background: active ? '#5a2e1f' : 'rgba(90, 46, 31, 0.28)',
                transition: 'all 260ms cubic-bezier(0,0,0.58,1)',
              }}
            />
          );
        })}
      </aside>
    </>
  );
}
