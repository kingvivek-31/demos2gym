'use client';

const galleryItems = [
    { src: '/gallery-1.png', label: 'Weight Room', large: true },
    { src: '/gallery-2.png', label: 'Strength Training' },
    { src: '/gallery-3.png', label: 'Personal Training' },
    { src: '/gym-about.png', label: 'Gym Interior' },
    { src: '/gallery-4.png', label: 'Transformation' },
];

export default function Gallery() {
    return (
        <section style={{ background: 'var(--bg-main)', padding: 'clamp(4rem, 10vw, 10rem) 0' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 clamp(1rem, 5vw, 2rem)' }}>
                <div style={{ textAlign: 'center', marginBottom: 'clamp(2rem, 5vw, 3rem)' }}>
                    <div className="section-tag" style={{ borderLeft: 'none', borderBottom: '1px solid var(--border-light)', paddingLeft: 0, paddingBottom: '0.3rem' }}>
                        Gallery
                    </div>
                    <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
                        INSIDE <span style={{ color: 'var(--text-main)' }}>JUST FITT GYM</span>
                    </h2>
                </div>

                <div className="gallery-grid">
                    {galleryItems.map((item, i) => (
                        <div key={i} className={`gallery-item ${item.large ? 'item-large' : ''}`}>
                            <img src={item.src} alt={item.label} loading="lazy" />
                            <div className="overlay">
                                <span className="font-display" style={{
                                    fontSize: 'clamp(1rem, 3vw, 1.3rem)', fontWeight: 900, textTransform: 'capitalize',
                                    letterSpacing: '0.1em', color: 'white',
                                }}>{item.label}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
