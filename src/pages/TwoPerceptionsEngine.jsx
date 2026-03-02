import React, { useState } from 'react';
import { SplitSquareHorizontal, UserCheck, UserX, AlertTriangle, MessageSquare, Waypoints, ChevronRight } from 'lucide-react';
import './TwoPerceptionsEngine.css';

export default function TwoPerceptionsEngine() {
    const [formData, setFormData] = useState({
        event: '',
        charA: '',
        charB: ''
    });

    const [isGenerating, setIsGenerating] = useState(false);
    const [results, setResults] = useState(null);

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setResults({
                sceneA: 'Character A sees the event as a deliberate act of sabotage. They notice B smirking. The room feels intensely claustrophobic, the lighting harsh and accusing.',
                sceneB: 'Character B sees the event as a tragic misunderstanding. They were trying to smile reassuringly to hide their own panic. The room feels cavernous, the silence deafening.',
                misunderstanding: 'The smirk vs. the reassuring smile.',
                confrontation: "A: 'You set me up! You couldn't handle me succeeding without you.'\nB: 'Set you up? I was trying to fall on the sword so you wouldn't have to!'",
                twist: 'They are both wrong. The event was entirely orchestrated by a third party they both trust implicitly.'
            });
            setIsGenerating(false);
        }, 1500);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="perceptions-container animate-fade-in">
            <header className="page-header">
                <h2 className="gold-text">2 Perceptions Story Engine</h2>
                <p>A dual-perspective storytelling tool focusing on moral ambiguity and emotional depth.</p>
            </header>

            <div className="perceptions-grid">
                <div className="input-section glass-panel">
                    <div className="panel-header">
                        <SplitSquareHorizontal size={18} className="gold-text" />
                        <h3>Narrative Inputs</h3>
                    </div>

                    <div className="form-group">
                        <label>Shared Event (The Catalyst)</label>
                        <textarea rows={2} name="event" placeholder="e.g., A car accident, a promotion, a lie discovered." onChange={handleChange} />
                    </div>

                    <div className="form-group">
                        <label>Character A's Core Belief</label>
                        <input type="text" name="charA" placeholder="e.g., Trust no one but yourself." onChange={handleChange} />
                    </div>

                    <div className="form-group">
                        <label>Character B's Core Belief</label>
                        <input type="text" name="charB" placeholder="e.g., Loyalty over logic." onChange={handleChange} />
                    </div>

                    <button
                        className="btn-primary generate-btn"
                        onClick={handleGenerate}
                        disabled={isGenerating}
                    >
                        {isGenerating ? 'Fracturing Reality...' : 'GENERATE DUAL PERSPECTIVES'}
                        {!isGenerating && <ChevronRight size={18} />}
                    </button>
                </div>
            </div>

            {results && (
                <div className="split-results-container animate-fade-in">
                    <div className="split-scenes">
                        <div className="scene-view char-a glass-panel">
                            <div className="scene-header">
                                <UserCheck size={20} />
                                <h4>Perspective A</h4>
                            </div>
                            <p>{results.sceneA}</p>
                        </div>

                        <div className="scene-view char-b glass-panel">
                            <div className="scene-header">
                                <UserX size={20} />
                                <h4>Perspective B</h4>
                            </div>
                            <p>{results.sceneB}</p>
                        </div>
                    </div>

                    <div className="synthesis-section glass-panel">
                        <div className="synthesis-card">
                            <div className="card-header">
                                <AlertTriangle size={18} className="gold-text" />
                                <h5>The Core Misunderstanding</h5>
                            </div>
                            <p>{results.misunderstanding}</p>
                        </div>

                        <div className="synthesis-card">
                            <div className="card-header">
                                <MessageSquare size={18} className="gold-text" />
                                <h5>Confrontation Dialogue</h5>
                            </div>
                            <div className="dialogue-block">
                                {results.confrontation.split('\n').map((line, i) => (
                                    <p key={i}>{line}</p>
                                ))}
                            </div>
                        </div>

                        <div className="synthesis-card twist">
                            <div className="card-header">
                                <Waypoints size={18} className="danger-text" />
                                <h5 className="danger-text">The Twist Ending</h5>
                            </div>
                            <p>{results.twist}</p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
