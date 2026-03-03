import React from 'react';
import { Heart } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="site-footer">
            <p style={{ marginBottom: '0.5rem' }}>
                made with <Heart size={14} className="heart-icon" /> by your friend Karthik
            </p>
            <p style={{ fontWeight: 'bold', fontSize: '1.5rem', color: '#ff4500', marginTop: '1rem', fontStyle: 'italic' }}>
                Benki 🔥
            </p>
        </footer>
    );
}
