'use client';

const services = [
    {
        icon: '🏋️',
        title: 'Strength Training',
        desc: 'Build muscle and increase overall strength with modern barbells, dumbbells, and power racks.',
    },
    {
        icon: '🚴',
        title: 'Cardio Training',
        desc: 'Improve endurance and burn fat with high-quality treadmills, bikes, and rowing machines.',
    },
    {
        icon: '🤝',
        title: 'Personal Training',
        desc: 'Work one-on-one with experienced certified trainers for faster, targeted results.',
    },
    {
        icon: '⚖️',
        title: 'Weight Loss Programs',
        desc: 'Structured training plans and nutrition support specifically designed for fat loss.',
    },
    {
        icon: '→',
        title: 'Strength & Conditioning',
        desc: 'Advanced athletic workouts for performance enhancement and functional fitness.',
    },
    {
        icon: '🥗',
        title: 'Nutrition Guidance',
        desc: 'Expert dietary advice and meal planning to fuel your training and maximize results.',
    },
];

const reasons = [
    { icon: '🏆', title: 'Professional Trainers', desc: 'Certified coaches with years of experience.' },
    { icon: '⚙️', title: 'Top Quality Equipment', desc: 'Premium machines from leading fitness brands.' },
    { icon: '👥', title: 'Friendly Community', desc: 'Motivating, inclusive environment for all levels.' },
    { icon: '🧹', title: 'Clean & Safe', desc: 'Thoroughly sanitized, spacious training floors.' },
    { icon: '📋', title: 'Personalized Guidance', desc: 'Custom plans tailored to your specific goals.' },
];

export default function Services() {
    return (
        <>
            {/* SERVICES */}
            <section id="services" style={{ background: 'var(--bg-main)', padding: 'clamp(4rem, 10vw, 10rem) 0' }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(1rem, 5vw, 2rem)' }}>
                    <div style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 8vw, 6rem)' }}>
                        <div className="section-tag" style={{ borderLeft: 'none', borderBottom: '1px solid var(--border-light)', paddingLeft: 0, paddingBottom: '0.3rem' }}>
                            What We Offer
                        </div>
                        <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
                            OUR <span style={{ color: 'var(--text-main)' }}>SERVICES</span>
                        </h2>
                        <p style={{ color: 'var(--text-muted)', marginTop: '1rem', maxWidth: '500px', margin: '1rem auto 0', fontSize: 'clamp(0.9rem, 2vw, 1.05rem)' }}>
                            Everything you need to build your strongest self, under one roof.
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                        gap: 'clamp(1rem, 3vw, 1.5rem)',
                    }}>
                        {services.map((s, i) => (
                            <div key={i} className={`service-card animate-reveal delay-${(i % 3 + 1) * 100}`}>
                                <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{s.icon}</div>
                                <h3 className="font-display" style={{
                                    fontSize: '1.4rem', fontWeight: 800, textTransform: 'capitalize',
                                    letterSpacing: '0.05em', marginBottom: '0.75rem',
                                }}>{s.title}</h3>
                                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.95rem' }}>{s.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* MARQUEE DIVIDER */}
            <div style={{ background: 'var(--icon-bg)', overflow: 'hidden', padding: '1rem 0' }}>
                <div className="marquee-track">
                    {Array(8).fill(null).map((_, i) => (
                        <span key={i} className="font-display" style={{
                            fontSize: '1.2rem', fontWeight: 900, textTransform: 'capitalize',
                            letterSpacing: '0.15em', whiteSpace: 'nowrap', padding: '0 2rem',
                            color: 'var(--text-main)',
                        }}>
                            STRENGTH → POWER → ENDURANCE → TRANSFORM →
                        </span>
                    ))}
                </div>
            </div>

            {/* WHY CHOOSE US */}
            <section style={{ background: 'var(--bg-main)', padding: 'clamp(4rem, 10vw, 10rem) 0' }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(1rem, 5vw, 2rem)' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 'clamp(2rem, 8vw, 5rem)', alignItems: 'start' }}>
                        <div>
                            <div className="section-tag">Our Advantage</div>
                            <h2 className="section-title" style={{ marginBottom: '2.5rem' }}>
                                WHY CHOOSE<br /><span style={{ color: 'var(--text-main)' }}>JUST FITT</span>
                            </h2>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                {reasons.map((r, i) => (
                                    <div key={i} className={`animate-reveal delay-${(i + 1) * 100}`} style={{
                                        display: 'flex', gap: '1.25rem', alignItems: 'flex-start',
                                        padding: '1.25rem',
                                        background: 'var(--bg-card)',
                                        border: '1px solid var(--border-light)',
                                        transition: 'border-color 0.3s',
                                    }}
                                        onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.4)')}
                                        onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)')}
                                    >
                                        <div style={{
                                            width: '48px', height: '48px', background: 'var(--icon-bg)',
                                            border: '1px solid var(--border-light)', borderRadius: '8px',
                                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                                            fontSize: '1.4rem', flexShrink: 0,
                                        }}>
                                            {r.icon}
                                        </div>
                                        <div>
                                            <div className="font-display" style={{ fontSize: '1.15rem', fontWeight: 800, textTransform: 'capitalize', letterSpacing: '0.05em', marginBottom: '0.25rem' }}>
                                                {r.title}
                                            </div>
                                            <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{r.desc}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right — decorative */}
                        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{
                                background: 'var(--bg-card)',
                                padding: '3rem',
                                textAlign: 'center',
                                color: 'var(--text-main)',
                            }}>
                                <div className="font-display" style={{ fontSize: 'clamp(3rem, 6vw, 5rem)', fontWeight: 900, lineHeight: 1 }}>
                                    NO LIMITS
                                </div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '1rem', marginTop: '0.5rem' }}>
                                    Push past your boundaries every day
                                </div>
                            </div>
                            <div style={{
                                background: 'var(--bg-card)', border: '1px solid var(--border-light)',
                                padding: '2rem', display: 'flex', gap: '1.5rem', alignItems: 'center',
                            }}>
                                <div style={{ fontSize: '3rem' }}>📍</div>
                                <div>
                                    <div className="font-display" style={{ fontSize: '1.2rem', fontWeight: 800, textTransform: 'capitalize' }}>
                                        Sector 11, Dwarka
                                    </div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>3 Ashirwad Chowk, Manish Twin Plaza</div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Delhi – 110075</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <style>{`
          @media (max-width: 900px) {
            #services > div > div,
            section:last-of-type > div > div {
              grid-template-columns: 1fr !important;
            }
            #services > div > div {
              grid-template-columns: 1fr 1fr !important;
            }
          }
          @media (max-width: 600px) {
            #services > div > div {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
            </section>
        </>
    );
}
