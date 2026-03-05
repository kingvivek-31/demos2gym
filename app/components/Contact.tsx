'use client';
import { useState } from 'react';

export default function Contact() {
    const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
    const [sent, setSent] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSent(true);
        setTimeout(() => setSent(false), 4000);
        setForm({ name: '', phone: '', email: '', message: '' });
    };

    return (
        <section id="contact" style={{ background: 'var(--bg-main)', padding: 'clamp(4rem, 10vw, 10rem) 0' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(1rem, 5vw, 2rem)' }}>
                <div style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 8vw, 6rem)' }}>
                    <div className="section-tag" style={{ borderLeft: 'none', borderBottom: '1px solid var(--border-light)', paddingLeft: 0, paddingBottom: '0.3rem' }}>
                        Get In Touch
                    </div>
                    <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
                        CONTACT <span style={{ color: 'var(--text-main)' }}>US</span>
                    </h2>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'clamp(2rem, 5vw, 4rem)' }}>
                    {/* Left — Info */}
                    <div>
                        {/* Address */}
                        <div style={{
                            background: 'var(--bg-card)', border: '1px solid var(--border-light)',
                            padding: '2rem', marginBottom: '1.5rem',
                        }}>
                            <div style={{ display: 'flex', gap: '1rem', marginBottom: '0.5rem' }}>
                                <span style={{ fontSize: '1.5rem' }}>📍</span>
                                <div>
                                    <div className="font-display" style={{ fontSize: '1.1rem', fontWeight: 800, textTransform: 'capitalize', marginBottom: '0.5rem' }}>
                                        Our Location
                                    </div>
                                    <div style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '0.95rem' }}>
                                        Just Fitt Gym<br />
                                        3, Ashirwad Chowk<br />
                                        Manish Twin Plaza<br />
                                        Sector 11, Dwarka<br />
                                        Delhi – 110075
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Phone */}
                        <div style={{
                            background: 'var(--bg-card)', border: '1px solid var(--border-light)',
                            padding: '2rem', marginBottom: '1.5rem',
                            display: 'flex', gap: '1rem', alignItems: 'center',
                        }}>
                            <span style={{ fontSize: '1.5rem' }}>📞</span>
                            <div>
                                <div className="font-display" style={{ fontSize: '1.1rem', fontWeight: 800, textTransform: 'capitalize', marginBottom: '0.25rem' }}>
                                    Call Us
                                </div>
                                <a href="tel:+919899450419" style={{ color: 'var(--text-main)', fontSize: '1.1rem', fontWeight: 600, textDecoration: 'none' }}>
                                    +91 98994 50419
                                </a>
                            </div>
                        </div>

                        {/* Hours */}
                        <div style={{
                            background: 'var(--bg-card)', border: '1px solid var(--border-light)',
                            padding: '2rem', marginBottom: '1.5rem',
                            display: 'flex', gap: '1rem', alignItems: 'flex-start',
                        }}>
                            <span style={{ fontSize: '1.5rem' }}>🕐</span>
                            <div>
                                <div className="font-display" style={{ fontSize: '1.1rem', fontWeight: 800, textTransform: 'capitalize', marginBottom: '0.5rem' }}>
                                    Opening Hours
                                </div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.8 }}>
                                    Monday – Saturday: 5:00 AM – 10:00 PM<br />
                                    Sunday: 6:00 AM – 8:00 PM
                                </div>
                            </div>
                        </div>

                        {/* WhatsApp */}
                        <a
                            href="https://wa.me/919899450419?text=Hi%2C%20I%27d%20like%20to%20join%20Just%20Fitt%20Gym!"
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: 'flex', alignItems: 'center', gap: '0.75rem',
                                background: '#25D366', color: 'white',
                                padding: '1rem 1.75rem',
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 700, fontSize: '1.1rem', textTransform: 'capitalize',
                                letterSpacing: '0.1em', textDecoration: 'none',
                                transition: 'background 0.3s',
                                width: 'fit-content',
                            }}
                            onMouseEnter={e => (e.currentTarget.style.background = '#1ebe5d')}
                            onMouseLeave={e => (e.currentTarget.style.background = '#25D366')}
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                                <path d="M12 0C5.373 0 0 5.373 0 12c0 2.115.549 4.099 1.51 5.829L.057 23.903a.5.5 0 00.6.599l6.139-1.479A11.941 11.941 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.898 0-3.677-.524-5.195-1.432l-.38-.226-3.898.938.913-3.813-.244-.39A9.94 9.94 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z" />
                            </svg>
                            Chat on WhatsApp
                        </a>

                        {/* Map */}
                        <div style={{ marginTop: 'clamp(1rem, 3vw, 1.5rem)', border: '1px solid var(--border-light)' }}>
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.6!2d77.0510!3d28.5944!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1b1c0b7d2f8d%3A0x0!2sSector%2011%20Dwarka%2C%20Delhi!5e0!3m2!1sen!2sin!4v1700000000000"
                                width="100%"
                                height="220"
                                style={{ border: 0, display: 'block', filter: 'grayscale(1) invert(0.9) contrast(1.1)' }}
                                allowFullScreen
                                loading="lazy"
                                title="Just Fitt Gym Location"
                            />
                        </div>
                    </div>

                    {/* Right — Form */}
                    <div>
                        <div style={{
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border-light)',
                            padding: 'clamp(2rem, 5vw, 3rem) clamp(1.5rem, 5vw, 2.5rem)',
                        }}>
                            <div className="font-display" style={{
                                fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', fontWeight: 800, textTransform: 'capitalize',
                                marginBottom: '0.5rem',
                            }}>
                                Book Your Free Trial
                            </div>
                            <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.85rem, 2vw, 0.9rem)', marginBottom: '2rem' }}>
                                Fill the form and our team will reach out within 24 hours.
                            </p>

                            {sent && (
                                <div style={{
                                    background: 'rgba(37,211,102,0.15)', border: '1px solid var(--border-light)',
                                    color: '#25D366', padding: 'clamp(0.75rem, 2vw, 1rem)', marginBottom: '1.5rem',
                                    fontFamily: 'Inter, sans-serif', fontWeight: 700,
                                    textTransform: 'capitalize', letterSpacing: '0.05em', fontSize: 'clamp(0.85rem, 2vw, 0.9rem)',
                                }}>
                                    ✓ Message sent! We'll contact you soon.
                                </div>
                            )}

                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(0.75rem, 2vw, 1rem)' }}>
                                <input
                                    className="contact-input"
                                    type="text"
                                    placeholder="Your Name *"
                                    value={form.name}
                                    onChange={e => setForm({ ...form, name: e.target.value })}
                                    required
                                />
                                <input
                                    className="contact-input"
                                    type="tel"
                                    placeholder="Phone Number *"
                                    value={form.phone}
                                    onChange={e => setForm({ ...form, phone: e.target.value })}
                                    required
                                />
                                <input
                                    className="contact-input"
                                    type="email"
                                    placeholder="Email Address"
                                    value={form.email}
                                    onChange={e => setForm({ ...form, email: e.target.value })}
                                />
                                <textarea
                                    className="contact-input"
                                    placeholder="Your message or goal..."
                                    rows={4}
                                    value={form.message}
                                    onChange={e => setForm({ ...form, message: e.target.value })}
                                    style={{ resize: 'vertical' }}
                                />
                                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
                                    Send Message →
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
