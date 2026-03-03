import React from 'react';

export default function InstagramGallery() {
    // Beautiful placeholder images capturing the "Pinterest Panda" aesthetic
    const posts = [
        { id: 1, src: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?w=600&h=600&fit=crop', alt: 'College memories' },
        { id: 2, src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600&h=600&fit=crop', alt: 'Aesthetic view' },
        { id: 3, src: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=600&h=600&fit=crop', alt: 'Office/College' },
        { id: 4, src: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=600&fit=crop', alt: 'Peace' },
        { id: 5, src: 'https://images.unsplash.com/photo-1513530534585-c7b1394c6d51?w=600&h=600&fit=crop', alt: 'Coffee' },
        { id: 6, src: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?w=600&h=600&fit=crop', alt: 'Aesthetic desk' }
    ];

    return (
        <div className="instagram-gallery">
            <h2 className="section-title">@pint_r_stpanda</h2>
            <div className="gallery-grid">
                {posts.map(post => (
                    <div key={post.id} className="gallery-item group">
                        <img src={post.src} alt={post.alt} loading="lazy" />
                        <div className="gallery-overlay">
                            <span>❤️</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
