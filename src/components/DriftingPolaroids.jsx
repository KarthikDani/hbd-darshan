import React, { useState, useEffect } from 'react';

export default function DriftingPolaroids({ onComplete }) {
    const [polaroids, setPolaroids] = useState([]);
    const [collected, setCollected] = useState(0);

    const totalPolaroids = 4;

    useEffect(() => {
        // Generate scattered polaroids
        const newPolaroids = Array.from({ length: totalPolaroids }).map((_, idx) => ({
            id: idx,
            top: `${20 + Math.random() * 50}%`,
            left: `${15 + Math.random() * 60}%`,
            rotation: `${-20 + Math.random() * 40}deg`,
            collected: false,
            text: ["Late nights", "Stupid jokes", "Exam stress", "Good times"][idx]
        }));
        setPolaroids(newPolaroids);
    }, []);

    const handleCatch = (id) => {
        setPolaroids(prev => prev.map(p => {
            if (p.id === id && !p.collected) {
                setCollected(c => c + 1);
                return { ...p, collected: true };
            }
            return p;
        }));
    };

    useEffect(() => {
        if (collected === totalPolaroids) {
            setTimeout(() => {
                onComplete();
            }, 2000);
        }
    }, [collected, onComplete]);

    return (
        <div className="polaroid-catcher-container">
            <h2 className="section-title" style={{ marginTop: '2rem' }}>
                {collected === totalPolaroids ? "Memories collected! ✨" : "Quick! Catch the floating memories before you open your gifts!"}
            </h2>
            <div className="polaroid-area">
                {polaroids.map(p => (
                    <div
                        key={p.id}
                        className={`drifting-polaroid ${p.collected ? 'caught' : ''}`}
                        style={{
                            top: p.top,
                            left: p.left,
                            '--rot': p.rotation
                        }}
                        onClick={() => handleCatch(p.id)}
                    >
                        <div className="polaroid-img-placeholder">📸</div>
                        <p className="polaroid-caption">{p.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
