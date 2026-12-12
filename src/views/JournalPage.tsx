'use client';

import { useState } from 'react';
import { Check, Send } from 'lucide-react';
import { EditorialFooter } from '../components/EditorialFooter';
import { JOURNAL_ENTRIES, STOCKISTS } from '../data/editorial';

interface ContactFormState {
  name: string;
  email: string;
  city: string;
  message: string;
}

export function JournalPage() {
  const [openJournalId, setOpenJournalId] = useState<string | null>('j1');
  const [contactForm, setContactForm] = useState<ContactFormState>({
    name: '',
    email: '',
    city: '',
    message: '',
  });
  const [contactSent, setContactSent] = useState(false);

  return (
    <div style={{ paddingTop: '112px' }}>
      <section
        style={{
          maxWidth: '1140px',
          margin: '0 auto',
          padding: '0 clamp(20px, 5vw, 64px)',
        }}
      >
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 48px' }}>
          <div style={{ fontSize: '12px', letterSpacing: '0.18em', color: '#c8653f' }}>
            NOTES FROM THE APOTHECARY
          </div>
          <h1
            style={{
              fontSize: 'clamp(36px, 5vw, 56px)',
              fontWeight: 400,
              margin: '12px 0 14px',
              lineHeight: 1.08,
            }}
          >
            Ritual Journal &amp; Indian Stockists
          </h1>
        </div>

        {/* Expandable Journal Essays */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: '68px' }}>
          {JOURNAL_ENTRIES.map((entry) => {
            const isOpen = openJournalId === entry.id;
            return (
              <article
                key={entry.id}
                style={{
                  background: '#fff8f0',
                  border: '1px solid rgba(90, 46, 31, 0.1)',
                  borderRadius: '18px',
                  padding: '24px 28px',
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpenJournalId(isOpen ? null : entry.id)}
                  style={{
                    width: '100%',
                    background: 'transparent',
                    border: 'none',
                    padding: 0,
                    textAlign: 'left',
                    cursor: 'pointer',
                    color: '#5a2e1f',
                    fontFamily: "'Marcellus', Georgia, serif",
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '16px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '11px', letterSpacing: '0.14em', color: '#c8653f' }}>
                      {entry.tag} · {entry.readTime.toUpperCase()}
                    </div>
                    <h2
                      style={{
                        fontSize: 'clamp(20px, 2.6vw, 26px)',
                        fontWeight: 400,
                        margin: '6px 0 0',
                      }}
                    >
                      {entry.title}
                    </h2>
                  </div>
                  <span style={{ fontSize: '22px', color: '#c8653f', flexShrink: 0 }}>
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
                <p style={{ fontSize: '14.5px', lineHeight: 1.65, opacity: 0.78, margin: '12px 0 0' }}>
                  {entry.excerpt}
                </p>
                {isOpen && (
                  <p
                    style={{
                      fontSize: '15px',
                      lineHeight: 1.75,
                      margin: '16px 0 0',
                      paddingTop: '16px',
                      borderTop: '1px solid rgba(90, 46, 31, 0.1)',
                    }}
                  >
                    {entry.content}
                  </p>
                )}
              </article>
            );
          })}
        </div>

        {/* Stockists & Contact Split */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '32px',
          }}
        >
          {/* Indian Stockists */}
          <div
            style={{
              background: '#f4d2bb',
              borderRadius: '22px',
              padding: '32px',
            }}
          >
            <div style={{ fontSize: '11px', letterSpacing: '0.16em', color: '#c8653f' }}>
              FIND US IN PERSON
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: 400, margin: '8px 0 22px' }}>
              Boutique Stockists Across India
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {STOCKISTS.map((st) => (
                <div
                  key={st.city}
                  style={{
                    paddingBottom: '14px',
                    borderBottom: '1px solid rgba(90, 46, 31, 0.12)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: '12px',
                  }}
                >
                  <div>
                    <div style={{ fontSize: '16px' }}>{st.store}</div>
                    <div style={{ fontSize: '13px', opacity: 0.75 }}>{st.address}</div>
                  </div>
                  <span style={{ fontSize: '12px', letterSpacing: '0.1em', color: '#c8653f' }}>
                    {st.city.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Contact / Wholesale Form */}
          <div
            style={{
              background: '#fff8f0',
              borderRadius: '22px',
              padding: '32px',
              border: '1px solid rgba(90, 46, 31, 0.1)',
            }}
          >
            <div style={{ fontSize: '11px', letterSpacing: '0.16em', color: '#c8653f' }}>
              WRITE TO THE STUDIO
            </div>
            <h2 style={{ fontSize: '28px', fontWeight: 400, margin: '8px 0 18px' }}>
              Custom Gifting &amp; Enquiries
            </h2>

            {contactSent ? (
              <div
                style={{
                  background: '#f4d2bb',
                  borderRadius: '14px',
                  padding: '24px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '18px' }}>
                  <Check size={18} color="#c8653f" />
                  Thank you, {contactForm.name || 'friend'}.
                </div>
                <p style={{ fontSize: '14px', lineHeight: 1.6, margin: 0, opacity: 0.85 }}>
                  Your note has been received by our studio. We reply within one working day.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setContactSent(false);
                    setContactForm({ name: '', email: '', city: '', message: '' });
                  }}
                  style={{
                    alignSelf: 'flex-start',
                    marginTop: '6px',
                    background: '#5a2e1f',
                    color: '#fff8f0',
                    border: 'none',
                    borderRadius: '999px',
                    padding: '8px 16px',
                    fontSize: '11px',
                    letterSpacing: '0.12em',
                    cursor: 'pointer',
                    fontFamily: "'Marcellus', Georgia, serif",
                  }}
                >
                  SEND ANOTHER NOTE
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setContactSent(true);
                }}
                style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}
              >
                {(
                  [
                    { key: 'name', label: 'Your Name', type: 'text', placeholder: 'Ananya Rao' },
                    {
                      key: 'email',
                      label: 'Email Address',
                      type: 'email',
                      placeholder: 'ananya@example.in',
                    },
                    {
                      key: 'city',
                      label: 'City',
                      type: 'text',
                      placeholder: 'Hyderabad, Bengaluru, Mumbai...',
                    },
                  ] as const
                ).map((f) => (
                  <label
                    key={f.key}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '5px',
                      fontSize: '12px',
                      letterSpacing: '0.08em',
                    }}
                  >
                    {f.label.toUpperCase()}
                    <input
                      required={f.key !== 'city'}
                      type={f.type}
                      placeholder={f.placeholder}
                      value={contactForm[f.key]}
                      onChange={(e) =>
                        setContactForm((prev) => ({ ...prev, [f.key]: e.target.value }))
                      }
                      style={{
                        padding: '10px 14px',
                        borderRadius: '10px',
                        border: '1px solid rgba(90, 46, 31, 0.2)',
                        background: '#fbeee3',
                        color: '#5a2e1f',
                        fontFamily: "'Marcellus', Georgia, serif",
                        fontSize: '14px',
                      }}
                    />
                  </label>
                ))}
                <label
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '5px',
                    fontSize: '12px',
                    letterSpacing: '0.08em',
                  }}
                >
                  MESSAGE
                  <textarea
                    required
                    rows={3}
                    placeholder="Wedding favours, boutique stockist enquiry, or skin recommendation..."
                    value={contactForm.message}
                    onChange={(e) =>
                      setContactForm((prev) => ({ ...prev, message: e.target.value }))
                    }
                    style={{
                      padding: '10px 14px',
                      borderRadius: '10px',
                      border: '1px solid rgba(90, 46, 31, 0.2)',
                      background: '#fbeee3',
                      color: '#5a2e1f',
                      fontFamily: "'Marcellus', Georgia, serif",
                      fontSize: '14px',
                      resize: 'vertical',
                    }}
                  />
                </label>
                <button
                  type="submit"
                  style={{
                    marginTop: '6px',
                    background: '#5a2e1f',
                    color: '#fff8f0',
                    border: 'none',
                    borderRadius: '999px',
                    padding: '12px 22px',
                    fontSize: '12px',
                    letterSpacing: '0.14em',
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '8px',
                    fontFamily: "'Marcellus', Georgia, serif",
                  }}
                >
                  <Send size={13} />
                  SEND MESSAGE
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <EditorialFooter />
    </div>
  );
}
