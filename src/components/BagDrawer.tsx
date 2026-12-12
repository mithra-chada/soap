'use client';

import { Check, Minus, Plus, ShoppingBag, X } from 'lucide-react';
import { useBag } from '../context/BagContext';
import { SOAP_CATALOG } from '../data/catalog';
import { clamp } from '../utils/math';

export function BagDrawer() {
  const {
    cart,
    drawerOpen,
    setDrawerOpen,
    orderPlaced,
    setOrderPlaced,
    totalItems,
    cartSubtotal,
    freeShipRemaining,
    updateCart,
  } = useBag();

  if (!drawerOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Saffronwood Apothecary Bag"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        justifyContent: 'flex-end',
        background: 'rgba(90, 46, 31, 0.32)',
        backdropFilter: 'blur(4px)',
      }}
      onClick={() => setDrawerOpen(false)}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          width: 'min(440px, 100vw)',
          height: '100%',
          background: '#fbeee3',
          color: '#5a2e1f',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: '-12px 0 40px rgba(90, 46, 31, 0.2)',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '22px 26px 16px',
            borderBottom: '1px solid rgba(90, 46, 31, 0.12)',
          }}
        >
          <div>
            <div style={{ fontSize: '11px', letterSpacing: '0.14em', color: '#c8653f' }}>
              SMALL-BATCH APOTHECARY
            </div>
            <div style={{ fontSize: '23px', marginTop: '2px' }}>
              Your Bag ({totalItems})
            </div>
          </div>
          <button
            type="button"
            aria-label="Close bag"
            onClick={() => setDrawerOpen(false)}
            style={{
              background: 'transparent',
              border: '1px solid rgba(90, 46, 31, 0.2)',
              borderRadius: '999px',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#5a2e1f',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Free Pan-India Shipping Progress */}
        <div style={{ padding: '12px 26px', background: '#f8e2d1', fontSize: '12.5px' }}>
          {freeShipRemaining > 0 ? (
            <span>Add ₹{freeShipRemaining} more for complimentary Pan-India shipping.</span>
          ) : (
            <span style={{ color: '#5a2e1f' }}>
              Complimentary Pan-India linen-wrapped shipping unlocked.
            </span>
          )}
          <div
            style={{
              height: '4px',
              background: 'rgba(90, 46, 31, 0.14)',
              borderRadius: '999px',
              marginTop: '7px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${clamp((cartSubtotal / 999) * 100, 0, 100)}%`,
                background: '#c8653f',
                transition: 'width 300ms ease',
              }}
            />
          </div>
        </div>

        {/* Bag Items */}
        <div style={{ padding: '20px 26px', flex: 1, overflowY: 'auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
            {SOAP_CATALOG.map((bar) => {
              const qty = cart[bar.id] || 0;
              return (
                <div
                  key={bar.id}
                  style={{
                    background: '#fff8f0',
                    borderRadius: '14px',
                    padding: '14px',
                    border: '1px solid rgba(90, 46, 31, 0.1)',
                    display: 'flex',
                    gap: '14px',
                    alignItems: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '62px',
                      height: '76px',
                      borderRadius: '10px',
                      background: '#f4d2bb',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      padding: '6px',
                    }}
                  >
                    <img
                      src={bar.image}
                      alt={bar.name}
                      style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                    />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '15px' }}>{bar.name}</div>
                    <div style={{ fontSize: '12px', opacity: 0.7, marginTop: '2px' }}>
                      {bar.weight} · ₹{bar.price}
                    </div>
                    <div
                      style={{
                        marginTop: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      {qty === 0 ? (
                        <button
                          type="button"
                          onClick={() => updateCart(bar.id, 1)}
                          style={{
                            background: '#5a2e1f',
                            color: '#fff8f0',
                            border: 'none',
                            borderRadius: '999px',
                            padding: '5px 12px',
                            fontSize: '10.5px',
                            letterSpacing: '0.1em',
                            cursor: 'pointer',
                            fontFamily: "'Marcellus', Georgia, serif",
                          }}
                        >
                          ADD BAR
                        </button>
                      ) : (
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '10px',
                            background: '#fbeee3',
                            borderRadius: '999px',
                            padding: '3px 10px',
                            border: '1px solid rgba(90, 46, 31, 0.16)',
                          }}
                        >
                          <button
                            type="button"
                            aria-label={`Remove one ${bar.name}`}
                            onClick={() => updateCart(bar.id, -1)}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: '#5a2e1f',
                              cursor: 'pointer',
                              display: 'flex',
                              padding: '2px',
                            }}
                          >
                            <Minus size={12} />
                          </button>
                          <span style={{ fontSize: '13px', minWidth: '14px', textAlign: 'center' }}>
                            {qty}
                          </span>
                          <button
                            type="button"
                            aria-label={`Add one ${bar.name}`}
                            onClick={() => updateCart(bar.id, 1)}
                            style={{
                              background: 'transparent',
                              border: 'none',
                              color: '#5a2e1f',
                              cursor: 'pointer',
                              display: 'flex',
                              padding: '2px',
                            }}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      )}
                      {qty > 0 && (
                        <span style={{ fontSize: '14px', color: '#c8653f' }}>
                          ₹{qty * bar.price}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bag Footer */}
        <div
          style={{
            padding: '18px 26px 24px',
            borderTop: '1px solid rgba(90, 46, 31, 0.12)',
            background: '#f8e2d1',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '12px',
              fontSize: '16px',
            }}
          >
            <span>Subtotal</span>
            <span>₹{cartSubtotal}</span>
          </div>
          {orderPlaced ? (
            <div
              style={{
                background: '#5a2e1f',
                color: '#fff8f0',
                borderRadius: '10px',
                padding: '12px 16px',
                fontSize: '13px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
              }}
            >
              <Check size={16} />
              Batch reserved — hand-wrapped in unbleached khadi linen.
            </div>
          ) : (
            <button
              type="button"
              disabled={totalItems === 0}
              onClick={() => setOrderPlaced(true)}
              style={{
                width: '100%',
                background: totalItems === 0 ? 'rgba(90, 46, 31, 0.3)' : '#5a2e1f',
                color: '#fff8f0',
                border: 'none',
                borderRadius: '10px',
                padding: '12px 18px',
                fontSize: '12px',
                letterSpacing: '0.14em',
                cursor: totalItems === 0 ? 'not-allowed' : 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                fontFamily: "'Marcellus', Georgia, serif",
              }}
            >
              <ShoppingBag size={14} />
              RESERVE SMALL-BATCH ORDER
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
