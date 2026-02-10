import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

const Stitchy = ({ emotion = 'smile', message, size = 'md' }) => {
    const [isBlinking, setIsBlinking] = useState(false);

    useEffect(() => {
        const blinkInterval = setInterval(() => {
            setIsBlinking(true);
            setTimeout(() => setIsBlinking(false), 150);
        }, 4000);
        return () => clearInterval(blinkInterval);
    }, []);

    const sizeClass = `stitchy-${size}`;

    return (
        <div className={`stitchy-container ${sizeClass} floating-loop`}>
            {message && (
                <div className="stitchy-bubble fade-in">
                    <MessageCircle size={14} className="bubble-dot" />
                    <p>{message}</p>
                </div>
            )}
            <div className={`stitchy-character bird emotion-${emotion}`}>
                {emotion === 'happy' && <div className="chirp-text">Chirp! Chirp!</div>}
                {emotion === 'wow' && <div className="chirp-text">WOW! ✨</div>}
                {emotion === 'love' && <div className="chirp-text">Fantastic! ❤️</div>}
                {emotion === 'smart' && <div className="chirp-text">Perfect! 💡</div>}
                {emotion === 'think' && <div className="chirp-text">Hmm... 🤔</div>}
                {emotion === 'excited' && <div className="chirp-text">WOO-HOO!! 🎉</div>}
                {emotion === 'sad' && <div className="chirp-text">Cheer up... 💧</div>}
                <div className="bird-body">
                    <div className="bird-wings">
                        <div className="wing left-wing"></div>
                        <div className="wing right-wing"></div>
                    </div>
                    <div className="bird-face">
                        <div className="bird-eyes">
                            <div className={`bird-eye ${isBlinking ? 'blink' : ''}`}></div>
                            <div className={`bird-eye ${isBlinking ? 'blink' : ''}`}></div>
                        </div>
                        <div className={`bird-beak ${emotion}`}></div>
                    </div>
                    <div className="bird-tail"></div>
                </div>
                <div className="bird-shadow"></div>
            </div>
        </div>
    );
};

export default Stitchy;
