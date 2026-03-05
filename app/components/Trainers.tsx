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
        <section id="trainers" style={{ background: 'var(--bg-main)', padding: '10rem 0' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                    <div className="section-tag" style={{ borderLeft: 'none', borderBottom: '1px solid var(--border-light)', paddingLeft: 0, paddingBottom: '0.3rem' }}>
                        The Team
                    </div>
                    <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
                        MEET OUR <span style={{ color: 'var(--text-main)' }}>TRAINERS</span>
                    </h2>
                    <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>
                        Expert coaches committed to your transformation.
                    </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2rem' }}>
                    {trainers.map((t, i) => (
                        <div key={i} className={`trainer-card animate-reveal delay-${(i + 1) * 200}`} style={{ borderRadius: '16px' }}>
                            {/* Image */}
                            <div style={{ position: 'relative', height: '340px', overflow: 'hidden' }}>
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
                                    padding: '0.3rem 0.85rem',
                                    fontFamily: 'Inter, sans-serif',
                                    fontSize: '0.8rem', fontWeight: 700, textTransform: 'capitalize', letterSpacing: '0.1em',
                                    color: 'var(--text-main)',
                                }}>
                                    {t.role}
                                </div>
                            </div>

                            {/* Content */}
                            <div style={{ padding: '1.75rem' }}>
                                <h3 className="font-display" style={{
                                    fontSize: '1.8rem', fontWeight: 900, textTransform: 'capitalize',
                                    letterSpacing: '0.05em', marginBottom: '0.5rem',
                                }}>{t.name}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: '1.25rem' }}>{t.bio}</p>

                                {/* Specialties */}
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {t.specialties.map((sp, j) => (
                                        <span key={j} style={{
                                            border: '1px solid var(--border-light)',
                                            color: 'var(--text-main)',
                                            padding: '0.2rem 0.65rem',
                                            fontSize: '0.75rem',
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

            <style>{`
        @media (max-width: 900px) {
          #trainers > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
        @media (min-width: 601px) and (max-width: 900px) {
          #trainers > div > div:last-child {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
        </section>
    );
}
