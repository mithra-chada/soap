'use client';

import { MapPin } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { ASSETS } from '../assets';
import { EditorialFooter } from '../components/EditorialFooter';
import { SOAP_CATALOG } from '../data/catalog';
import { INGREDIENT_META } from '../data/ingredients';

export function BotanicalsPage() {
  const router = useRouter();

  return (
    <div style={{ paddingTop: '112px' }}>
      <section
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 64px)',
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 52px' }}>
          <div style={{ fontSize: '12px', letterSpacing: '0.18em', color: '#c8653f' }}>
            INGREDIENT ATLAS · SOURCED ACROSS INDIA
          </div>
          <h1
            style={{
              fontSize: 'clamp(36px, 5.5vw, 60px)',
              fontWeight: 400,
              margin: '12px 0 16px',
              lineHeight: 1.06,
            }}
          >
            Six Familiar Indian Botanicals
          </h1>
          <p style={{ fontSize: '15px', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>
            No unfamiliar imported extracts—every root, leaf, clay, and tree resin in Saffronwood
            comes straight from Indian soil and centuries of household bathing wisdom.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
            gap: '28px',
          }}
        >
          {INGREDIENT_META.map((ing) => (
            <article
              key={ing.id}
              className="sw-card"
              style={{ padding: '26px', display: 'flex', flexDirection: 'column', gap: '16px' }}
            >
              <div
                style={{
                  height: '190px',
                  background: '#fbeee3',
                  borderRadius: '14px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '18px',
                }}
              >
                <img
                  src={ASSETS[ing.id]}
                  alt={ing.label}
                  style={{ maxHeight: '155px', maxWidth: '85%', objectFit: 'contain' }}
                />
              </div>

              <div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: '8px',
                  }}
                >
                  <h2 style={{ fontSize: '23px', fontWeight: 400, margin: 0 }}>{ing.label}</h2>
                  <span style={{ fontSize: '13px', color: '#c8653f' }}>{ing.hindi}</span>
                </div>

                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '5px',
                    fontSize: '12px',
                    opacity: 0.72,
                    marginTop: '6px',
                  }}
                >
                  <MapPin size={12} />
                  {ing.origin} · {ing.harvest}
                </div>

                <p style={{ fontSize: '14px', lineHeight: 1.6, margin: '12px 0 8px' }}>
                  {ing.detail}
                </p>
                <p style={{ fontSize: '13px', lineHeight: 1.5, color: '#c8653f', margin: 0 }}>
                  {ing.benefit}
                </p>
              </div>

              <div
                style={{
                  marginTop: 'auto',
                  paddingTop: '14px',
                  borderTop: '1px solid rgba(90, 46, 31, 0.08)',
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  alignItems: 'center',
                }}
              >
                <span style={{ fontSize: '11px', letterSpacing: '0.1em', opacity: 0.65 }}>
                  FOUND IN:
                </span>
                {ing.usedIn.map((barId) => {
                  const bar = SOAP_CATALOG.find((b) => b.id === barId);
                  if (!bar) return null;
                  return (
                    <button
                      key={barId}
                      type="button"
                      onClick={() => router.push(`/product/${barId}`)}
                      style={{
                        background: '#f4d2bb',
                        border: 'none',
                        borderRadius: '999px',
                        padding: '4px 11px',
                        fontSize: '11.5px',
                        color: '#5a2e1f',
                        cursor: 'pointer',
                        fontFamily: "'Marcellus', Georgia, serif",
                      }}
                    >
                      {bar.name}
                    </button>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      </section>

      <EditorialFooter />
    </div>
  );
}
