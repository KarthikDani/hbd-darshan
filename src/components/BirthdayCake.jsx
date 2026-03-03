import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import NightSky from './NightSky';

export default function BirthdayCake({ onComplete, onCandlesBlown }) {
    const [candles, setCandles] = useState([true, true, true]); // true = lit
    const [showSky, setShowSky] = useState(false);
    const [wished, setWished] = useState(false);

    const blowCandle = (index) => {
        if (!wished) {
            setCandles(prev => {
                const newCandles = [...prev];
                newCandles[index] = false;
                return newCandles;
            });
        }
    };

    useEffect(() => {
        if (!candles.includes(true) && !wished) {
            setWished(true);
            setTimeout(() => {
                if (onCandlesBlown) onCandlesBlown();
                fireConfetti();
                setTimeout(() => {
                    setShowSky(true);
                }, 3000);
            }, 500);
        }
    }, [candles, wished, onCandlesBlown]);

    const handleSkyComplete = () => {
        setShowSky(false);
        onComplete();
    };

    const fireConfetti = () => {
        defConfetti();
    };

    const defConfetti = () => {
        var count = 200;
        var defaults = {
            origin: { y: 0.7 }
        };

        function fire(particleRatio, opts) {
            confetti({
                ...defaults,
                ...opts,
                particleCount: Math.floor(count * particleRatio)
            });
        }

        fire(0.25, { spread: 26, startVelocity: 55 });
        fire(0.2, { spread: 60 });
        fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
        fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
        fire(0.1, { spread: 120, startVelocity: 45 });
    };

    return (
        <>
            {showSky && <NightSky onComplete={handleSkyComplete} />}
            <div className="cake-container" style={{ display: showSky ? 'none' : 'flex' }}>
                <h2 className="section-title">
                    {wished ? "Yayyy! 🎈" : "Tap the candles to blow them out!"}
                </h2>
                <div className="cake">
                    <div className="candles">
                        {candles.map((isLit, idx) => (
                            <div
                                key={idx}
                                className={`candle ${isLit ? 'lit' : 'out'}`}
                                onClick={() => blowCandle(idx)}
                            >
                                {isLit && <div className="flame"></div>}
                            </div>
                        ))}
                    </div>
                    <div className="cake-top"></div>
                    <div className="cake-bottom"></div>
                </div>
            </div>
        </>
    );
}
