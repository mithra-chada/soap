'use client';

import { ArrowRight, Clock, Droplets, Leaf, Sparkles } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { EditorialFooter } from '../components/EditorialFooter';
import { CRAFT_STEPS } from '../data/editorial';

const CRAFT_METRICS = [
  { icon: Clock, stat: '42 Days', label: 'Cedarwood Rack Cure' },
  { icon: Droplets, stat: '38°C', label: 'Cold-Process Pour' },
  { icon: Leaf, stat: '100%', label: 'Indian-Origin Botanicals' },
  { icon: Sparkles, stat: '0%', label: 'Synthetic Perfume or Palm' },
];

export function CraftPage() {
  const router = useRouter();

  return (
    <div style={{ paddingTop: '112px' }}>
      <section
        style={{
          maxWidth: '1140px',
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 64px)',
        }}
      >
        {/* Editorial Banner */}
        <div
          style={{
            background: '#e9a17c',
            color: '#5a2e1f',
            borderRadius: '26px',
            padding: 'clamp(32px, 6vw, 64px)',
            marginBottom: '52px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px',
            alignItems: 'center',
          }}
        >
          <div>
            <div style={{ fontSize: '12px', letterSpacing: '0.18em', color: '#fff8f0' }}>
              OUR CRAFT &amp; PHILOSOPHY
            </div>
            <h1
              style={{
                fontSize: 'clamp(34px, 5vw, 56px)',
                fontWeight: 400,
                margin: '12px 0 18px',
                lineHeight: 1.05,
                color: '#fff8f0',
              }}
            >
              Slow-Poured at 38°C. Never Rushed.
            </h1>
            <p
              style={{
                fontSize: '15.5px',
                lineHeight: 1.7,
                color: '#5a2e1f',
                margin: '0 0 24px',
              }}
            >
              Most commercial soaps are boiled in factories and stripped of natural glycerin.
              Saffronwood works the opposite way: cold-pressed Indian oils, whole sun-dried
              botanicals, and six patient weeks of air-curing.
            </p>
            <button
              type="button"
              onClick={() => router.push('/?state=3')}
              style={{
                background: '#5a2e1f',
                color: '#fff8f0',
                border: 'none',
                borderRadius: '999px',
                padding: '12px 22px',
                fontSize: '11.5px',
                letterSpacing: '0.14em',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                fontFamily: "'Marcellus', Georgia, serif",
              }}
            >
              WATCH THE POUR TRANSITION
              <ArrowRight size={14} />
            </button>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '14px',
            }}
          >
            {CRAFT_METRICS.map(({ icon: Icon, stat, label }) => (
              <div
                key={label}
                style={{
                  background: 'rgba(255, 248, 240, 0.88)',
                  borderRadius: '16px',
                  padding: '20px',
                }}
              >
                <Icon size={18} color="#c8653f" />
                <div style={{ fontSize: '26px', marginTop: '10px' }}>{stat}</div>
                <div style={{ fontSize: '12px', opacity: 0.78, marginTop: '2px' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* 4-Step Cold Process Timeline */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '22px',
          }}
        >
          {CRAFT_STEPS.map((st) => (
            <div key={st.step} className="sw-card" style={{ padding: '26px' }}>
              <div style={{ fontSize: '34px', color: '#c8653f', lineHeight: 1 }}>{st.step}</div>
              <h2 style={{ fontSize: '20px', fontWeight: 400, margin: '14px 0 4px' }}>
                {st.title}
              </h2>
              <div
                style={{
                  fontSize: '12px',
                  letterSpacing: '0.08em',
                  color: '#c8653f',
                  marginBottom: '12px',
                }}
              >
                {st.subtitle}
              </div>
              <p style={{ fontSize: '13.5px', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>
                {st.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <EditorialFooter />
    </div>
  );
}
