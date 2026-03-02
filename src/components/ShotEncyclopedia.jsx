import React, { useState } from 'react';
import { BookOpen } from 'lucide-react';
import './ShotEncyclopedia.css';

const shotCategories = {
    'Classic Shots': [
        { name: 'Extreme Wide Shot', def: 'Captures the subject from a massive distance, emphasizing surroundings.', emotional: 'Isolation, insignificance, epic scale.', avoid: 'When character emotion or dialogue is the primary focus.' },
        { name: 'Wide Shot', def: 'Shows the entire subject and their surrounding environment.', emotional: 'Context, scale, isolation or belonging.', avoid: 'When intimacy or micro-expressions are needed.' },
        { name: 'Medium Shot', def: 'Frames the subject from the waist up.', emotional: 'Balanced, conversational, grounded.', avoid: 'When emphasizing the vastness of the setting.' },
        { name: 'Close-Up', def: 'Tightly frames a person or object.', emotional: 'Intimacy, empathy, tension, revealing inner thoughts.', avoid: 'Overuse can cause claustrophobia or lose environmental context.' },
        { name: 'Extreme Close-Up', def: 'Fills the frame with a detail, like eyes or a trembling hand.', emotional: 'Intense scrutiny, panic, realization, claustrophobia.', avoid: 'When spatial relationship to others matters.' },
        { name: 'Over-the-Shoulder', def: 'Looking from behind a person at the subject.', emotional: 'Connection, confrontation, shared perspective.', avoid: 'When the scene requires a completely objective view.' },
        { name: 'Point of View (POV)', def: 'Shows exactly what a character is looking at.', emotional: 'Absolute immersion, empathy, or voyeuristic dread.', avoid: 'When the audience should know more than the character.' }
    ],
    'Movement Shots': [
        { name: 'Dolly', def: 'Camera moves smoothly on tracks toward or away from subject.', emotional: 'Drawing the audience in, creating importance or realization.', avoid: 'Fast action that requires jitter or chaos.' },
        { name: 'Tracking / Steadicam', def: 'Camera moves alongside or follows the subject smoothly.', emotional: 'Momentum, journey, staying with the character physically.', avoid: 'Static, contemplative scenes.' },
        { name: 'Handheld', def: 'Camera held by operator (often on shoulder).', emotional: 'Documentary realism, chaos, anxiety, intimate immediacy.', avoid: 'Sleek, highly controlled or dream-like sequences.' },
        { name: 'Crane / Drone', def: 'Camera swoops vertically or flies over the scene.', emotional: 'Omniscience, grand reveals, finality, scope.', avoid: 'Intimate, grounded character moments.' },
        { name: 'Whip Pan', def: 'Extremely fast horizontal camera movement causing motion blur.', emotional: 'Frenetic energy, shock, connecting two actions instantly.', avoid: 'Slow, methodical psychological scenes.' }
    ],
    'Psychological Techniques': [
        { name: 'Dutch Angle', def: 'Camera is tilted to one side.', emotional: 'Unease, disorientation, madness, psychological imbalance.', avoid: 'Normal, stable narrative moments.' },
        { name: 'Dolly Zoom', def: 'Dollying forward while zooming out (or vice versa).', emotional: 'Vertigo, sudden horrific realization, world-shifting epiphany.', avoid: 'Standard reveals or low-stakes moments.' },
        { name: 'Slow Shutter Blur', def: 'Decreasing shutter speed to capture motion blur.', emotional: 'Drug trips, panic attacks, surreal memory recall.', avoid: 'Action sequences requiring crisp temporal clarity.' },
        { name: 'Rack Focus', def: 'Changing focus from one subject to another in the same shot.', emotional: 'Directing the mind, sudden shifting of priorities or threats.', avoid: 'When both subjects are equally important at all times.' },
        { name: 'SnorriCam', def: 'Camera rigged to the actor facing them as they move.', emotional: 'Extreme subjective panic, drunken stupor, tunnel vision.', avoid: 'Objective, calm storytelling.' },
        { name: 'Split Diopter', def: 'Half the lens focuses close, half focuses far simultaneously.', emotional: 'Unnatural link, creeping dread, omniscience.', avoid: 'When naturalistic depth of field is desired.' }
    ]
};

export default function ShotEncyclopedia() {
    const [activeTab, setActiveTab] = useState('Classic Shots');

    return (
        <div className="encyclopedia-section glass-panel">
            <div className="panel-header">
                <BookOpen size={18} className="gold-text" />
                <h3>Shot Encyclopedia</h3>
            </div>

            <div className="encyclopedia-tabs">
                {Object.keys(shotCategories).map(tab => (
                    <button
                        key={tab}
                        className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                        onClick={() => setActiveTab(tab)}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="encyclopedia-content">
                {shotCategories[activeTab].map(shot => (
                    <div key={shot.name} className="encyclopedia-card">
                        <div className="card-image-placeholder">
                            <span className="placeholder-text">{shot.name} Example</span>
                        </div>
                        <div className="card-details">
                            <h4>{shot.name}</h4>
                            <p><strong>Definition:</strong> {shot.def}</p>
                            <p className="gold-text"><strong>Emotional Usage:</strong> {shot.emotional}</p>
                            <p className="danger-text"><strong>When to Avoid:</strong> {shot.avoid}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
