import React, { useState } from 'react';
import { Video, HeartPulse, MapPin, DollarSign, Timer, ChevronRight, PlayCircle } from 'lucide-react';
import './DirectorShotPlanner.css';

export default function DirectorShotPlanner() {
    const [formData, setFormData] = useState({
        emotion: 'Suspense',
        location: 'Interior - Night',
        budget: 'Indie',
        pace: 'Medium'
    });

    const [isGenerating, setIsGenerating] = useState(false);
    const [results, setResults] = useState(null);

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setResults({
                mood: 'High contrast, cool tones, deep shadows.',
                cameraStyle: 'Starts static, transitions to slow creeping dolly, ends in frantic handheld.',
                soundColor: 'Low frequency hum turning into sharp, piercing strings.',
                shots: [
                    { number: 1, type: 'Wide Establishing', desc: 'Symmetrical, static shot. The space dominates the character.', duration: '6s' },
                    { number: 2, type: 'Medium Shot', desc: 'Character enters the frame. Panning slowly to track them.', duration: '4s' },
                    { number: 3, type: 'Close-Up', desc: 'Focus on their hands, hesitating before acting.', duration: '3s' },
                    { number: 4, type: 'Insert Shot', desc: 'The object of focus (the weapon, the letter, the lock).', duration: '2s' },
                    { number: 5, type: 'MCU (Reaction)', desc: 'Character looks up, reacting to off-screen sound. Slight push-in.', duration: '3s' },
                    { number: 6, type: 'Dutch Angle', desc: 'POV or OTS showing the realization of danger. Camera tilted.', duration: '2s' },
                    { number: 7, type: 'Extreme Close-Up', desc: 'Eyes only. Smash cut to black before resolution.', duration: '1.5s' }
                ]
            });
            setIsGenerating(false);
        }, 1500);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="planner-container animate-fade-in">
            <header className="page-header">
                <h2 className="gold-text">Director Shot Planner</h2>
                <p>Construct a bulletproof 7-shot cinematic sequence tailored to your exact scene parameters.</p>
            </header>

            <div className="planner-grid">
                <div className="input-section glass-panel">
                    <div className="panel-header">
                        <Video size={18} className="gold-text" />
                        <h3>Sequence Parameters</h3>
                    </div>

                    <div className="form-group row">
                        <div className="select-wrapper">
                            <label><HeartPulse size={14} style={{ display: 'inline', marginRight: '4px' }} /> Emotion</label>
                            <select name="emotion" value={formData.emotion} onChange={handleChange}>
                                <option>Suspense</option>
                                <option>Love / Intimacy</option>
                                <option>Betrayal</option>
                                <option>Fear</option>
                                <option>Triumph</option>
                            </select>
                        </div>
                        <div className="select-wrapper">
                            <label><MapPin size={14} style={{ display: 'inline', marginRight: '4px' }} /> Location Type</label>
                            <select name="location" value={formData.location} onChange={handleChange}>
                                <option>Interior - Night</option>
                                <option>Interior - Day</option>
                                <option>Exterior - Night</option>
                                <option>Exterior - Day</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group row">
                        <div className="select-wrapper">
                            <label><DollarSign size={14} style={{ display: 'inline', marginRight: '4px' }} /> Budget Level</label>
                            <select name="budget" value={formData.budget} onChange={handleChange}>
                                <option>No Budget</option>
                                <option>Indie</option>
                                <option>Studio</option>
                            </select>
                        </div>
                        <div className="select-wrapper">
                            <label><Timer size={14} style={{ display: 'inline', marginRight: '4px' }} /> Editing Pace</label>
                            <select name="pace" value={formData.pace} onChange={handleChange}>
                                <option>Slow (Tarkovsky)</option>
                                <option>Medium (Fincher)</option>
                                <option>Fast (Greengrass)</option>
                            </select>
                        </div>
                    </div>

                    <button
                        className="btn-primary"
                        style={{ width: '100%', display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '1rem' }}
                        onClick={handleGenerate}
                        disabled={isGenerating}
                    >
                        {isGenerating ? 'Pre-visualizing Sequence...' : 'GENERATE 7-SHOT PLAN'}
                        {!isGenerating && <ChevronRight size={18} />}
                    </button>
                </div>

                {results && (
                    <div className="results-section glass-panel animate-fade-in">
                        <div className="panel-header">
                            <PlayCircle size={18} className="gold-text" />
                            <h3>The 7-Shot Sequence</h3>
                        </div>

                        <div className="overview-cards">
                            <div className="overview-card">
                                <span className="overview-label">Lighting Mood</span>
                                <span className="overview-value">{results.mood}</span>
                            </div>
                            <div className="overview-card">
                                <span className="overview-label">Camera Movement</span>
                                <span className="overview-value">{results.cameraStyle}</span>
                            </div>
                            <div className="overview-card">
                                <span className="overview-label">Sound Color</span>
                                <span className="overview-value">{results.soundColor}</span>
                            </div>
                        </div>

                        <div className="timeline-container">
                            {results.shots.map((shot, idx) => (
                                <div key={idx} className="timeline-item">
                                    <div className="timeline-number">{shot.number}</div>
                                    <div className="timeline-content">
                                        <div className="shot-header">
                                            <h4>{shot.type}</h4>
                                            <span className="duration-pill">{shot.duration}</span>
                                        </div>
                                        <p>{shot.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="btn-secondary" style={{ width: '100%', marginTop: '2rem' }}>
                            EXPORT SEQUENCE TO PDF
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
