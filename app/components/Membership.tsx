'use client';

const plans = [
    {
        name: 'Basic',
        price: '₹1,500',
        period: '/month',
        desc: 'Perfect for self-motivated individuals.',
        features: [
            'Full gym equipment access',
            'Locker room facilities',
            'Group fitness classes',
            'Basic fitness assessment',
        ],
        notIncluded: ['Trainer guidance', 'Nutrition plan'],
        featured: false,
    },
    {
        name: 'Standard',
        price: '₹2,500',
        period: '/month',
        desc: 'Our most popular plan.',
        features: [
            'Everything in Basic',
            'Trainer guidance (4 sessions/mo)',
            'Custom workout program',
            'Monthly progress check-in',
            'Priority class booking',
        ],
        notIncluded: ['Nutrition plan'],
        featured: true,
    },
    {
        name: 'Premium',
        price: '₹5,000',
        period: '/month',
        desc: 'The ultimate transformation package.',
        features: [
            'Everything in Standard',
            'Unlimited personal training',
            'Custom nutrition plan',
            'Weekly body composition analysis',
            'WhatsApp coach support',
            'Supplement guidance',
        ],
        notIncluded: [],
        featured: false,
    },
];

const testimonials = [
    {
        name: 'Rohit Sharma',
        rating: 5,
        text: 'Great environment and incredibly supportive trainers. The equipment is top-quality. Rajeev helped me add 20kg to my deadlift in just 3 months!',
        tag: 'Member since 2022',
    },
    {
        name: 'Priya Nair',
        rating: 5,
        text: 'This gym helped me stay consistent. The community vibe here is unlike any other gym in Dwarka. Highly recommend the Standard plan!',
        tag: 'Member since 2023',
    },
    {
        name: 'Ankit Verma',
        rating: 5,
        text: 'Lost 18kg in 4 months with Aslam sir\'s weight loss program. The nutrition guidance combined with training was a game changer.',
        tag: 'Transformation Story',
    },
    {
        name: 'Sneha Kapoor',
        rating: 5,
        text: 'Clean facility, amazing trainers, and the best gym atmosphere in Sector 11. Value for money is unbeatable with the Premium plan.',
        tag: 'Member since 2021',
    },
];

export default function Membership() {
    return (
        <>
            {/* PRICING */}
            <section id="membership" style={{ background: 'var(--bg-main)', padding: 'clamp(4rem, 10vw, 10rem) 0' }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(1rem, 5vw, 2rem)' }}>
                    <div style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 8vw, 6rem)' }}>
                        <div className="section-tag" style={{ borderLeft: 'none', borderBottom: '1px solid var(--border-light)', paddingLeft: 0, paddingBottom: '0.3rem' }}>
                            Membership
                        </div>
                        <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
                            CHOOSE YOUR <span style={{ color: 'var(--text-main)' }}>PLAN</span>
                        </h2>
                        <p style={{ color: 'var(--text-muted)', marginTop: '1rem', fontSize: 'clamp(0.9rem, 2vw, 1.05rem)' }}>No hidden fees. Cancel anytime.</p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: 'clamp(1rem, 3vw, 1.5rem)',
                        alignItems: 'center',
                    }}>
                        {plans.map((p, i) => (
                            <div key={i} className={`pricing-card animate-reveal visible delay-${(i + 1) * 100} ${p.featured ? 'featured' : ''}`}>
                                {p.featured && (
                                    <div style={{
                                        position: 'absolute', top: '-1px', left: '50%', transform: 'translateX(-50%)',
                                        background: 'var(--icon-bg)',
                                        color: 'var(--text-main)',
                                        padding: '0.4rem 1.5rem',
                                        fontFamily: 'Inter, sans-serif',
                                        fontWeight: 800, fontSize: '0.85rem',
                                        textTransform: 'capitalize', letterSpacing: '0.15em',
                                        whiteSpace: 'nowrap',
                                    }}>
                                        ⭐ Most Popular
                                    </div>
                                )}

                                <div style={{ marginTop: p.featured ? '1.5rem' : 0 }}>
                                    <div className="font-display" style={{
                                        fontSize: '1.1rem', fontWeight: 700, textTransform: 'capitalize',
                                        letterSpacing: '0.15em', color: p.featured ? '#ff6666' : '#ffffff',
                                        marginBottom: '0.5rem',
                                    }}>{p.name}</div>

                                    <div style={{ marginBottom: '0.5rem' }}>
                                        <span className="font-display" style={{ fontSize: '3.5rem', fontWeight: 900, lineHeight: 1 }}>{p.price}</span>
                                        <span style={{ color: 'var(--text-muted)', fontSize: '0.95rem' }}>{p.period}</span>
                                    </div>

                                    <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '2rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '1.5rem' }}>{p.desc}</p>

                                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginBottom: '2rem' }}>
                                        {p.features.map((f, j) => (
                                            <div key={j} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', fontSize: '0.9rem' }}>
                                                <span style={{ color: 'var(--text-main)', fontWeight: 900, marginTop: '1px' }}>✓</span>
                                                <span style={{ color: 'var(--text-muted)' }}>{f}</span>
                                            </div>
                                        ))}
                                        {p.notIncluded.map((f, j) => (
                                            <div key={j} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', fontSize: '0.9rem', opacity: 0.35 }}>
                                                <span style={{ color: 'var(--text-muted)', fontWeight: 900, marginTop: '1px' }}>✗</span>
                                                <span style={{ color: 'var(--text-muted)' }}>{f}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <a
                                        href="#contact"
                                        className={p.featured ? 'btn-primary' : 'btn-outline'}
                                        style={{ display: 'block', textAlign: 'center', fontSize: '1rem' }}
                                    >
                                        Join Now
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <style>{`
          @media (max-width: 900px) {
            #membership > div > div:last-child {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
            </section>

            {/* TESTIMONIALS */}
            <section style={{ background: 'var(--bg-main)', padding: '10rem 0' }}>
                <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
                    <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
                        <div className="section-tag" style={{ borderLeft: 'none', borderBottom: '1px solid var(--border-light)', paddingLeft: 0, paddingBottom: '0.3rem' }}>
                            Testimonials
                        </div>
                        <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
                            WHAT MEMBERS <span style={{ color: 'var(--text-main)' }}>SAY</span>
                        </h2>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                        {testimonials.map((t, i) => (
                            <div key={i} className={`testimonial-card animate-reveal visible delay-${(i + 1) * 200}`}>
                                <div style={{ display: 'flex', marginBottom: '1rem' }}>
                                    {Array(t.rating).fill(null).map((_, j) => (
                                        <span key={j} style={{ color: 'var(--text-main)', fontSize: '1.1rem' }}>★</span>
                                    ))}
                                </div>
                                <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, fontSize: '1rem', marginBottom: '1.5rem', fontStyle: 'italic' }}>
                                    "{t.text}"
                                </p>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', borderTop: '1px solid var(--border-light)', paddingTop: '1rem' }}>
                                    <div style={{
                                        width: '42px', height: '42px', background: 'var(--icon-bg)', color: 'var(--text-main)',
                                        borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontFamily: 'Inter, sans-serif', fontWeight: 900, fontSize: '1.1rem',
                                    }}>
                                        {t.name[0]}
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>{t.name}</div>
                                        <div style={{ color: '#666', fontSize: '0.8rem' }}>{t.tag}</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <style>{`
          @media (max-width: 700px) {
            section:nth-of-type(2) > div > div:last-child {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
            </section>
        </>
    );
}
