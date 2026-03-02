import React, { useState } from 'react';
import { Activity, Zap, Clock, EyeOff, XOctagon, TrendingUp, ChevronRight } from 'lucide-react';
import './SceneTensionMeter.css';

export default function SceneTensionMeter() {
    const [sceneText, setSceneText] = useState('');
    const [isAnalyzing, setIsAnalyzing] = useState(false);
    const [results, setResults] = useState(null);

    const handleAnalyze = () => {
        if (!sceneText.trim()) return;
        setIsAnalyzing(true);

        setTimeout(() => {
            setResults({
                overall: 68,
                stakes: 75,
                intensity: 60,
                subtext: 45,
                urgency: 50,
                surprise: 80,
                suggestions: [
                    { icon: Clock, title: 'Add a Ticking Clock', desc: 'Give the protagonist a deadline. The bomb detonates in 3 minutes, not eventually.' },
                    { icon: TrendingUp, title: 'Add a Power Shift', desc: 'The character who seems in control at the start must lose it by the end.' },
                    { icon: EyeOff, title: 'Add Hidden Information', desc: 'One character knows a dangerous secret the others do not.' },
                    { icon: XOctagon, title: 'Cut the small talk', desc: 'Start the scene later and get straight to the conflict.' }
                ]
            });
            setIsAnalyzing(false);
        }, 1500);
    };

    const getMeterColor = (val) => {
        if (val < 40) return '#a1a1aa'; // low
        if (val < 70) return '#d4af37'; // medium (gold)
        return '#cf3535'; // high (danger)
    };

    return (
        <div className="tension-container animate-fade-in">
            <header className="page-header">
                <h2 className="gold-text">Scene Tension Meter</h2>
                <p>Analyze stakes, emotional intensity, and subtext to maximize narrative pressure.</p>
            </header>

            <div className="tension-grid">
                <div className="input-section glass-panel">
                    <div className="panel-header">
                        <Activity size={18} className="gold-text" />
                        <h3>Script Scanner</h3>
                    </div>

                    <div className="form-group">
                        <label>Paste Scene Text or Dialogue</label>
                        <textarea
                            rows={12}
                            placeholder="INT. INTERROGATION ROOM - NIGHT&#10;&#10;DETECTIVE&#10;Where were you on the night of the 14th?..."
                            value={sceneText}
                            onChange={(e) => setSceneText(e.target.value)}
                        />
                    </div>

                    <button
                        className="btn-primary"
                        style={{ width: '100%', display: 'flex', gap: '0.5rem', justifyContent: 'center' }}
                        onClick={handleAnalyze}
                        disabled={isAnalyzing}
                    >
                        {isAnalyzing ? 'Scanning Tension Vectors...' : 'ANALYZE TENSION'}
                        {!isAnalyzing && <ChevronRight size={18} />}
                    </button>
                </div>

                {results && (
                    <div className="results-section glass-panel animate-fade-in">
                        <div className="panel-header">
                            <Zap size={18} className="gold-text" />
                            <h3>Tension Analysis</h3>
                        </div>

                        <div className="overall-meter">
                            <div className="meter-label">
                                <span>Overall Tension Score</span>
                                <span className="score-value" style={{ color: getMeterColor(results.overall) }}>{results.overall} / 100</span>
                            </div>
                            <div className="meter-track">
                                <div
                                    className="meter-fill gradient-danger"
                                    style={{ width: `${results.overall}%`, background: `linear-gradient(90deg, #d4af37, ${getMeterColor(results.overall)})` }}
                                ></div>
                            </div>
                        </div>

                        <div className="metrics-grid">
                            <div className="metric-item">
                                <div className="metric-header">
                                    <span>Stakes</span>
                                    <span>{results.stakes}%</span>
                                </div>
                                <div className="mini-track"><div className="mini-fill" style={{ width: `${results.stakes}%`, background: getMeterColor(results.stakes) }}></div></div>
                            </div>
                            <div className="metric-item">
                                <div className="metric-header">
                                    <span>Emotional Intensity</span>
                                    <span>{results.intensity}%</span>
                                </div>
                                <div className="mini-track"><div className="mini-fill" style={{ width: `${results.intensity}%`, background: getMeterColor(results.intensity) }}></div></div>
                            </div>
                            <div className="metric-item">
                                <div className="metric-header">
                                    <span>Urgency</span>
                                    <span>{results.urgency}%</span>
                                </div>
                                <div className="mini-track"><div className="mini-fill" style={{ width: `${results.urgency}%`, background: getMeterColor(results.urgency) }}></div></div>
                            </div>
                            <div className="metric-item">
                                <div className="metric-header">
                                    <span>Subtext Depth</span>
                                    <span>{results.subtext}%</span>
                                </div>
                                <div className="mini-track"><div className="mini-fill" style={{ width: `${results.subtext}%`, background: getMeterColor(results.subtext) }}></div></div>
                            </div>
                        </div>

                        <div className="suggestions-section">
                            <h4>How to Increase Tension:</h4>
                            <div className="suggestion-list">
                                {results.suggestions.map((s, idx) => {
                                    const Icon = s.icon;
                                    return (
                                        <div key={idx} className="suggestion-card">
                                            <Icon size={20} className="gold-text suggestion-icon" />
                                            <div className="suggestion-content">
                                                <h5>{s.title}</h5>
                                                <p>{s.desc}</p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
