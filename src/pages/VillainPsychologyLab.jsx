import React, { useState } from 'react';
import { Ghost, ShieldAlert, Crosshair, HeartCrack, Mic2, ChevronRight, Skull } from 'lucide-react';
import './VillainPsychologyLab.css';

export default function VillainPsychologyLab() {
    const [formData, setFormData] = useState({
        trauma: '',
        fear: '',
        philosophy: '',
        obsession: '',
        weakness: ''
    });

    const [isGenerating, setIsGenerating] = useState(false);
    const [results, setResults] = useState(null);

    const handleGenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setResults({
                wound: 'A deep-seated belief that love is synonymous with betrayal, forged when their protector abandoned them.',
                logic: 'If everyone is capable of betrayal, then control is the only true form of peace. They are hurting people to "save" them from uncertainty.',
                symbolic: 'A broken pocket watch that stopped at the exact moment of their childhood trauma. They obsessively try to fix it, but refuse to replace the broken parts.',
                mirror: 'Like the hero, they both want to protect the innocent. But the villain believes innocence is a disease that must be eradicated to prevent suffering.',
                monologue: "You look at me and see a monster. But I look at you and see a child playing with fire. If I burn the world down, it's only to keep you warm."
            });
            setIsGenerating(false);
        }, 1500);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="villain-container animate-fade-in">
            <header className="page-header">
                <h2 className="danger-text" style={{ textShadow: '0 0 15px rgba(207, 53, 53, 0.4)' }}>Villain Psychology Lab</h2>
                <p>A trauma-based villain creation engine. Forge morally complex, deeply scarred antagonists.</p>
            </header>

            <div className="villain-grid">
                <div className="input-section glass-panel villain-theme">
                    <div className="panel-header">
                        <Skull size={18} className="danger-text" />
                        <h3 style={{ color: 'var(--color-danger)' }}>Trauma Inputs</h3>
                    </div>

                    <div className="form-group row">
                        <div className="select-wrapper">
                            <label>Childhood Trauma</label>
                            <input type="text" name="trauma" placeholder="What broke them?" onChange={handleChange} />
                        </div>
                        <div className="select-wrapper">
                            <label>Deepest Fear</label>
                            <input type="text" name="fear" placeholder="What are they hiding from?" onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Core Philosophy</label>
                        <textarea rows={2} name="philosophy" placeholder="How do they justify their actions?" onChange={handleChange} />
                    </div>

                    <div className="form-group row">
                        <div className="select-wrapper">
                            <label>Dangerous Obsession</label>
                            <input type="text" name="obsession" placeholder="The thing they cannot let go of" onChange={handleChange} />
                        </div>
                        <div className="select-wrapper">
                            <label>Fatal Weakness</label>
                            <input type="text" name="weakness" placeholder="Their achilles heel (emotional/physical)" onChange={handleChange} />
                        </div>
                    </div>

                    <button
                        className="btn-danger generate-btn"
                        onClick={handleGenerate}
                        disabled={isGenerating}
                    >
                        {isGenerating ? 'Forging the Monster...' : 'BREATHE LIFE INTO THEM'}
                        {!isGenerating && <ChevronRight size={18} />}
                    </button>
                </div>

                {results && (
                    <div className="results-section glass-panel animate-fade-in villain-theme">
                        <div className="panel-header" style={{ borderBottomColor: 'rgba(207, 53, 53, 0.3)' }}>
                            <Ghost size={18} className="danger-text" />
                            <h3 style={{ color: 'var(--color-danger)' }}>Psychological Profile</h3>
                        </div>

                        <div className="results-content">
                            <div className="villain-card wound">
                                <div className="card-icon"><HeartCrack size={24} /></div>
                                <div>
                                    <h5>Core Wound</h5>
                                    <p>{results.wound}</p>
                                </div>
                            </div>

                            <div className="villain-card logic">
                                <div className="card-icon"><ShieldAlert size={24} /></div>
                                <div>
                                    <h5>Moral Logic & Mirror Trait</h5>
                                    <p><strong>Logic:</strong> {results.logic}</p>
                                    <p className="danger-text" style={{ marginTop: '0.5rem' }}><strong>Hero Mirror:</strong> {results.mirror}</p>
                                </div>
                            </div>

                            <div className="villain-card symbolic">
                                <div className="card-icon"><Crosshair size={24} /></div>
                                <div>
                                    <h5>Symbolic Object representation</h5>
                                    <p style={{ fontStyle: 'italic' }}>{results.symbolic}</p>
                                </div>
                            </div>

                            <div className="monologue-box">
                                <div className="panel-header" style={{ border: 'none', padding: 0, marginBottom: '1rem' }}>
                                    <Mic2 size={16} className="danger-text" />
                                    <h5 style={{ margin: 0, fontFamily: 'var(--font-sans)', textTransform: 'uppercase', color: '#fff' }}>Chilling Monologue</h5>
                                </div>
                                <p>"{results.monologue}"</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
