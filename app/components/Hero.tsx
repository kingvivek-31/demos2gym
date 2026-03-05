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

            <div className="hero-content" style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(1rem, 5vw, 2rem)', width: '100%' }}>
                <div style={{ maxWidth: '850px' }}>
                    {/* Tag */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <span style={{
                            fontFamily: 'Inter, sans-serif',
                            fontSize: '0.85rem',
                            fontWeight: 700,
                            letterSpacing: '0.1rem',
                            textTransform: 'uppercase',
                            color: 'var(--text-main)',
                            background: 'var(--accent)',
                            padding: '0.4rem 1.25rem',
                            display: 'inline-block',
                            borderRadius: '16px',
                        }}>
                            🔥 Dwarka's Premier Gym
                        </span>
                    </div>

                    {/* Headline */}
                    <h1 className="font-display animate-reveal visible" style={{
                        fontSize: 'clamp(4rem, 10vw, 8.5rem)',
                        fontWeight: 900,
                        textTransform: 'capitalize',
                        lineHeight: 0.95,
                        letterSpacing: '-0.02em',
                        marginBottom: '1.5rem',
                    }}>
                        TRANSFORM
                        <br />
                        <span style={{ position: 'relative', display: 'inline-block' }}>
                            <span style={{ position: 'relative', zIndex: 1, color: 'var(--text-main)' }}>YOUR BODY</span>
                            <svg style={{ position: 'absolute', bottom: '8%', left: '-2%', width: '104%', height: '30%', zIndex: 0 }} viewBox="0 0 100 20" preserveAspectRatio="none">
                                <path d="M0,10 Q50,20 100,10 L100,20 Q50,30 0,20 Z" fill="var(--accent)" />
                            </svg>
                        </span>
                        <br />
                        <span style={{ fontSize: '55%', fontWeight: 700, color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                            AT JUST FITT GYM
                        </span>
                    </h1>

                    {/* Sub */}
                    <p className="animate-reveal visible delay-200" style={{
                        fontSize: 'clamp(1.1rem, 2.5vw, 1.4rem)',
                        color: 'var(--text-muted)',
                        lineHeight: 1.7,
                        marginBottom: '3rem',
                        maxWidth: '600px',
                    }}>
                        State-of-the-art equipment, expert trainers, and a powerful community
                        to help you reach your fitness goals in Dwarka, Delhi.
                    </p>

                    {/* CTA Buttons */}
                    <div className="animate-reveal visible delay-300" style={{ display: 'flex', gap: 'clamp(0.75rem, 2vw, 1rem)', flexWrap: 'wrap' }}>
                        <a href="#membership" className="btn-primary">
                            → Join Now
                        </a>
                        <a href="#contact" className="btn-outline">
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
                <span style={{ fontFamily: 'Inter', fontSize: '0.75rem', letterSpacing: '0.2em', color: 'var(--text-muted)', textTransform: 'capitalize' }}>Scroll</span>
                <svg width="24" height="24" fill="none" stroke='var(--text-main)' strokeWidth="2" viewBox="0 0 24 24">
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
                background: 'var(--icon-bg)',
                backdropFilter: 'blur(10px)',
            }}>
                <div style={{
                    maxWidth: '1280px',
                    margin: '0 auto',
                    padding: 'clamp(0.75rem, 2vw, 1.25rem) clamp(1rem, 5vw, 2rem)',
                    display: 'flex',
                    justifyContent: 'space-around',
                    flexWrap: 'wrap',
                    gap: 'clamp(0.75rem, 2vw, 1rem)',
                    color: 'var(--text-main)',
                }}>
                    {stats.map((s, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 'clamp(0.5rem, 2vw, 0.75rem)' }}>
                            <span style={{ fontSize: 'clamp(1.2rem, 3vw, 1.5rem)' }}>{s.icon}</span>
                            <div>
                                <div className="font-display" style={{ fontSize: 'clamp(1.1rem, 3vw, 1.5rem)', fontWeight: 900, lineHeight: 1 }}>{s.value}</div>
                                <div style={{ fontSize: 'clamp(0.65rem, 1.5vw, 0.8rem)', opacity: 0.85, textTransform: 'capitalize', letterSpacing: '0.1em' }}>{s.label}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
