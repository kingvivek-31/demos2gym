'use client';
import { useState, useEffect } from 'react';

const links = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Trainers', href: '#trainers' },
    { label: 'Membership', href: '#membership' },
    { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                {/* Logo */}
                <a href="#home" style={{ textDecoration: 'none' }}>
                    <span className="font-display" style={{ fontSize: '1.7rem', fontWeight: 900, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                        <span style={{ color: '#e51c23' }}>JUST</span>
                        <span style={{ color: 'white' }}> FITT</span>
                        <span style={{ color: '#e51c23' }}> GYM</span>
                    </span>
                </a>

                {/* Desktop Links */}
                <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="desktop-nav">
                    {links.map(l => (
                        <a
                            key={l.href}
                            href={l.href}
                            style={{
                                color: '#ccc',
                                textDecoration: 'none',
                                fontFamily: "'Barlow Condensed', sans-serif",
                                fontWeight: 600,
                                fontSize: '0.95rem',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                                transition: 'color 0.2s',
                            }}
                            onMouseEnter={e => (e.currentTarget.style.color = '#e51c23')}
                            onMouseLeave={e => (e.currentTarget.style.color = '#ccc')}
                        >
                            {l.label}
                        </a>
                    ))}
                    <a href="#membership" className="btn-primary" style={{ fontSize: '0.9rem', padding: '0.6rem 1.5rem' }}>
                        Join Now
                    </a>
                </div>

                {/* Mobile Hamburger */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none', flexDirection: 'column', gap: '5px', padding: '4px' }}
                    className="mobile-menu-btn"
                    aria-label="Toggle menu"
                >
                    {[0, 1, 2].map(i => (
                        <span key={i} style={{ display: 'block', width: '24px', height: '2px', background: menuOpen ? '#e51c23' : 'white', transition: 'all 0.3s' }} />
                    ))}
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div style={{
                    background: 'rgba(0,0,0,0.98)',
                    borderTop: '1px solid rgba(229,28,35,0.3)',
                    padding: '1.5rem 2rem',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1.25rem',
                }}>
                    {links.map(l => (
                        <a
                            key={l.href}
                            href={l.href}
                            onClick={() => setMenuOpen(false)}
                            style={{
                                color: 'white',
                                textDecoration: 'none',
                                fontFamily: "'Barlow Condensed', sans-serif",
                                fontWeight: 700,
                                fontSize: '1.3rem',
                                letterSpacing: '0.1em',
                                textTransform: 'uppercase',
                            }}
                        >
                            {l.label}
                        </a>
                    ))}
                    <a href="#membership" className="btn-primary" onClick={() => setMenuOpen(false)} style={{ textAlign: 'center' }}>
                        Join Now
                    </a>
                </div>
            )}

            <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
        </nav>
    );
}
