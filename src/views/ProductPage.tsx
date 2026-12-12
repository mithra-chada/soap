'use client';

import { ArrowLeft, ShoppingBag } from 'lucide-react';
import { useParams, useRouter } from 'next/navigation';
import { EditorialFooter } from '../components/EditorialFooter';
import { useBag } from '../context/BagContext';
import { SOAP_CATALOG } from '../data/catalog';

export function ProductPage() {
  const params = useParams<{ productId: string }>();
  const router = useRouter();
  const { updateCart, setDrawerOpen } = useBag();

  const activeProduct =
    SOAP_CATALOG.find((s) => s.id === params?.productId) || SOAP_CATALOG[1];

  return (
    <div style={{ paddingTop: '108px' }}>
      <section
        style={{
          maxWidth: '1160px',
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 64px)',
        }}
      >
        <button
          type="button"
          onClick={() => router.push('/shop')}
          style={{
            background: 'transparent',
            border: 'none',
            padding: 0,
            marginBottom: '28px',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: '#c8653f',
            fontSize: '12px',
            letterSpacing: '0.14em',
            cursor: 'pointer',
            fontFamily: "'Marcellus', Georgia, serif",
          }}
        >
          <ArrowLeft size={14} />
          BACK TO ALL FIVE BARS
        </button>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(310px, 1fr))',
            gap: '48px',
            alignItems: 'center',
          }}
        >
          {/* Product Showcase Panel */}
          <div
            style={{
              background: 'linear-gradient(180deg, #f8e2d1 0%, #e9a17c 100%)',
              borderRadius: '26px',
              padding: '48px 32px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '440px',
              position: 'relative',
            }}
          >
            <span
              style={{
                position: 'absolute',
                top: '20px',
                left: '24px',
                fontSize: '12px',
                letterSpacing: '0.16em',
                color: '#5a2e1f',
              }}
            >
              {activeProduct.number} · {activeProduct.cure.toUpperCase()}
            </span>
            <img
              src={activeProduct.image}
              alt={activeProduct.name}
              style={{
                maxHeight: '320px',
                maxWidth: '80%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 24px 32px rgba(90, 46, 31, 0.24))',
              }}
            />
          </div>

          {/* Product Details */}
          <div>
            <div style={{ fontSize: '12px', letterSpacing: '0.16em', color: '#c8653f' }}>
              {activeProduct.subtitle.toUpperCase()}
            </div>
            <h1
              style={{
                fontSize: 'clamp(34px, 4.5vw, 50px)',
                fontWeight: 400,
                margin: '8px 0 12px',
                lineHeight: 1.08,
              }}
            >
              {activeProduct.name}
            </h1>
            <div style={{ fontSize: '24px', marginBottom: '20px' }}>
              ₹{activeProduct.price}{' '}
              <span style={{ fontSize: '13px', opacity: 0.65 }}>
                · {activeProduct.weight} · Inclusive of taxes
              </span>
            </div>

            <p style={{ fontSize: '15.5px', lineHeight: 1.7, opacity: 0.86, margin: '0 0 24px' }}>
              {activeProduct.description}
            </p>

            {/* Sensory Profile */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '14px',
                background: '#fff8f0',
                borderRadius: '16px',
                padding: '18px 20px',
                border: '1px solid rgba(90, 46, 31, 0.1)',
                marginBottom: '24px',
              }}
            >
              <div>
                <div style={{ fontSize: '10.5px', letterSpacing: '0.14em', color: '#c8653f' }}>
                  SKIN TYPE
                </div>
                <div style={{ fontSize: '13.5px', marginTop: '4px' }}>{activeProduct.skinType}</div>
              </div>
              <div>
                <div style={{ fontSize: '10.5px', letterSpacing: '0.14em', color: '#c8653f' }}>
                  AROMA NOTE
                </div>
                <div style={{ fontSize: '13.5px', marginTop: '4px' }}>{activeProduct.aroma}</div>
              </div>
              <div>
                <div style={{ fontSize: '10.5px', letterSpacing: '0.14em', color: '#c8653f' }}>
                  CREAMY LATHER
                </div>
                <div style={{ display: 'flex', gap: '5px', marginTop: '6px' }}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      style={{
                        width: '16px',
                        height: '5px',
                        borderRadius: '99px',
                        background:
                          n <= activeProduct.lather ? '#c8653f' : 'rgba(90,46,31,0.16)',
                      }}
                    />
                  ))}
                </div>
              </div>
              <div>
                <div style={{ fontSize: '10.5px', letterSpacing: '0.14em', color: '#c8653f' }}>
                  GENTLE EXFOLIATION
                </div>
                <div style={{ display: 'flex', gap: '5px', marginTop: '6px' }}>
                  {[1, 2, 3, 4, 5].map((n) => (
                    <span
                      key={n}
                      style={{
                        width: '16px',
                        height: '5px',
                        borderRadius: '99px',
                        background:
                          n <= activeProduct.exfoliation ? '#c8653f' : 'rgba(90,46,31,0.16)',
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Add to Bag CTA */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '28px' }}>
              <button
                type="button"
                onClick={() => {
                  updateCart(activeProduct.id, 1);
                  setDrawerOpen(true);
                }}
                style={{
                  flex: 1,
                  minWidth: '210px',
                  background: '#5a2e1f',
                  color: '#fff8f0',
                  border: 'none',
                  borderRadius: '999px',
                  padding: '14px 26px',
                  fontSize: '12px',
                  letterSpacing: '0.14em',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '10px',
                  fontFamily: "'Marcellus', Georgia, serif",
                }}
              >
                <ShoppingBag size={15} />
                ADD TO APOTHECARY BAG · ₹{activeProduct.price}
              </button>
            </div>

            {/* Full Indian Ingredients List */}
            <div style={{ borderTop: '1px solid rgba(90, 46, 31, 0.12)', paddingTop: '20px' }}>
              <div
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.14em',
                  color: '#c8653f',
                  marginBottom: '10px',
                }}
              >
                WHOLE INDIAN BOTANICAL INGREDIENTS
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
                {activeProduct.ingredients.map((ing) => (
                  <span
                    key={ing}
                    style={{
                      fontSize: '12.5px',
                      background: '#f4d2bb',
                      padding: '5px 12px',
                      borderRadius: '999px',
                    }}
                  >
                    {ing}
                  </span>
                ))}
              </div>
              <div
                style={{
                  fontSize: '11px',
                  letterSpacing: '0.14em',
                  color: '#c8653f',
                  marginBottom: '6px',
                }}
              >
                BATHING RITUAL
              </div>
              <p style={{ fontSize: '13.5px', lineHeight: 1.6, opacity: 0.82, margin: 0 }}>
                {activeProduct.ritual}
              </p>
            </div>
          </div>
        </div>

        {/* Explore the Other Bars */}
        <div style={{ marginTop: '72px' }}>
          <h2 style={{ fontSize: '26px', fontWeight: 400, marginBottom: '22px' }}>
            More From the Five-Bar Collection
          </h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
              gap: '18px',
            }}
          >
            {SOAP_CATALOG.filter((s) => s.id !== activeProduct.id).map((bar) => (
              <button
                key={bar.id}
                type="button"
                onClick={() => router.push(`/product/${bar.id}`)}
                className="sw-card"
                style={{
                  padding: '18px',
                  textAlign: 'left',
                  cursor: 'pointer',
                  fontFamily: "'Marcellus', Georgia, serif",
                  color: '#5a2e1f',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                }}
              >
                <img
                  src={bar.image}
                  alt={bar.name}
                  style={{ height: '120px', objectFit: 'contain', marginBottom: '12px' }}
                />
                <div style={{ fontSize: '16px', textAlign: 'center' }}>{bar.name}</div>
                <div style={{ fontSize: '13px', color: '#c8653f', marginTop: '4px' }}>
                  ₹{bar.price}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <EditorialFooter />
    </div>
  );
}
