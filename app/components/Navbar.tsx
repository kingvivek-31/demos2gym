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

    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [menuOpen]);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div style={{ 
                maxWidth: '1280px', 
                margin: '0 auto', 
                padding: '0 clamp(1rem, 5vw, 2rem)', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                width: '100%',
            }}>
                {/* Logo */}
                <a href="#home" style={{ textDecoration: 'none', flexShrink: 0 }}>
                    <span className="font-display" style={{ 
                        fontSize: 'clamp(1.3rem, 4vw, 1.7rem)', 
                        fontWeight: 900, 
                        letterSpacing: '0.05em', 
                        textTransform: 'capitalize',
                        whiteSpace: 'nowrap',
                    }}>
                        <span style={{ color: 'var(--text-main)' }}>JUST</span>
                        <span style={{ color: 'var(--accent)' }}> FITT</span>
                        <span style={{ color: 'var(--text-main)' }}> GYM</span>
                    </span>
                </a>

                {/* Desktop Links */}
                <div className="desktop-nav" style={{ gap: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
                    {links.map(l => (
                        <a
                            key={l.href}
                            href={l.href}
                            style={{
                                color: 'var(--text-muted)',
                                textDecoration: 'none',
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 600,
                                fontSize: 'clamp(0.85rem, 1.5vw, 0.95rem)',
                                letterSpacing: '0.1em',
                                textTransform: 'capitalize',
                                transition: 'color 0.2s',
                            }}
                            onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-main)')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
                        >
                            {l.label}
                        </a>
                    ))}
                    <a href="#membership" className="btn-primary" style={{ fontSize: '0.9rem', padding: '0.6rem 1.5rem', whiteSpace: 'nowrap' }}>
                        Join Now
                    </a>
                </div>

                {/* Mobile Hamburger Button */}
                <button
                    onClick={() => setMenuOpen(!menuOpen)}
                    className={`menu-toggle ${menuOpen ? 'active' : ''}`}
                    aria-label="Toggle menu"
                    style={{ marginLeft: 'auto' }}
                >
                    <span />
                    <span />
                    <span />
                </button>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div style={{
                    background: 'rgba(255, 252, 250, 0.98)',
                    backdropFilter: 'blur(20px)',
                    borderTop: '1px solid var(--border-light)',
                    padding: 'clamp(1.25rem, 5vw, 2rem)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    width: '100%',
                }}>
                    {links.map(l => (
                        <a
                            key={l.href}
                            href={l.href}
                            onClick={() => setMenuOpen(false)}
                            style={{
                                color: 'var(--text-main)',
                                textDecoration: 'none',
                                fontFamily: 'Inter, sans-serif',
                                fontWeight: 700,
                                fontSize: 'clamp(1rem, 4vw, 1.1rem)',
                                letterSpacing: '0.05em',
                                textTransform: 'capitalize',
                                padding: '0.5rem 0',
                                borderBottom: '1px solid var(--border-light)',
                            }}
                        >
                            {l.label}
                        </a>
                    ))}
                    <a 
                        href="#membership" 
                        className="btn-primary" 
                        onClick={() => setMenuOpen(false)} 
                        style={{ 
                            textAlign: 'center',
                            marginTop: '0.5rem',
                            fontSize: '1rem',
                        }}
                    >
                        Join Now
                    </a>
                </div>
            )}
        </nav>
    );
}
