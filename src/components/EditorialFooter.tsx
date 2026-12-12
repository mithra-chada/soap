'use client';

import { useRouter } from 'next/navigation';

const EXPLORE_LINKS = [
  ['/', 'Interactive Story'],
  ['/shop', 'All 5 Botanical Bars'],
  ['/botanicals', 'Indian Ingredients'],
  ['/craft', 'Cold-Process Craft'],
  ['/journal', 'Journal & Stockists'],
] as const;

export function EditorialFooter() {
  const router = useRouter();

  return (
    <footer
      style={{
        background: '#5a2e1f',
        color: '#fbeee3',
        padding: '64px clamp(20px, 6vw, 84px) 44px',
        marginTop: '72px',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: '40px',
          paddingBottom: '44px',
          borderBottom: '1px solid rgba(251, 238, 227, 0.16)',
        }}
      >
        <div>
          <div style={{ fontSize: '28px', letterSpacing: '0.02em' }}>Saffronwood</div>
          <p
            style={{
              fontSize: '13.5px',
              lineHeight: 1.65,
              opacity: 0.78,
              marginTop: '12px',
              maxWidth: '280px',
            }}
          >
            Small-batch cold-process Indian botanical soaps poured at 38°C and cured for 42 days on
            cedarwood racks.
          </p>
        </div>

        <div>
          <div
            style={{
              fontSize: '11px',
              letterSpacing: '0.16em',
              color: '#e9a17c',
              marginBottom: '14px',
            }}
          >
            EXPLORE
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '10px',
              alignItems: 'flex-start',
            }}
          >
            {EXPLORE_LINKS.map(([path, text]) => (
              <button
                key={path}
                type="button"
                onClick={() => router.push(path)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  padding: 0,
                  color: '#fbeee3',
                  opacity: 0.85,
                  fontSize: '14px',
                  cursor: 'pointer',
                  fontFamily: "'Marcellus', Georgia, serif",
                }}
              >
                {text}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div
            style={{
              fontSize: '11px',
              letterSpacing: '0.16em',
              color: '#e9a17c',
              marginBottom: '14px',
            }}
          >
            OUR STANDARDS
          </div>
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              fontSize: '13.5px',
              opacity: 0.8,
            }}
          >
            <li>100% Indian-origin roots, clays &amp; resins</li>
            <li>Zero synthetic perfume or palm oil</li>
            <li>Unbleached linen &amp; wax-seal wrap</li>
            <li>Pan-India shipping · Free above ₹999</li>
          </ul>
        </div>
      </div>

      <div
        style={{
          maxWidth: '1240px',
          margin: '24px auto 0',
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: '12px',
          fontSize: '12px',
          opacity: 0.65,
          letterSpacing: '0.06em',
        }}
      >
        <span>© {new Date().getFullYear()} SAFFRONWOOD APOTHECARY INDIA</span>
        <span>EARTH · ROOTS · COLD-POURED</span>
      </div>
    </footer>
  );
}
