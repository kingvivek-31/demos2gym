'use client';

const trainers = [
    {
        name: 'Rajeev',
        role: 'Strength Coach',
        bio: '8+ years of experience in powerlifting and strength training. Has transformed 200+ clients.',
        img: '/trainer-rajeev.png',
        specialties: ['Powerlifting', 'Muscle Building', 'Strength Programming'],
    },
    {
        name: 'Ajay',
        role: 'Personal Trainer',
        bio: 'Certified personal trainer specializing in body recomposition and athletic performance.',
        img: '/trainer-ajay.png',
        specialties: ['Body Recomposition', 'HIIT', 'Sports Performance'],
    },
    {
        name: 'Aslam',
        role: 'Weight Management Specialist',
        bio: 'Nutrition and weight management expert helping clients achieve sustainable fat loss.',
        img: '/trainer-aslam.png',
        specialties: ['Fat Loss', 'Nutrition Planning', 'Metabolic Training'],
    },
];

export default function Trainers() {
    return (
        <section id="trainers" style={{ background: 'var(--bg-main)', padding: 'clamp(4rem, 10vw, 10rem) 0' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(1rem, 5vw, 2rem)' }}>
                <div style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 8vw, 6rem)' }}>
                    <div className="section-tag" style={{ borderLeft: 'none', borderBottom: '1px solid var(--border-light)', paddingLeft: 0, paddingBottom: '0.3rem' }}>
                        The Team
                    </div>
                    <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
                        MEET OUR <span style={{ color: 'var(--text-main)' }}>TRAINERS</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: 'clamp(0.9rem, 2vw, 1.05rem)' }}>
                        Expert coaches committed to your transformation.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'clamp(1.5rem, 4vw, 2rem)' }}>
                    {trainers.map((t, i) => (
                        <div key={i} className={`trainer-card animate-reveal delay-${(i + 1) * 200}`} style={{ borderRadius: 'clamp(12px, 2vw, 16px)' }}>
                            {/* Image */}
                            <div style={{ position: 'relative', height: 'clamp(250px, 50vw, 340px)', overflow: 'hidden' }}>
                                <img
                                    src={t.img}
                                    alt={t.name}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top', display: 'block', transition: 'transform 0.5s ease' }}
                                    onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.05)')}
                                    onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                                />
                                {/* Role badge */}
                                <div style={{
                                    position: 'absolute', top: '1rem', left: '1rem',
                                    background: 'var(--icon-bg)',
                                    padding: 'clamp(0.2rem, 1vw, 0.3rem) clamp(0.6rem, 2vw, 0.85rem)',
                                    fontFamily: 'Inter, sans-serif',
                                    fontSize: 'clamp(0.65rem, 1.5vw, 0.8rem)', fontWeight: 700, textTransform: 'capitalize', letterSpacing: '0.1em',
                                    color: 'var(--text-main)',
                                }}>
                                    {t.role}
                                </div>
                            </div>

                            {/* Content */}
                            <div style={{ padding: 'clamp(1.25rem, 4vw, 1.75rem)' }}>
                                <h3 className="font-display" style={{
                                    fontSize: 'clamp(1.4rem, 4vw, 1.8rem)', fontWeight: 900, textTransform: 'capitalize',
                                    letterSpacing: '0.05em', marginBottom: '0.5rem',
                                }}>{t.name}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.8rem, 2vw, 0.9rem)', lineHeight: 1.7, marginBottom: '1.25rem' }}>{t.bio}</p>

                                {/* Specialties */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {t.specialties.map((sp, j) => (
                                        <span key={j} style={{
                                            border: '1px solid var(--border-light)',
                                            color: 'var(--text-main)',
                                            padding: 'clamp(0.15rem, 1vw, 0.2rem) clamp(0.5rem, 2vw, 0.65rem)',
                                            fontSize: 'clamp(0.65rem, 1.5vw, 0.75rem)',
                                            fontFamily: 'Inter, sans-serif',
                                            fontWeight: 600,
                                            textTransform: 'capitalize',
                                            letterSpacing: '0.05em',
                                        }}>{sp}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
