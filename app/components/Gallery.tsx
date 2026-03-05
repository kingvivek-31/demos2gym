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
        <section style={{ background: '#0a0a0a', padding: '7rem 0' }}>
            <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 2rem' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <div className="section-tag" style={{ borderLeft: 'none', borderBottom: '3px solid #e51c23', paddingLeft: 0, paddingBottom: '0.3rem' }}>
                        Gallery
                    </div>
                    <h2 className="section-title" style={{ marginTop: '0.5rem' }}>
                        INSIDE <span style={{ color: '#e51c23' }}>JUST FITT GYM</span>
                    </h2>
                </div>

                <div className="gallery-grid">
                    {galleryItems.map((item, i) => (
                        <div key={i} className={`gallery-item ${item.large ? 'item-large' : ''}`}>
                            <img src={item.src} alt={item.label} loading="lazy" />
                            <div className="overlay">
                                <span className="font-display" style={{
                                    fontSize: '1.3rem', fontWeight: 900, textTransform: 'uppercase',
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
