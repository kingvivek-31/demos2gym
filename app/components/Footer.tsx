'use client';

const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Membership', href: '#membership' },
    { label: 'Contact', href: '#contact' },
];

export default function Footer() {
    return (
        <footer style={{ background: 'var(--bg-main)', borderTop: '1px solid var(--border-light)' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: 'clamp(2rem, 6vw, 4rem) clamp(1rem, 5vw, 2rem) clamp(1rem, 3vw, 2rem)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 'clamp(2rem, 5vw, 4rem)', marginBottom: 'clamp(2rem, 5vw, 3rem)' }}>
                    {/* Brand */}
                    <div>
                        <div className="font-display" style={{
                            fontSize: 'clamp(1.5rem, 4vw, 2rem)', fontWeight: 900, letterSpacing: '0.05em',
                            textTransform: 'capitalize', marginBottom: '1rem',
                        }}>
                            <span style={{ color: 'var(--text-main)' }}>JUST</span>
                            <span style={{ color: 'white' }}> FITT</span>
                            <span style={{ color: 'var(--text-main)' }}> GYM</span>
                        </div>
                        <p style={{ color: '#666', lineHeight: 1.8, fontSize: 'clamp(0.8rem, 2vw, 0.9rem)', maxWidth: '320px', marginBottom: '1.5rem' }}>
                            Dwarka's premier fitness center. We are committed to transforming lives through
                            fitness, one rep at a time.
                        </p>
                        {/* Social Icons */}
                        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    width: '40px', height: '40px',
                                    background: 'var(--bg-card)', border: '1px solid var(--border-light)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    textDecoration: 'none', fontSize: '1.1rem',
                                    transition: 'border-color 0.3s, background 0.3s',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = '#ffffff'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = '#111'; }}
                                aria-label="Instagram"
                            >📸</a>
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    width: '40px', height: '40px',
                                    background: 'var(--bg-card)', border: '1px solid var(--border-light)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    textDecoration: 'none', fontSize: '1.1rem',
                                    transition: 'border-color 0.3s, background 0.3s',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = '#ffffff'; e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)'; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = '#111'; }}
                                aria-label="Facebook"
                            >👥</a>
                            <a
                                href="https://wa.me/919899450419"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    width: '40px', height: '40px',
                                    background: 'var(--bg-card)', border: '1px solid var(--border-light)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    textDecoration: 'none', fontSize: '1.1rem',
                                    transition: 'border-color 0.3s, background 0.3s',
                                }}
                                onMouseEnter={e => { e.currentTarget.style.borderColor = '#25D366'; e.currentTarget.style.background = 'rgba(37,211,102,0.15)'; }}
                                onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = '#111'; }}
                                aria-label="WhatsApp"
                            >💬</a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <div className="font-display" style={{
                            fontSize: 'clamp(0.9rem, 2vw, 1rem)', fontWeight: 800, textTransform: 'capitalize',
                            letterSpacing: '0.15em', color: 'var(--text-main)', marginBottom: '1.25rem',
                        }}>Quick Links</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                            {quickLinks.map(l => (
                                <a
                                    key={l.href}
                                    href={l.href}
                                    style={{ color: '#666', textDecoration: 'none', fontSize: 'clamp(0.8rem, 2vw, 0.9rem)', transition: 'color 0.2s' }}
                                    onMouseEnter={e => (e.currentTarget.style.color = '#ffffff')}
                                    onMouseLeave={e => (e.currentTarget.style.color = '#666')}
                                >
                                    → {l.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <div className="font-display" style={{
                            fontSize: 'clamp(0.9rem, 2vw, 1rem)', fontWeight: 800, textTransform: 'capitalize',
                            letterSpacing: '0.15em', color: 'var(--text-main)', marginBottom: '1.25rem',
                        }}>Contact</div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                            <div style={{ color: '#666', fontSize: 'clamp(0.8rem, 2vw, 0.9rem)', lineHeight: 1.7 }}>
                                3 Ashirwad Chowk<br />
                                Manish Twin Plaza<br />
                                Sector 11, Dwarka<br />
                                Delhi – 110075
                            </div>
                            <a href="tel:+919899450419" style={{ color: 'var(--text-main)', fontSize: 'clamp(0.85rem, 2vw, 0.95rem)', textDecoration: 'none', fontWeight: 600 }}>
                                +91 98994 50419
                            </a>
                            <div style={{ color: '#666', fontSize: 'clamp(0.75rem, 1.8vw, 0.85rem)' }}>
                                Mon–Sat: 5:00 AM – 10:00 PM<br />
                                Sunday: 6:00 AM – 8:00 PM
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom */}
                <div style={{
                    borderTop: '1px solid var(--border-light)',
                    paddingTop: 'clamp(1.5rem, 3vw, 2rem)',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem',
                }}>
                    <div style={{ color: '#444', fontSize: 'clamp(0.75rem, 2vw, 0.85rem)' }}>
                        © {new Date().getFullYear()} Just Fitt Gym. All rights reserved. Dwarka, Delhi.
                    </div>
                    <div style={{ color: 'var(--text-main)', fontSize: 'clamp(0.75rem, 2vw, 0.85rem)', fontFamily: 'Inter, sans-serif', fontWeight: 700, textTransform: 'capitalize', letterSpacing: '0.1em' }}>
                        NO EXCUSES. JUST FITT. 💪
                    </div>
                </div>
            </div>
        </footer>
    );
}
