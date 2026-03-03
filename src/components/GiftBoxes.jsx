import React, { useState } from 'react';

// Helper to darken the bottom of the gift boxes
const adjustColor = (color, amount) => {
    return '#' + color.replace(/^#/, '').replace(/../g, color => ('0' + Math.min(255, Math.max(0, parseInt(color, 16) + amount)).toString(16)).substr(-2));
}

export default function GiftBoxes({ onComplete }) {
    const [openedBoxes, setOpenedBoxes] = useState(Array(6).fill(false));

    const gifts = [
        { title: "The OE Exam Wingman 📚", desc: "I can't tutor you, but I will stay awake on call with you the night before the exam so you don't suffer alone. We WILL pass this.", color: "#FFB6C1" },
        { title: "One Free Rant Session 🗣️", desc: "Redeemable 24/7. You talk, I listen. Zero judgment, 100% agreement with whoever you're mad at.", color: "#87CEFA" },
        { title: "Playlist Dominance 🎵", desc: "You get full control of the aux cord during our next long drive. Even if it's that one song on repeat.", color: "#DDA0DD" },
        { title: "The Time Machine ⏳", desc: "Good for one 'Remember when we lived next door' storytelling session, complete with exaggerated details.", color: "#FFDAB9" },
        { title: "Aesthetic Consultant 📸", desc: "Free consultation for your next \"pint_r_stpanda\" photoshoot. I will literally hype you up and hold the reflector.", color: "#E0FFFF" },
        { title: "A Trip Down Memory Lane ✨", desc: "Unlock a secret gallery of pure aesthetic memories that I definitely didn't steal.", color: "#F0E68C" }
    ];

    const handleBoxClick = (idx) => {
        setOpenedBoxes(prev => {
            const newBoxes = [...prev];
            newBoxes[idx] = true;
            return newBoxes;
        });
    };

    return (
        <div className="gifts-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h2 className="section-title">Open Your Gifts!</h2>
            <p style={{ textAlign: 'center', marginBottom: '2rem' }}>Tap a box to see what's inside.</p>

            <div className="gifts-grid">
                {gifts.map((gift, idx) => (
                    <div key={idx} className={`gift-wrapper ${openedBoxes[idx] ? 'opened' : ''}`} onClick={() => handleBoxClick(idx)}>
                        {!openedBoxes[idx] ? (
                            <div className="gift-box">
                                <div className="gift-lid" style={{ backgroundColor: gift.color || '#FF6347' }}></div>
                                <div className="gift-body" style={{ backgroundColor: gift.color ? adjustColor(gift.color, -20) : '#FF7F50' }}>
                                    <div className="ribbon-v"></div>
                                    <div className="ribbon-h"></div>
                                </div>
                            </div>
                        ) : (
                            <div className="gift-card" style={{ borderTop: `5px solid ${gift.color || 'var(--accent-color)'}` }}>
                                <h3>{gift.title}</h3>
                                <p>{gift.desc}</p>
                            </div>
                        )}
                    </div>
                ))}
            </div>

            {openedBoxes.every(Boolean) && (
                <div style={{ marginTop: '3rem', animation: 'fadeIn 1s' }}>
                    <button className="continue-btn" onClick={onComplete}>Go to Memory Gallery ✨</button>
                </div>
            )}
        </div>
    );
}
