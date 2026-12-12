import { useLocation, useNavigate } from 'react-router-dom';
import { useBag } from '../context/BagContext';
import type { NavStyle } from '../types';

interface HeaderProps {
  navRef: React.RefObject<HTMLElement | null>;
  navStyle: NavStyle;
  ready: boolean;
  reducedMotion: boolean;
  onStoryJump?: (state: number) => void;
}

const NAV_ITEMS = [
  { id: 'story', path: '/', label: 'STORY' },
  { id: 'shop', path: '/shop', label: 'SHOP' },
  { id: 'botanicals', path: '/botanicals', label: 'BOTANICALS' },
  { id: 'craft', path: '/craft', label: 'CRAFT' },
  { id: 'journal', path: '/journal', label: 'JOURNAL' },
] as const;

export function Header({
  navRef,
  navStyle,
  ready,
  reducedMotion,
  onStoryJump,
}: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems, setDrawerOpen } = useBag();

  const isStory = location.pathname === '/';

  return (
    <header
      ref={navRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 45,
        display: 'flex',
        flexWrap: navStyle.wrap ? 'wrap' : 'nowrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        rowGap: navStyle.wrap ? '6px' : 0,
        paddingLeft: `${navStyle.padX}px`,
        paddingRight: `${navStyle.padX}px`,
        paddingTop: `${navStyle.padTop}px`,
        paddingBottom: isStory ? '10px' : '14px',
        background: isStory ? 'transparent' : 'rgba(251, 238, 227, 0.9)',
        backdropFilter: isStory ? 'none' : 'blur(10px)',
        borderBottom: isStory ? 'none' : '1px solid rgba(90, 46, 31, 0.08)',
        opacity: ready ? 1 : 0,
        transform: ready ? 'translateY(0)' : 'translateY(-10px)',
        transition: reducedMotion
          ? 'none'
          : 'opacity 1000ms cubic-bezier(0,0,0.58,1), transform 1000ms cubic-bezier(0,0,0.58,1), background 300ms ease',
      }}
    >
      <button
        type="button"
        className="sw-nav-btn"
        onClick={() => {
          if (isStory && onStoryJump) onStoryJump(0);
          else navigate('/');
        }}
        style={{
          fontSize: `${navStyle.brandSize}px`,
          minHeight: '30px',
          letterSpacing: '0.01em',
          width: navStyle.wrap ? '100%' : 'auto',
          textAlign: 'left',
        }}
      >
        Saffronwood
      </button>

      <nav
        aria-label="Primary"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: navStyle.wrap ? 'space-between' : 'flex-end',
          width: navStyle.wrap ? '100%' : 'auto',
          gap: `${navStyle.linkGap}px`,
          flexWrap: 'wrap',
        }}
      >
        {NAV_ITEMS.map((item) => {
          const isActive =
            location.pathname === item.path ||
            (location.pathname.startsWith('/product') && item.id === 'shop');
          return (
            <button
              key={item.id}
              type="button"
              className={`sw-nav-btn ${isActive ? 'sw-nav-active' : ''}`}
              onClick={() => {
                if (item.id === 'story' && isStory && onStoryJump) onStoryJump(0);
                else navigate(item.path);
              }}
              style={{
                fontSize: `${navStyle.linkSize}px`,
                letterSpacing: '0.08em',
                minHeight: '28px',
              }}
            >
              {item.label}
            </button>
          );
        })}

        <button
          type="button"
          className="sw-nav-btn"
          onClick={() => setDrawerOpen(true)}
          style={{
            fontSize: `${navStyle.linkSize}px`,
            letterSpacing: '0.08em',
            minHeight: '28px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            color: '#c8653f',
          }}
        >
          BAG{totalItems > 0 ? ` (${totalItems})` : ''}
        </button>
      </nav>
    </header>
  );
}
