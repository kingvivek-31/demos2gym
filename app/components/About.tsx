'use client';

const features = [
    'Modern strength training equipment',
    'High-quality cardio machines',
    'Certified personal trainers',
    'Supportive fitness community',
    'Clean and spacious environment',
];

const stats = [
    { value: '500+', label: 'Active Members' },
    { value: '10+', label: 'Expert Trainers' },
    { value: '5+', label: 'Years of Excellence' },
    { value: '7', label: 'Days a Week' },
];

export default function About() {
    return (
        <section id="about" style={{ background: '#0a0a0a', padding: '7rem 0', position: 'relative', overflow: 'hidden' }}>
            {/* BG Accent */}
            <div style={{
                position: 'absolute', top: '50%', right: '-200px', width: '600px', height: '600px',
                borderRadius: '50%', background: 'rgba(229,28,35,0.04)', transform: 'translateY(-50%)',
            }} />

            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
                {/* Mini stats */}
                <div style={{
                    display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px',
                    background: 'rgba(255,255,255,0.05)', marginBottom: '5rem',
                }}>
                    {stats.map((s, i) => (
                        <div key={i} style={{
                            background: '#0a0a0a',
                            padding: '2rem',
                            textAlign: 'center',
                        }}>
                            <div className="font-display" style={{
                                fontSize: 'clamp(2rem, 4vw, 3.5rem)',
                                fontWeight: 900,
                                color: '#e51c23',
                                lineHeight: 1,
                            }}>{s.value}</div>
                            <div style={{ color: '#888', fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '0.25rem' }}>
                                {s.label}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Main content grid */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>

                    {/* Left */}
                    <div className="animate-reveal-left">
                        <div className="section-tag">About Us</div>
                        <h2 className="section-title" style={{ marginBottom: '1.5rem' }}>
                            ABOUT<br /><span style={{ color: '#e51c23' }}>JUST FITT GYM</span>
                        </h2>
                        <p style={{ color: '#aaa', lineHeight: 1.8, fontSize: '1.05rem', marginBottom: '2rem' }}>
                            Just Fitt Gym is a premium, well-equipped fitness center in <strong style={{ color: '#fff' }}>Dwarka, Delhi</strong>,
                            designed for both beginners and advanced athletes. We are committed to helping every member
                            achieve their fitness goals through expert guidance, top-tier equipment, and an
                            energetic, supportive community.
                        </p>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem', marginBottom: '2.5rem' }}>
                            {features.map((f, i) => (
                                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                    <span style={{
                                        width: '24px', height: '24px', background: '#e51c23',
                                        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontSize: '0.7rem', fontWeight: 900, flexShrink: 0,
                                    }}>✓</span>
                                    <span style={{ color: '#ddd', fontSize: '1rem' }}>{f}</span>
                                </div>
                            ))}
                        </div>
                        <a href="#services" className="btn-primary">Explore Services</a>
                    </div>

                    {/* Right — image */}
                    <div className="animate-reveal-right" style={{ position: 'relative' }}>
                        <div style={{
                            position: 'absolute', top: '-20px', left: '-20px',
                            width: '60%', height: '60%',
                            border: '3px solid #e51c23',
                            zIndex: 0,
                        }} />
                        <div style={{ position: 'relative', zIndex: 1 }}>
                            <img
                                src="/gym-about.png"
                                alt="Just Fitt Gym interior"
                                style={{ width: '100%', height: '450px', objectFit: 'cover', display: 'block' }}
                            />
                        </div>
                        {/* Red overlay strip */}
                        <div style={{
                            position: 'absolute', bottom: '-20px', right: '-20px',
                            background: '#e51c23',
                            padding: '1.5rem 2rem',
                            zIndex: 2,
                        }}>
                            <div className="font-display" style={{ fontSize: '2rem', fontWeight: 900, lineHeight: 1 }}>EST.</div>
                            <div className="font-display" style={{ fontSize: '2.5rem', fontWeight: 900, lineHeight: 1 }}>2019</div>
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @media (max-width: 900px) {
          #about > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
          #about > div > div:first-child {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
        </section>
    );
}
