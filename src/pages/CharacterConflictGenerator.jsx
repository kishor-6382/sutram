import React, { useState } from 'react';
import { UserX, Brain, Zap, ShieldAlert, BookOpen, ChevronRight } from 'lucide-react';
import './CharacterConflictGenerator.css';

export default function CharacterConflictGenerator() {
    const [formData, setFormData] = useState({
        goal: '',
        fear: '',
        flaw: '',
        antagonist: '',
        theme: '',
        genre: 'Drama'
    });

    const [isGenerating, setIsGenerating] = useState(false);
    const [results, setResults] = useState(null);

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setResults({
                internal: 'The protagonist must betray their own rigid moral code to achieve the goal, forcing them to become the very thing they hate.',
                external: 'The antagonist controls the only resource the protagonist needs, turning every physical obstacle into an ideological battle.',
                philosophical: 'Does the end justify the means? Survival vs. Integrity.',
                trigger: 'A moment of unexpected mercy from the antagonist shatters the protagonist\'s worldview.',
                dilemma: 'Save the person they love and doom the mission, or sacrifice them to ensure victory. There is no third option.',
                dialogue: "You think you're different from me? You're not. You just hide your monster behind a badge."
            });
            setIsGenerating(false);
        }, 1500);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="conflict-container animate-fade-in">
            <header className="page-header">
                <h2 className="gold-text">Character Conflict Generator</h2>
                <p>A deep psychological character-building system for layered, intense drama.</p>
            </header>

            <div className="conflict-grid">
                <div className="input-section glass-panel">
                    <div className="panel-header">
                        <Brain size={18} className="gold-text" />
                        <h3>Psychological Inputs</h3>
                    </div>

                    <div className="form-group row">
                        <div className="select-wrapper">
                            <label>Genre</label>
                            <select name="genre" value={formData.genre} onChange={handleChange}>
                                <option>Drama</option>
                                <option>Thriller</option>
                                <option>Sci-Fi</option>
                            </select>
                        </div>
                        <div className="select-wrapper">
                            <label>Core Theme</label>
                            <input type="text" name="theme" placeholder="e.g., Revenge, Redemption" onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Protagonist's Conscious Goal</label>
                        <input type="text" name="goal" placeholder="What do they think they want?" onChange={handleChange} />
                    </div>

                    <div className="form-group row">
                        <div className="select-wrapper">
                            <label>Deepest Fear</label>
                            <input type="text" name="fear" placeholder="What paralyzes them?" onChange={handleChange} />
                        </div>
                        <div className="select-wrapper">
                            <label>Hidden Flaw</label>
                            <input type="text" name="flaw" placeholder="Their fatal character defect" onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Antagonist's Belief System</label>
                        <textarea rows={3} name="antagonist" placeholder="Why does the villain believe they are right?" onChange={handleChange} />
                    </div>

                    <button
                        className="btn-primary generate-btn"
                        onClick={handleGenerate}
                        disabled={isGenerating}
                    >
                        {isGenerating ? 'Synthesizing Psychology...' : 'GENERATE DEEP CONFLICT'}
                        {!isGenerating && <ChevronRight size={18} />}
                    </button>
                </div>

                {results && (
                    <div className="results-section glass-panel animate-fade-in">
                        <div className="panel-header">
                            <UserX size={18} className="gold-text" />
                            <h3>Psychological Profile Map</h3>
                        </div>

                        <div className="results-content">
                            <div className="conflict-card internal">
                                <div className="card-icon"><Brain size={24} /></div>
                                <div>
                                    <h5>Internal Conflict</h5>
                                    <p>{results.internal}</p>
                                </div>
                            </div>

                            <div className="conflict-card external">
                                <div className="card-icon"><Zap size={24} /></div>
                                <div>
                                    <h5>External & Philosophical Clash</h5>
                                    <p><strong>External:</strong> {results.external}</p>
                                    <p className="gold-text" style={{ marginTop: '0.5rem' }}><strong>Philosophy:</strong> {results.philosophical}</p>
                                </div>
                            </div>

                            <div className="conflict-card dilemma">
                                <div className="card-icon"><ShieldAlert size={24} /></div>
                                <div>
                                    <h5>The Moral Dilemma & Climax</h5>
                                    <p className="danger-text">{results.dilemma}</p>
                                    <p style={{ marginTop: '0.5rem' }}><strong>Emotional Trigger:</strong> {results.trigger}</p>
                                </div>
                            </div>

                            <div className="dialogue-box">
                                <div className="panel-header" style={{ border: 'none', padding: 0, marginBottom: '1rem' }}>
                                    <BookOpen size={16} className="gold-text" />
                                    <h5 style={{ margin: 0, fontFamily: 'var(--font-sans)', textTransform: 'uppercase' }}>Sample Dramatic Dialogue</h5>
                                </div>
                                <p>"{results.dialogue}"</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
