import React, { useState } from 'react';
import { Film, Camera, Sun, Mic, Scissors, Search, ChevronRight, X } from 'lucide-react';
import './IndieDirectorToolkit.css';

const scenarios = [
    { id: 1, title: 'Emotional scene in one room', category: 'Drama', practical: 'Keep actors seated to lock their energy.', camera: 'Start medium, push to extreme close-ups over 3 minutes.', lighting: 'Single practical light source.', sound: 'Isolated sound (ticking clock) to emphasize isolation.', editing: 'Hold on reactions rather than the person speaking.' },
    { id: 2, title: 'Fight scene without stunt team', category: 'Action', practical: 'Focus on physical toll rather than complex choreography.', camera: 'Shoot tight. Handheld, close-ups of impacts.', lighting: 'High contrast. Hide faces in shadows to use doubles.', sound: 'Extremely loud, visceral impacts. Silence music entirely.', editing: 'Remove frames at the point of impact to make hits feel faster.' },
    { id: 3, title: 'Suspense without budget', category: 'Thriller', practical: 'Show audience danger, but hide it from character.', camera: 'Static, wide angles where threat is barely visible.', lighting: 'Use negative space. Leave large areas completely black.', sound: 'Sub-bass drone. Absolute silence before scare.', editing: 'L-Cuts to delay visual confirmation.' },
    { id: 4, title: 'How to fake night using day (Day for Night)', category: 'Technical', practical: 'Avoid shooting the sky. Shoot in shade.', camera: 'Underexpose by 2 stops. Shallow depth of field.', lighting: 'Bounce cool, soft light onto faces.', sound: 'Add nighttime ambient sounds (crickets, wind).', editing: 'Shift colors to cool blues. Crush blacks.' },
    { id: 5, title: 'Making a small room feel huge', category: 'Camera', practical: 'Remove clutter. Push furniture to edges.', camera: 'Use a wide-angle lens placed low in corners.', lighting: 'Light from outside windows.', sound: 'Add subtle reverb to dialogue.', editing: 'Cut less frequently. Let characters move through frame.' },
    { id: 6, title: 'Filming a car scene safely', category: 'Technical', practical: 'Park car in dark garage and simulate movement.', camera: 'Locked off inside. Slight shake from operator.', lighting: 'Sweep flashlights past windows to simulate streetlights.', sound: 'Record clean dialogue, mix in driving sounds later.', editing: 'Add subtle camera shake effects if needed.' },
    { id: 7, title: 'Creating a believable ghost / entity', category: 'Horror', practical: 'Use practical effects. Scarier in fringes of vision.', camera: 'Out of focus in deep background.', lighting: 'Silhouette the entity. Never show face clearly.', sound: 'Low frequency hums. Absence of sound before appearance.', editing: 'Hold on empty frames for too long. Make audience look for it.' },
    { id: 8, title: 'Simulating a hectic warzone', category: 'Action', practical: 'Focus entirely on immediate experience of 1-3 characters.', camera: 'Extreme handheld close-ups. Keep camera dirty.', lighting: 'Strobe lights/flares to simulate off-screen explosions.', sound: 'Overwhelming, chaotic sound design. Muddy mix.', editing: 'Chaotic cutting, intersperse slow-motion moments.' },
    { id: 9, title: 'Faking rain convincingly', category: 'Practical', practical: 'Focus rain just in the foreground and on the actors.', camera: 'Shoot against dark backgrounds so drops catch light.', lighting: 'Backlight the rain to make it visible.', sound: 'Foley heavy rain hits on varied surfaces.', editing: 'Add lightning flashes to distract from lack of depth.' },
    { id: 10, title: 'Executing a one-take sequence', category: 'Technical', practical: 'Rehearse until muscle memory takes over.', camera: 'Steadicam or wide angled handheld. Plan paths carefully.', lighting: 'Broad, consistent lighting across the entire space.', sound: 'Boom op must memorize exact choreography.', editing: 'Hide cuts in whip-pans or passing behind dark objects.' },
    { id: 11, title: 'Shooting a mirror scene without reflections', category: 'Camera', practical: 'Angle the mirror slightly down or away from camera.', camera: 'Shoot from a 45-degree angle alongside the actor.', lighting: 'Light the actor, keep the space behind camera dark.', sound: 'Standard dialogue mixing.', editing: 'Ensure eyeline matches between cutaways.' },
    { id: 12, title: 'Conveying passage of time', category: 'Editing', practical: 'Alter the set dressing progressively.', camera: 'Locked-off static shot of the same space.', lighting: 'Change lighting color temperature sequentially (Dawn/Day/Dusk).', sound: 'Crossfade distinct environmental soundscapes.', editing: 'Fast dissolves or jump cuts.' },
    { id: 13, title: 'Simulating zero gravity', category: 'Visuals', practical: 'Lean actors back on hidden supports, use slow, deliberate movements.', camera: 'Slowly rotate the camera lens on its axis.', lighting: 'Unmotivated, harsh, clinical lighting.', sound: 'Muffled, low-pass filter on all audio.', editing: 'Stretch time slightly, overlapping dissolves.' },
    { id: 14, title: 'Filming a believable death scene', category: 'Drama', practical: 'Less is more. A sudden stillness is more jarring than thrashing.', camera: 'Hold an unforgiving close-up.', lighting: 'Slowly dim or remove a key light to darken the eyes.', sound: 'Drop out all ambient noise, leaving only the final breath.', editing: 'Do not cut away immediately. Let the silence hang.' },
    { id: 15, title: 'The "Invisible" VFX makeup', category: 'Practical', practical: 'Apply dirt, sweat, and subtle bruising progressively.', camera: 'Use harsh top-lighting to emphasize contours and grime.', lighting: 'Avoid flat lighting; highlight the textures.', sound: 'Enhance the sound of ragged breathing or physical strain.', editing: 'Use reaction shots to sell the severity of the wounds.' },
    { id: 16, title: 'Faking a massive crowd', category: 'VFX', practical: 'Shoot groups of 5-10 people taking up different segments of the frame.', camera: 'Locked off completely. Do not move the camera.', lighting: 'Consistent, flat overcast lighting works best for comping.', sound: 'Record wild tracks of the small group cheering/talking, layer it 10x.', editing: 'Composite the different groups together in After Effects.' },
    { id: 17, title: 'Shooting through a keyhole/crack', category: 'Camera', practical: 'Build a physical foreground piece out of black cardboard.', camera: 'Shoot through the cutout on a longer lens (50mm+).', lighting: 'Keep the foreground completely in silhouette.', sound: 'Muffle the dialogue to sound like it’s coming through a wall.', editing: 'Add a slight vignette in post to emphasize the shape.' },
    { id: 18, title: 'The "Drug Trip" sequence', category: 'Visuals', practical: 'Use strange, non-euclidean props or vibrant colors on set.', camera: 'Snorricam, split diopters, and extreme wide lenses up close.', lighting: 'Unnatural colors (neon pinks, sickly greens) shifting rhythmically.', sound: 'Phaser effects, reversing dialogue, and rhythmic droning.', editing: 'Jump cuts, frame dropping, and reversing footage.' },
    { id: 19, title: 'Making an actor look instantly menacing', category: 'Lighting', practical: 'Have them lower their chin and look up through their eyebrows.', camera: 'Low angle, looking up at them.', lighting: 'Under-lighting (classic monster lighting) or harsh top-light hiding eyes in shadow.', sound: 'Introduce a low-frequency rumble when they enter the frame.', editing: 'Cut to them slightly earlier than expected.' },
    { id: 20, title: 'Shooting a phone conversation', category: 'Technical', practical: 'Have someone read the other lines off-camera for timing.', camera: 'Frame one character screen-left, the other screen-right.', lighting: 'Visually contrast the two environments (e.g., warm vs cool).', sound: 'Apply a "telephone EQ" filter to the off-screen voice.', editing: 'Overlap the dialogue. Don\'t wait for one to finish before showing the other react.' },
    { id: 21, title: 'Faking an earthquake', category: 'Camera', practical: 'Have actors stumble and shelves drop practical items.', camera: 'Violent handheld shake, match the rhythm of the sound.', lighting: 'Flicker the practical lights or cut them out entirely.', sound: 'Massive low-end rumble layered with shattering glass and breaking wood.', editing: 'Add simple post-camera shake and motion blur.' },
    { id: 22, title: 'Conveying extreme heat', category: 'Visuals', practical: 'Spray actors with glycerin/water mix. Dampen clothing.', camera: 'Use a longer lens to compress space.', lighting: 'Harsh, direct overhead sunlight. Use gold reflectors.', sound: 'Cicadas, flies buzzing, absolute absence of wind noise.', editing: 'Add a subtle heat-distortion wave effect in post over the background.' },
    { id: 23, title: 'The "Stalker" POV', category: 'Camera', practical: 'Obscure the edges of the frame with foreground elements (trees, doors).', camera: 'Heavy, breathing handheld movement. Zooming in and out clumsily.', lighting: 'Keep the subject bright, the POV location entirely hidden in dark.', sound: 'Heavy, close-mic breathing and footsteps crunching.', editing: 'Cut abruptly when the subject turns around.' },
    { id: 24, title: 'Shooting an explosion reaction', category: 'Practical', practical: 'Have actors physically throw themselves and wince.', camera: 'Violent camera jolt simultaneously with the "boom".', lighting: 'Intense, brief flash of orange/white light from a powerful LED.', sound: 'The explosion sound should peak and blow out momentarily.', editing: 'Cut 1-2 frames *before* the flash happens to make it jarring.' },
    { id: 25, title: 'Faking a news broadcast', category: 'Visuals', practical: 'Seat actor behind a desk in a suit. Green screen behind them.', camera: 'Dead center, harsh static framing.', lighting: 'Flat, bright, unflattering studio lighting.', sound: 'Add slight static and compress the audio slightly.', editing: 'Add crawling lower thirds, ticker tape, and a station bug.' },
    { id: 26, title: 'Simulating a memory loss/waking up', category: 'Camera', practical: 'Start on a completely black or white frame.', camera: 'Rack focus slowly from extreme blur to sharp. Blink effect.', lighting: 'Overexpose drastically, then slowly iris down to normal.', sound: 'High pitched ringing (tinnitus) fading into muffled ambient noise.', editing: 'Use fade-ins and fade-outs to black to mimic blinking.' },
    { id: 27, title: 'Making a miniature look full scale', category: 'VFX', practical: 'Build highly detailed textures. Dust adds scale.', camera: 'Shoot at a low angle. Use a very small aperture (high f-stop) for deep focus.', lighting: 'Ensure lighting matches the scale (single harsh source for sun).', sound: 'Scale up the sound design. Add low-end weight to miniature impacts.', editing: 'Shoot at a higher frame rate (e.g. 60fps) and play back at 24fps to give it "weight".' },
    { id: 28, title: 'Selling an invisible force impact', category: 'Stunts', practical: 'Use a hidden rope/ratchet system, or have actor throw themselves backward.', camera: 'Whip pan to follow the trajectory of the pull.', lighting: 'No specific lighting trick needed.', sound: 'A massive, sudden whoosh or concussive bass hit.', editing: 'Remove 2-3 frames right at the moment of impact to increase the sudden velocity.' },
    { id: 29, title: 'Shooting a running scene', category: 'Camera', practical: 'Have the actor run slightly slower than sprint to maintain stamina.', camera: 'Shoot from the back of a moving vehicle or use a 3-axis gimbal.', lighting: 'Pass through varied lighting zones (shadows/sun) to increase speed perception.', sound: 'Layer multiple sets of footstep foley and erratic breathing.', editing: 'Cut on the motion of the arms swinging.' },
    { id: 30, title: 'Creating claustrophobia without a small set', category: 'Camera', practical: 'Crowd the actor with foreground objects and extras.', camera: 'Use a long lens (85mm+) to compress the background against the actor.', lighting: 'Keep the light focused only on the actor, letting the rest fall into black.', sound: 'Remove all room tone/echo. Make the sound incredibly close and dry.', editing: 'Hold shots uncomfortably long. Avoid wide establishing shots entirely.' }
];

export default function IndieDirectorToolkit() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedScenario, setSelectedScenario] = useState(null);

    const filtered = scenarios.filter(s =>
        s.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="toolkit-container animate-fade-in">
            <header className="page-header">
                <h2 className="gold-text">Indie Director Toolkit</h2>
                <p>Practical filmmaking survival guide: 100 low-budget filmmaking scenarios.</p>
            </header>

            {!selectedScenario ? (
                <>
                    <div className="search-bar-container">
                        <Search className="search-icon" size={20} />
                        <input
                            type="text"
                            placeholder="Search scenarios (e.g., 'Rain', 'Night', 'Fight')..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="toolkit-search"
                        />
                    </div>

                    <div className="scenario-grid">
                        {filtered.map(s => (
                            <div key={s.id} className="scenario-card glass-panel" onClick={() => setSelectedScenario(s)}>
                                <div className="category-badge">{s.category}</div>
                                <h3>{s.title}</h3>
                                <div className="card-footer">
                                    <span className="gold-text" style={{ fontSize: '0.85rem' }}>VIEW BLUEPRINT</span>
                                    <ChevronRight size={16} className="gold-text" />
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            ) : (
                <div className="scenario-detail animate-fade-in glass-panel">
                    <div className="detail-header">
                        <div>
                            <div className="category-badge">{selectedScenario.category}</div>
                            <h2>{selectedScenario.title}</h2>
                        </div>
                        <button className="close-btn" onClick={() => setSelectedScenario(null)}>
                            <X size={24} />
                        </button>
                    </div>

                    <div className="detail-content">
                        <div className="toolkit-tip">
                            <div className="tip-icon"><Film /></div>
                            <div className="tip-text">
                                <h4>Practical Philosophy</h4>
                                <p>{selectedScenario.practical}</p>
                            </div>
                        </div>

                        <div className="toolkit-tip">
                            <div className="tip-icon"><Camera /></div>
                            <div className="tip-text">
                                <h4>Camera & Framing</h4>
                                <p>{selectedScenario.camera}</p>
                            </div>
                        </div>

                        <div className="toolkit-tip">
                            <div className="tip-icon"><Sun /></div>
                            <div className="tip-text">
                                <h4>Lighting Hacks</h4>
                                <p>{selectedScenario.lighting}</p>
                            </div>
                        </div>

                        <div className="toolkit-tip">
                            <div className="tip-icon"><Mic /></div>
                            <div className="tip-text">
                                <h4>Sound Design</h4>
                                <p>{selectedScenario.sound}</p>
                            </div>
                        </div>

                        <div className="toolkit-tip">
                            <div className="tip-icon"><Scissors /></div>
                            <div className="tip-text">
                                <h4>Editing & Rhythm</h4>
                                <p>{selectedScenario.editing}</p>
                            </div>
                        </div>
                    </div>

                    <button className="btn-secondary" style={{ marginTop: '2rem' }} onClick={() => setSelectedScenario(null)}>
                        BACK TO SCENARIOS
                    </button>
                </div>
            )}
        </div>
    );
}
