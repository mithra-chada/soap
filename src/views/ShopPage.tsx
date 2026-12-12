'use client';

import { useState } from 'react';
import { Minus, Plus } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { EditorialFooter } from '../components/EditorialFooter';
import { useBag } from '../context/BagContext';
import { SOAP_CATALOG } from '../data/catalog';

const CATEGORIES = [
  'All',
  'Glow & Radiance',
  'Calming & Dry',
  'Clarifying',
  'Evening Ritual',
] as const;

export function ShopPage() {
  const router = useRouter();
  const { cart, updateCart } = useBag();
  const [shopCategory, setShopCategory] = useState<string>('All');

  const filteredSoaps =
    shopCategory === 'All'
      ? SOAP_CATALOG
      : SOAP_CATALOG.filter((s) => s.category === shopCategory);

  return (
    <div style={{ paddingTop: '112px' }}>
      <section
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 64px)',
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 40px' }}>
          <div style={{ fontSize: '12px', letterSpacing: '0.18em', color: '#c8653f' }}>
            COLD-PROCESS COLLECTION · FIVE INDIAN BARS
          </div>
          <h1
            style={{
              fontSize: 'clamp(36px, 5.5vw, 62px)',
              fontWeight: 400,
              lineHeight: 1.05,
              margin: '12px 0 16px',
              color: '#5a2e1f',
            }}
          >
            Earth, Roots &amp; Clays — Poured by Hand
          </h1>
          <p style={{ fontSize: '15px', lineHeight: 1.65, opacity: 0.82, margin: 0 }}>
            Every bar is crafted exclusively with time-honoured Indian botanicals—turmeric, Mysore
            sandalwood, Kashmiri saffron, neem, Multani mitti, and forest loban resins—cured for
            42 days.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '10px',
            marginBottom: '42px',
          }}
        >
          {CATEGORIES.map((cat) => {
            const active = shopCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setShopCategory(cat)}
                style={{
                  padding: '9px 18px',
                  borderRadius: '999px',
                  border: active ? '1px solid #5a2e1f' : '1px solid rgba(90, 46, 31, 0.2)',
                  background: active ? '#5a2e1f' : 'transparent',
                  color: active ? '#fff8f0' : '#5a2e1f',
                  fontSize: '12px',
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                  fontFamily: "'Marcellus', Georgia, serif",
                  transition: 'all 200ms ease',
                }}
              >
                {cat.toUpperCase()}
              </button>
            );
          })}
        </div>

        {/* 5-Bar Responsive Product Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '26px',
          }}
        >
          {filteredSoaps.map((bar) => {
            const qty = cart[bar.id] || 0;
            return (
              <article
                key={bar.id}
                className="sw-card"
                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => router.push(`/product/${bar.id}`)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      router.push(`/product/${bar.id}`);
                    }
                  }}
                  style={{
                    background: 'linear-gradient(180deg, #f8e2d1 0%, #f4d2bb 100%)',
                    height: '260px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '24px',
                    position: 'relative',
                    cursor: 'pointer',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '14px',
                      left: '16px',
                      fontSize: '11px',
                      letterSpacing: '0.14em',
                      color: '#5a2e1f',
                      opacity: 0.72,
                    }}
                  >
                    {bar.number}
                  </span>
                  <span
                    style={{
                      position: 'absolute',
                      top: '14px',
                      right: '16px',
                      fontSize: '10.5px',
                      letterSpacing: '0.1em',
                      background: 'rgba(255, 248, 240, 0.85)',
                      padding: '4px 10px',
                      borderRadius: '999px',
                      color: '#c8653f',
                    }}
                  >
                    {bar.category}
                  </span>
                  <img
                    src={bar.image}
                    alt={bar.name}
                    style={{
                      maxHeight: '200px',
                      maxWidth: '80%',
                      objectFit: 'contain',
                      filter: 'drop-shadow(0 12px 18px rgba(90, 46, 31, 0.14))',
                    }}
                  />
                </div>

                <div style={{ padding: '22px', display: 'flex', flexDirection: 'column', flex: 1 }}>
                  <div style={{ fontSize: '11px', letterSpacing: '0.12em', color: '#c8653f' }}>
                    {bar.subtitle.toUpperCase()}
                  </div>
                  <h2
                    onClick={() => router.push(`/product/${bar.id}`)}
                    style={{
                      fontSize: '22px',
                      fontWeight: 400,
                      margin: '6px 0 8px',
                      cursor: 'pointer',
                    }}
                  >
                    {bar.name}
                  </h2>
                  <p
                    style={{
                      fontSize: '13px',
                      lineHeight: 1.55,
                      opacity: 0.78,
                      margin: '0 0 14px',
                      flex: 1,
                    }}
                  >
                    {bar.notes}
                  </p>

                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingTop: '14px',
                      borderTop: '1px solid rgba(90, 46, 31, 0.08)',
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '19px' }}>₹{bar.price}</span>
                      <span style={{ fontSize: '12px', opacity: 0.6, marginLeft: '6px' }}>
                        / {bar.weight}
                      </span>
                    </div>

                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <button
                        type="button"
                        onClick={() => router.push(`/product/${bar.id}`)}
                        style={{
                          background: 'transparent',
                          border: '1px solid rgba(90, 46, 31, 0.24)',
                          borderRadius: '999px',
                          padding: '7px 12px',
                          fontSize: '11px',
                          letterSpacing: '0.1em',
                          color: '#5a2e1f',
                          cursor: 'pointer',
                          fontFamily: "'Marcellus', Georgia, serif",
                        }}
                      >
                        DETAILS
                      </button>

                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => updateCart(bar.id, 1)}
                          style={{
                            background: '#5a2e1f',
                            color: '#fff8f0',
                            border: 'none',
                            borderRadius: '999px',
                            padding: '8px 15px',
                            fontSize: '11px',
                            letterSpacing: '0.1em',
                            cursor: 'pointer',
                            fontFamily: "'Marcellus', Georgia, serif",
                          }}
                        >
                          ADD
                        </button>
                      ) : (
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '8px',
                            background: '#fbeee3',
                            borderRadius: '999px',
                            padding: '4px 10px',
                            border: '1px solid rgba(90, 46, 31, 0.18)',
                          }}
                        >
                          <button
                            type="button"
                            aria-label={`Decrease ${bar.name}`}
                            onClick={() => updateCart(bar.id, -1)}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: '#5a2e1f',
                              cursor: 'pointer',
                              padding: '2px',
                              display: 'flex',
                            }}
                          >
                            <Minus size={13} />
                          </button>
                          <span style={{ fontSize: '13px', minWidth: '14px', textAlign: 'center' }}>
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase ${bar.name}`}
                            onClick={() => updateCart(bar.id, 1)}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: '#5a2e1f',
                              cursor: 'pointer',
                              padding: '2px',
                              display: 'flex',
                            }}
                          >
                            <Plus size={13} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <EditorialFooter />
    </div>
  );
}
