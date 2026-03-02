import React, { useEffect, useState } from 'react';
import { Video } from 'lucide-react';
import './TreeAnimation.css';

export default function TreeAnimation({ onComplete }) {
    const [animationState, setAnimationState] = useState('');

    useEffect(() => {
        // Phase 1: Fade-in instantly triggers on render
        const init = setTimeout(() => {
            setAnimationState('fade-in');
        }, 50);

        // Phase 2: Fade-out logic
        const fadeOut = setTimeout(() => {
            setAnimationState('fade-out');
        }, 1200);

        // Phase 3: Cleanup / Remove block from actual application
        const finish = setTimeout(() => {
            onComplete();
        }, 2000);

        return () => {
            clearTimeout(init);
            clearTimeout(fadeOut);
            clearTimeout(finish);
        };
    }, [onComplete]);

    return (
        <div className={`splash-container ${animationState}`}>
            <div className="splash-content">
                <Video size={120} className="gold-text cinematic-camera" strokeWidth={1.5} />
                <h1 className="splash-title">SUTRAM</h1>
            </div>
        </div>
    );
}
