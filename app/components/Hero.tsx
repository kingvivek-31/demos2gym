'use client';
import { useEffect, useRef } from 'react';

const stats = [
    { icon: '⭐', value: '4.7', label: 'Rating' },
    { icon: '💪', value: '500+', label: 'Members' },
    { icon: '🏋️', value: '10+', label: 'Expert Trainers' },
    { icon: '📅', value: '7', label: 'Days Open' },
];

export default function Hero() {
    const bgRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const bg = bgRef.current;
        if (bg) {
            setTimeout(() => { bg.style.transform = 'scale(1)'; }, 100);
        }
    }, []);

    return (
        <section id="home" className="hero">
            <div
                ref={bgRef}
                className="hero-bg"
                style={{ backgroundImage: "url('/gym-hero.png')", transition: 'transform 8s ease', transform: 'scale(1.1)' }}
            />

            <div className="hero-content" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem', width: '100%' }}>
                <div style={{ maxWidth: '750px' }}>
                    {/* Tag */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <span style={{
                            fontFamily: "'Barlow Condensed', sans-serif",
                            fontSize: '0.9rem',
                            fontWeight: 700,
                            letterSpacing: '0.3em',
                            textTransform: 'uppercase',
                            color: '#e51c23',
                            border: '1px solid rgba(229,28,35,0.4)',
                            padding: '0.35rem 1rem',
                            display: 'inline-block',
                        }}>
                            🔥 Dwarka's Premier Gym
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="font-display animate-reveal visible" style={{
                        fontSize: 'clamp(3.5rem, 8vw, 7rem)',
                        fontWeight: 900,
                        textTransform: 'uppercase',
                        lineHeight: 0.95,
                        letterSpacing: '-0.02em',
                        marginBottom: '1.5rem',
                    }}>
                        TRANSFORM
                        <br />
                        <span style={{ color: '#e51c23' }}>YOUR BODY</span>
                        <br />
                        <span style={{ fontSize: '55%', fontWeight: 700, color: '#cccccc', letterSpacing: '0.05em' }}>
                            AT JUST FITT GYM
                        </span>
                    </h1>

                    {/* Sub */}
                    <p className="animate-reveal visible delay-200" style={{
                        fontSize: 'clamp(1rem, 2vw, 1.2rem)',
                        color: '#aaaaaa',
                        lineHeight: 1.7,
                        marginBottom: '2.5rem',
                        maxWidth: '520px',
                    }}>
                        State-of-the-art equipment, expert trainers, and a powerful community
                        to help you reach your fitness goals in Dwarka, Delhi.
                    </p>

                    {/* CTA Buttons */}
                    <div className="animate-reveal visible delay-300" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                        <a href="#membership" className="btn-primary" style={{ fontSize: '1.05rem' }}>
                            ⚡ Join Now
                        </a>
                        <a href="#contact" className="btn-outline" style={{ fontSize: '1.05rem' }}>
                            Book Free Trial
                        </a>
                    </div>
                </div>
            </div>

            {/* Scroll arrow */}
            <div style={{
                position: 'absolute',
                bottom: '2rem',
                left: '50%',
                transform: 'translateX(-50%)',
                zIndex: 2,
                animation: 'bounce 2s infinite',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.3rem',
            }}>
                <span style={{ fontFamily: "'Barlow Condensed'", fontSize: '0.75rem', letterSpacing: '0.2em', color: '#888', textTransform: 'uppercase' }}>Scroll</span>
                <svg width="24" height="24" fill="none" stroke="#e51c23" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
            </div>

            <style>{`
        @keyframes bounce {
          0%,100%{transform:translateX(-50%) translateY(0)}
          50%{transform:translateX(-50%) translateY(8px)}
        }
      `}</style>

            {/* Stats Bar */}
            <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                zIndex: 3,
                background: 'rgba(229,28,35,0.95)',
                backdropFilter: 'blur(10px)',
            }}>
                <div style={{
                    maxWidth: '1280px',
                    margin: '0 auto',
                    padding: '1.25rem 2rem',
                    display: 'flex',
                    justifyContent: 'space-around',
                    flexWrap: 'wrap',
                    gap: '1rem',
                }}>
                    {stats.map((s, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <span style={{ fontSize: '1.5rem' }}>{s.icon}</span>
                            <div>
                                <div className="font-display" style={{ fontSize: '1.5rem', fontWeight: 900, lineHeight: 1 }}>{s.value}</div>
                                <div style={{ fontSize: '0.8rem', opacity: 0.85, textTransform: 'uppercase', letterSpacing: '0.1em' }}>{s.label}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
