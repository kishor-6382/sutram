import React, { useState } from 'react';
import { Camera, Film, Settings, ChevronRight } from 'lucide-react';
import ShotEncyclopedia from '../components/ShotEncyclopedia';
import './VisualSceneTranslator.css';

export default function VisualSceneTranslator() {
    const [sceneText, setSceneText] = useState('');
    const [genre, setGenre] = useState('Thriller');
    const [budget, setBudget] = useState('Indie');
    const [style, setStyle] = useState('Stylized');
    const [isTranslating, setIsTranslating] = useState(false);
    const [results, setResults] = useState(null);

    const handleTranslate = () => {
        if (!sceneText.trim()) return;
        setIsTranslating(true);

        // Simulate AI Processing
        setTimeout(() => {
            setResults({
                shots: [
                    { type: 'Wide Shot (Establishing)', angles: 'High Angle', movement: 'Slow Push-in', duration: '5s', desc: 'Establishes the isolation of the character in the space.' },
                    { type: 'Medium Close-Up', angles: 'Eye-level', movement: 'Static', duration: '3s', desc: 'Focuses on the micro-expression of realization.' },
                    { type: 'Extreme Close-Up', angles: 'Low Angle', movement: 'Handheld', duration: '2s', desc: 'Creates tension and impending panic.' },
                ],
                lighting: 'High contrast, deep shadows (Chiaroscuro), practical lamp as key light.',
                colorPalette: ['#0B132B', '#1C2541', '#3A506B', '#D4AF37'],
                rhythm: 'Slow continuous build, ending with a Smash Cut to black.',
                sound: 'Low frequency hum (sub-bass), isolated ticking clock, sudden silence before the cut.',
                references: ['Prisoners (2013)', 'Se7en (1995)', 'Zodiac (2007)']
            });
            setIsTranslating(false);
        }, 1500);
    };

    return (
        <div className="translator-container animate-fade-in">
            <header className="page-header">
                <h2 className="gold-text">Visual Scene Translator</h2>
                <p>Convert written scenes into cinematic visual grammar.</p>
            </header>

            <div className="translator-grid">
                <div className="input-section glass-panel">
                    <div className="panel-header">
                        <Settings size={18} className="gold-text" />
                        <h3>Scene Parameters</h3>
                    </div>

                    <div className="form-group row">
                        <div className="select-wrapper">
                            <label>Genre</label>
                            <select value={genre} onChange={(e) => setGenre(e.target.value)}>
                                <option>Thriller</option>
                                <option>Sci-Fi</option>
                                <option>Drama</option>
                                <option>Horror</option>
                                <option>Action</option>
                            </select>
                        </div>
                        <div className="select-wrapper">
                            <label>Budget Level</label>
                            <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                                <option>No Budget</option>
                                <option>Indie</option>
                                <option>Commercial</option>
                                <option>Studio</option>
                            </select>
                        </div>
                        <div className="select-wrapper">
                            <label>Style</label>
                            <select value={style} onChange={(e) => setStyle(e.target.value)}>
                                <option>Realistic</option>
                                <option>Stylized</option>
                                <option>Commercial</option>
                                <option>Art Film</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Script Scene</label>
                        <textarea
                            rows={8}
                            placeholder="Paste your scene description and dialogue here..."
                            value={sceneText}
                            onChange={(e) => setSceneText(e.target.value)}
                        />
                    </div>

                    <button
                        className="btn-primary translate-btn"
                        onClick={handleTranslate}
                        disabled={isTranslating}
                    >
                        {isTranslating ? 'Analyzing Cinematic Grammar...' : 'TRANSLATE TO VISUALS'}
                        {!isTranslating && <ChevronRight size={18} />}
                    </button>
                </div>

                {results && (
                    <div className="results-section glass-panel animate-fade-in">
                        <div className="panel-header">
                            <Film size={18} className="gold-text" />
                            <h3>Cinematic Blueprint</h3>
                        </div>

                        <div className="results-content">
                            <h4>Shot Breakdown</h4>
                            <div className="shot-list">
                                {results.shots.map((shot, idx) => (
                                    <div key={idx} className="shot-item">
                                        <div className="shot-number">{idx + 1}</div>
                                        <div className="shot-details">
                                            <h5>{shot.type}</h5>
                                            <p className="shot-meta">{shot.angles} • {shot.movement} • {shot.duration}</p>
                                            <p className="shot-desc">{shot.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="creative-aspects">
                                <div className="aspect-card">
                                    <h5>Lighting Plan</h5>
                                    <p>{results.lighting}</p>
                                </div>
                                <div className="aspect-card">
                                    <h5>Editing Rhythm</h5>
                                    <p>{results.rhythm}</p>
                                </div>
                                <div className="aspect-card">
                                    <h5>Sound Design</h5>
                                    <p>{results.sound}</p>
                                </div>
                                <div className="aspect-card">
                                    <h5>Color Palette</h5>
                                    <div className="color-swatches">
                                        {results.colorPalette.map(color => (
                                            <div key={color} className="swatch" style={{ backgroundColor: color }}>
                                                <span>{color}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="references">
                                <h5>Reference Films to Study</h5>
                                <ul>
                                    {results.references.map(ref => <li key={ref}>{ref}</li>)}
                                </ul>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <ShotEncyclopedia />
        </div>
    );
}
