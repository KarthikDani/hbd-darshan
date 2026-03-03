import React, { useState } from 'react';

export default function Envelope({ onOpen }) {
    const [isOpen, setIsOpen] = useState(false);

    const handleOpen = () => {
        if (!isOpen) {
            setIsOpen(true);
            setTimeout(() => {
                onOpen();
            }, 3000);
        }
    };

    return (
        <div className="envelope-container">
            <div className={`envelope-wrapper ${isOpen ? 'open' : ''}`} onClick={handleOpen}>
                <div className="envelope">
                    <div className="envelope-flap"></div>
                    <div className="envelope-pocket"></div>
                    <div className="envelope-letter">
                        <div className="letter-content">
                            <h3>To my dear friend...</h3>
                        </div>
                    </div>
                </div>
                {!isOpen && <p className="envelope-hint">Tap to open</p>}
            </div>
        </div>
    );
}
