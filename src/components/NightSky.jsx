import React, { useState, useEffect } from 'react';

export default function NightSky({ onComplete }) {
    const [stars, setStars] = useState([]);
    const [timeLeft, setTimeLeft] = useState(30);

    useEffect(() => {

        // Generate random stars
        const newStars = Array.from({ length: 80 }).map(() => ({
            left: `${Math.random() * 100}vw`,
            top: `${Math.random() * 80}vh`,
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
            duration: `${Math.random() * 3 + 1}s`,
        }));
        setStars(newStars);

        // Auto-advance after 30 seconds
        const timer = setTimeout(() => {
            onComplete();
        }, 30000);

        // Countdown Timer Logic
        const countdownTimer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(countdownTimer);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            clearTimeout(timer);
            clearInterval(countdownTimer);
        };
    }, [onComplete]);

    return (
        <div className="night-sky-container">
            {stars.map((star, idx) => (
                <div
                    key={idx}
                    className="star"
                    style={{
                        left: star.left,
                        top: star.top,
                        width: star.width,
                        height: star.height,
                        '--twinkle-duration': star.duration
                    }}
                />
            ))}
            <div className="comet"></div>

            {/* Divine Presence: Aura, Krishna, Chant */}
            <div className="divine-aura"></div>

            {/* 
              Hand-coded inline SVG for a stylized, aesthetic Krishna silhouette playing a flute. 
              The SVG paths are carefully designed to look beautiful and fit the "Pinterest Panda" vibe. 
            */}
            <svg
                className="krishna-sprite"
                viewBox="0 0 100 150"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M50 80 Q55 90 50 120 L45 150 L55 150 Z" fill="#2E1A17" />
                <path d="M45 40 Q50 30 55 40 Q65 60 50 80 Q35 60 45 40" fill="#2E1A17" />
                <path d="M48 30 A15 15 0 1 1 52 30" fill="#2E1A17" />
                {/* Peacock feather */}
                <ellipse cx="58" cy="18" rx="6" ry="12" transform="rotate(30 58 18)" fill="#00A86B" />
                <ellipse cx="58" cy="18" rx="3" ry="6" transform="rotate(30 58 18)" fill="#1E90FF" />
                <ellipse cx="58" cy="18" rx="1.5" ry="3" transform="rotate(30 58 18)" fill="#FFD700" />
                {/* Flute */}
                <line x1="45" y1="42" x2="80" y2="35" stroke="#FFD700" strokeWidth="4" strokeLinecap="round" />
            </svg>

            {/* Distant Firecrackers */}
            <div className="divine-firecracker" style={{ left: '20%', color: '#FFD700', animationDelay: '0s' }}></div>
            <div className="divine-firecracker" style={{ left: '80%', color: '#FF4500', animationDelay: '1.5s' }}></div>
            <div className="divine-firecracker" style={{ left: '40%', color: '#00FA9A', animationDelay: '0.8s' }}></div>
            <div className="divine-firecracker" style={{ left: '60%', color: '#87CEEB', animationDelay: '2.2s' }}></div>

            <div className="grass-hill-2"></div>
            <div className="grass-hill"></div>

            {/* Nature Scenery */}
            <div className="tree" style={{ left: '10%', bottom: '20vh' }}></div>
            <div className="tree small" style={{ left: '18%', bottom: '22vh' }}></div>
            <div className="tree" style={{ right: '15%', bottom: '18vh', animationDelay: '1s' }}></div>
            <div className="tree small" style={{ right: '8%', bottom: '15vh', animationDelay: '2s' }}></div>

            {/* Glowing Cottages with Blessings */}
            <div className="cottage" style={{ left: '25%', bottom: '24vh' }}>
                <div className="cottage-window left"></div>
                <div className="cottage-window right"></div>
                <div className="cottage-blessing" style={{ animationDelay: '2s' }}>
                    "Happy Birthday Darshan! May your year be bright." ✨
                </div>
            </div>

            <div className="cottage" style={{ right: '30%', bottom: '20vh' }}>
                <div className="cottage-window left"></div>
                <div className="cottage-window right"></div>
                <div className="cottage-blessing" style={{ animationDelay: '6s' }}>
                    "Wishing you peace, joy, and cleared OEs!" 📚🤍
                </div>
            </div>

            <h1 className="wish-text">Make a wish...</h1>

            <div style={{
                position: 'fixed',
                bottom: '10px',
                right: '15px',
                color: 'rgba(255, 255, 255, 0.4)',
                fontSize: '0.8rem',
                fontFamily: 'Inter, sans-serif',
                zIndex: 100
            }}>
                Moving on in {timeLeft}s...
            </div>
        </div>
    );
}
