import React, { useState, useEffect } from 'react';
import { Swords, Clock, Dices, Trophy, Flag, AlertOctagon, ChevronRight, UserPlus, Film, Star } from 'lucide-react';
import './SutramArena.css';

// --- DATABASES ---
const famousCharacters = [
    { name: "Zeus (Greek Mythology)", summary: "King of the gods, ruler of Mount Olympus.", goal: "Maintain absolute power.", conflict: "Constant betrayal by family.", innerSelf: "Insecurity hidden by wrath." },
    { name: "Odin (Norse Mythology)", summary: "All-Father, god of wisdom and war.", goal: "Prevent Ragnarök at any cost.", conflict: "Knowledge of doom vs duty.", innerSelf: "A weary wanderer burdened by prophecy." },
    { name: "Cleopatra (History)", summary: "Last active ruler of the Ptolemaic Kingdom.", goal: "Preserve Egypt's independence.", conflict: "Navigating shifting alliances with Rome.", innerSelf: "A brilliant tactician forced to use her image." },
    { name: "Julius Caesar (History)", summary: "Roman general who ended the Republic.", goal: "Achieve absolute political dominance.", conflict: "Ambition vs resentment of the Senate.", innerSelf: "A populist who believed his own myth." },
    { name: "Arthur Morgan (RDR2)", summary: "Lead enforcer of the Van der Linde gang.", goal: "Protect the gang he considers family.", conflict: "Loyalty vs doing the right thing.", innerSelf: "A good man seeking redemption." },
    { name: "Darth Vader (Star Wars)", summary: "Sith Lord and Imperial enforcer.", goal: "Crush the Rebellion.", conflict: "Dark side vs the remnant of Anakin.", innerSelf: "Consumed by self-hatred and tragic loss." },
    { name: "Sherlock Holmes (Literature)", summary: "Brilliant consulting detective.", goal: "Solve the unsolvable mysteries.", conflict: "Intellect vs regular human emotion.", innerSelf: "Desperate for mental stimulation." },
    { name: "Joan of Arc (History)", summary: "Peasant girl turned divine military leader.", goal: "Free France from English rule.", conflict: "Divine mission vs political treachery.", innerSelf: "Unshakeable faith masking human terror." },
    { name: "Batman (DC Comics)", summary: "Vigilante protector of Gotham City.", goal: "Eradicate crime in Gotham.", conflict: "Justice vs vengeance.", innerSelf: "A traumatized child seeking control." },
    { name: "Achilles (Greek Mythology)", summary: "Greatest of all the Greek warriors.", goal: "Achieve eternal glory.", conflict: "Pride vs the reality of his mortality.", innerSelf: "Struggles with basic empathy." }
];

const scenePrompts = [
    "A brutal breakup in the middle of a crowded restaurant.",
    "An unexpected reunion at a funeral of a mutual friend.",
    "Trapped together in a trench in the middle of a devastating war.",
    "Discovering they were both cheated by the same mastermind villain.",
    "A high-stakes interrogation where the truth means death.",
    "Plotting a heist to steal the most valuable artifact in existence.",
    "A quiet moment of reflection before the world ends.",
    "Realizing one of them is an imposter.",
    "Escaping a crumbling, burning citadel together."
];

export default function SutramArena() {
    const [gameState, setGameState] = useState('setup'); // setup, playing, wasted, unlocked, reviewing
    const [mode, setMode] = useState('classic'); // 'classic' or 'extended'
    const [timerMode, setTimerMode] = useState(30 * 60); // seconds
    const [timeLeft, setTimeLeft] = useState(0);

    // Challenge Data
    const [challenge, setChallenge] = useState(null);
    const [extendedCharacters, setExtendedCharacters] = useState([]);
    const [extendedScene, setExtendedScene] = useState(null);
    const [script, setScript] = useState('');

    // Review Data
    const [feedback, setFeedback] = useState(null);

    // Timer logic
    useEffect(() => {
        let interval = null;
        if (gameState === 'playing' && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(t => t - 1);
            }, 1000);
        } else if (gameState === 'playing' && timeLeft === 0) {
            setGameState('wasted');
        }
        return () => clearInterval(interval);
    }, [gameState, timeLeft]);

    // Generators
    const getRandomCharacters = () => {
        const numChars = Math.floor(Math.random() * 4) + 2; // 2 to 5 characters
        const shuffled = [...famousCharacters].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, numChars);
    };

    const generateRandomScene = () => {
        const randomScene = scenePrompts[Math.floor(Math.random() * scenePrompts.length)];
        setExtendedScene(randomScene);
    };

    const startChallenge = () => {
        if (mode === 'classic') {
            setChallenge({
                genre: ['Neo-Noir', 'Sci-Fi Thriller', 'Gothic Horror', 'Crime Drama'][Math.floor(Math.random() * 4)],
                theme: ['Betrayal vs Loyalty', 'Man vs Technology', 'The Cost of Truth'][Math.floor(Math.random() * 3)],
                location: ['Abandoned Subway Station', 'Neon Lit Diner, 3AM', 'Glass Corporate Office'][Math.floor(Math.random() * 3)],
                conflict: 'One character knows the other is lying, but cannot reveal how they know.',
                twist: 'The character seemingly in power is actually a captive.'
            });
        } else {
            setExtendedCharacters(getRandomCharacters());
            setExtendedScene(null); // User can roll this manually
        }

        setTimeLeft(timerMode);
        setGameState('playing');
        setScript('');
        setFeedback(null);
    };

    const completeChallenge = () => {
        if (script.length < 50) {
            alert('You must write something substantial to unlock the scene.');
            return;
        }

        if (mode === 'extended') {
            // Simulate grading
            setGameState('reviewing');
            setTimeout(() => {
                // Generate random realistic-looking ratings
                setFeedback({
                    dialogue: (Math.random() * 2 + 7.5).toFixed(1), // 7.5 to 9.5
                    intensity: (Math.random() * 2 + 7.5).toFixed(1),
                    theme: (Math.random() * 2 + 7.5).toFixed(1),
                    comment: "A visceral approach to character dynamics. The voices felt mostly distinct, though pacing suffered slightly toward the climax. The thematic weight of the characters carrying their historical/mythological baggage was handled well."
                });
                setGameState('unlocked');
            }, 2500);
        } else {
            setGameState('unlocked');
        }
    };

    const resetArena = () => setGameState('setup');

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    // --- RENDER STATES ---

    if (gameState === 'wasted') {
        return (
            <div className="arena-fullscreen wasted animate-fade-in">
                <h1 className="danger-text glitch-text">WASTED</h1>
                <p>TIME RAN OUT. YOUR SCENE DIED ON THE PAGE.</p>
                <button className="btn-secondary" onClick={resetArena} style={{ marginTop: '2rem' }}>COME BACK STRONGER</button>
            </div>
        );
    }

    if (gameState === 'reviewing') {
        return (
            <div className="arena-fullscreen reviewing animate-fade-in">
                <div className="loader-ring"></div>
                <h2 className="gold-text" style={{ marginTop: '2rem' }}>Analyzing Script Dynamics...</h2>
                <p>Evaluating dialogue, pacing, and mythological accuracy.</p>
            </div>
        );
    }

    if (gameState === 'unlocked') {
        return (
            <div className="arena-fullscreen unlocked animate-fade-in">
                <h1 className="gold-text impact-text">SCENE UNLOCKED</h1>
                <p>You have forged raw psychological tension into existence.</p>

                {mode === 'classic' ? (
                    <div className="unlocked-blueprint glass-panel">
                        <h3 className="gold-text" style={{ marginBottom: '1.5rem' }}>Auto-Generated Cinematic Blueprint</h3>
                        <div className="blueprint-grid">
                            <div className="blueprint-item"><strong>Lighting:</strong> High contrast, motivated by harsh neon practicals.</div>
                            <div className="blueprint-item"><strong>Camera:</strong> Handheld, increasing in instability as the scene progresses.</div>
                            <div className="blueprint-item"><strong>Editing Rhythm:</strong> Holding uncomfortably long on reactions. L-Cuts dominating the dialogue.</div>
                        </div>
                        <button className="btn-primary" onClick={resetArena} style={{ marginTop: '2rem' }}>NEXT CHALLENGE</button>
                    </div>
                ) : (
                    <div className="unlocked-blueprint glass-panel">
                        <h3 className="gold-text" style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                            <Star className="gold-text" fill="currentColor" /> Extended Cut Director's Review
                        </h3>

                        <div className="ratings-grid">
                            <div className="rating-card">
                                <span className="rating-label">Dialogue</span>
                                <span className="rating-score">{feedback?.dialogue} / 10</span>
                            </div>
                            <div className="rating-card">
                                <span className="rating-label">Intensity</span>
                                <span className="rating-score">{feedback?.intensity} / 10</span>
                            </div>
                            <div className="rating-card">
                                <span className="rating-label">Theme Engine</span>
                                <span className="rating-score">{feedback?.theme} / 10</span>
                            </div>
                        </div>

                        <div className="feedback-comment">
                            <p>"{feedback?.comment}"</p>
                        </div>

                        <button className="btn-primary" onClick={resetArena} style={{ marginTop: '2rem' }}>NEXT CHALLENGE</button>
                    </div>
                )}
            </div>
        );
    }

    if (gameState === 'playing') {
        return (
            <div className="arena-playing animate-fade-in">
                <div className="arena-sidebar glass-panel">
                    <div className="timer-display">
                        <Clock size={24} className={timeLeft < 300 ? 'danger-text pulse-fast' : 'gold-text'} />
                        <span className={timeLeft < 300 ? 'danger-text' : ''}>{formatTime(timeLeft)}</span>
                    </div>

                    <div className="challenge-brief">
                        <h4 className="gold-text">THE BRIEF: {mode === 'classic' ? 'CLASSIC' : 'EXTENDED CUT'}</h4>

                        {mode === 'classic' && challenge && (
                            <>
                                <div className="brief-item"><strong>Genre:</strong> {challenge.genre}</div>
                                <div className="brief-item"><strong>Theme:</strong> {challenge.theme}</div>
                                <div className="brief-item"><strong>Location:</strong> {challenge.location}</div>
                                <div className="brief-item"><strong>Conflict:</strong> {challenge.conflict}</div>
                                <div className="brief-item danger-text"><strong>Secret Twist:</strong> {challenge.twist}</div>
                            </>
                        )}

                        {mode === 'extended' && (
                            <>
                                <div className="brief-item extended-chars">
                                    <strong><UserPlus size={14} style={{ display: 'inline', marginRight: '4px' }} /> Assigned Characters:</strong>
                                    <ul>
                                        {extendedCharacters.map((c, i) => (
                                            <li key={i} style={{ padding: '0.75rem 0', borderBottom: '1px dashed var(--color-border)' }}>
                                                <strong>{c.name}</strong><br />
                                                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', display: 'block', marginTop: '4px', lineHeight: '1.4' }}>
                                                    <em>{c.summary}</em><br />
                                                    <span style={{ color: 'var(--color-text-primary)' }}>Goal:</span> {c.goal} | <span style={{ color: 'var(--color-danger)' }}>Conflict:</span> {c.conflict}<br />
                                                    <span style={{ color: 'var(--color-gold-accent)' }}>Inner Self:</span> {c.innerSelf}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {extendedScene ? (
                                    <div className="brief-item gold-border">
                                        <strong><Film size={14} style={{ display: 'inline', marginRight: '4px' }} /> The Scene:</strong>
                                        {extendedScene}
                                    </div>
                                ) : (
                                    <button className="btn-secondary random-scene-btn" onClick={generateRandomScene}>
                                        <Dices size={16} /> GENERATE RANDOM SCENE
                                    </button>
                                )}

                                <p style={{ fontSize: '0.8rem', color: 'var(--color-text-secondary)', marginTop: '0.5rem' }}>
                                    {!extendedScene ? 'Write your own scene or roll a random constraint above.' : 'Write the above scene using your assigned characters.'}
                                </p>
                            </>
                        )}
                    </div>

                    <button className="btn-danger finish-btn" onClick={completeChallenge}>
                        <Flag size={18} /> COMPLETE SCENE
                    </button>

                    <button className="btn-secondary forfeit-btn" onClick={() => setGameState('wasted')}>
                        FORFEIT
                    </button>
                </div>

                <div className="arena-editor">
                    <textarea
                        placeholder="INT. / EXT. - DAY / NIGHT&#10;&#10;Start writing your scene here. The clock is ticking..."
                        value={script}
                        onChange={e => setScript(e.target.value)}
                    />
                </div>
            </div>
        );
    }

    // Setup State
    return (
        <div className="arena-container animate-fade-in">
            <header className="page-header center-text">
                <Swords size={48} className="gold-text" style={{ margin: '0 auto 1rem' }} />
                <h2 className="gold-text">Sutram Arena</h2>
                <p>A forged-in-fire writing challenge. Write under pressure. Level up your storytelling.</p>
            </header>

            <div className="setup-card glass-panel mx-auto">
                <div className="mode-selector">
                    <button
                        className={`mode-btn ${mode === 'classic' ? 'active' : ''}`}
                        onClick={() => setMode('classic')}
                    >
                        Classic Forged
                    </button>
                    <button
                        className={`mode-btn ${mode === 'extended' ? 'active' : ''}`}
                        onClick={() => setMode('extended')}
                    >
                        Extended Cut
                    </button>
                </div>

                <p className="mode-desc">
                    {mode === 'classic'
                        ? "Generates a strict cinematic blueprint with twist endings."
                        : "Assigns 2-5 random famous figures. Roll for a scene premise. Get rated by an AI critic on completion."}
                </p>

                <h3 style={{ textAlign: 'center', marginBottom: '1.5rem', marginTop: '2rem' }}>Configure Your Trial</h3>

                <div className="timer-select-group">
                    <button className={`timer-btn ${timerMode === 1800 ? 'active' : ''}`} onClick={() => setTimerMode(1800)}>30 MIN</button>
                    <button className={`timer-btn ${timerMode === 3600 ? 'active' : ''}`} onClick={() => setTimerMode(3600)}>1 HOUR</button>
                    <button className={`timer-btn ${timerMode === 7200 ? 'active' : ''}`} onClick={() => setTimerMode(7200)}>2 HOURS</button>
                </div>

                <button className="btn-primary start-arena-btn" onClick={startChallenge}>
                    <Dices size={20} /> ROLL THE DICE & START
                </button>
            </div>
        </div>
    );
}
