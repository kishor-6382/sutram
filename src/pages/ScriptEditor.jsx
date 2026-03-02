import React, { useState, useRef, useEffect } from 'react';
import { FileText, Download, Plus, FileImage, FileCode, CheckCircle2, Info, X, PenTool, Trash2, FilePlus2, Key } from 'lucide-react';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import './ScriptEditor.css';

export default function ScriptEditor({ currentUser }) {
    const [projects, setProjects] = useState([]);
    const [activeProjectId, setActiveProjectId] = useState(null);
    const [activeTab, setActiveTab] = useState('script'); // 'script' or 'lock'
    const [showInstructions, setShowInstructions] = useState(false);
    const [isEditingName, setIsEditingName] = useState(false);
    const scriptRef = useRef(null);

    // Dynamic keys based on user
    const projectsKey = `sutramSavedProjects_${currentUser?.username || 'guest'}`;

    // Load from local storage on mount
    useEffect(() => {
        const savedProjects = localStorage.getItem(projectsKey);
        if (savedProjects) {
            try {
                const parsed = JSON.parse(savedProjects);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    setProjects(parsed);
                    setActiveProjectId(parsed[0].id);
                    return;
                }
            } catch (e) {
                console.error('Error loading projects', e);
            }
        }

        // Migration from old single-script to multi-project
        const oldScriptKey = `sutramSavedScript_${currentUser?.username || 'guest'}`;
        const oldKeysKey = `sutramSavedLockAndKeys_${currentUser?.username || 'guest'}`;
        let initialPages = [{ text: '', image: null }];
        let initialLock = '';

        const savedScript = localStorage.getItem(oldScriptKey);
        if (savedScript) {
            try {
                const parsed = JSON.parse(savedScript);
                if (Array.isArray(parsed) && parsed.length > 0) {
                    initialPages = parsed.map(p => typeof p === 'string' ? { text: p, image: null } : p);
                }
            } catch (e) { }
        }
        const savedLockAndKeys = localStorage.getItem(oldKeysKey);
        if (savedLockAndKeys) {
            initialLock = savedLockAndKeys;
        }

        const defaultProject = {
            id: Date.now().toString(),
            name: 'Script 1',
            pages: initialPages,
            lockAndKeysText: initialLock,
            lastModified: Date.now()
        };

        setProjects([defaultProject]);
        setActiveProjectId(defaultProject.id);
        localStorage.setItem(projectsKey, JSON.stringify([defaultProject]));

    }, [currentUser]);

    // Derived state for easy access
    const activeProject = projects.find(p => p.id === activeProjectId) || projects[0];
    const pages = activeProject ? activeProject.pages : [{ text: '', image: null }];
    const lockAndKeysText = activeProject ? activeProject.lockAndKeysText : '';

    const updateActiveProject = (updates) => {
        const updatedProjects = projects.map(p => {
            if (p.id === activeProjectId) {
                return { ...p, ...updates, lastModified: Date.now() };
            }
            return p;
        });
        setProjects(updatedProjects);
        localStorage.setItem(projectsKey, JSON.stringify(updatedProjects));
    };

    const saveScript = (newPages) => updateActiveProject({ pages: newPages });
    const saveLockAndKeys = (text) => updateActiveProject({ lockAndKeysText: text });

    const handleNewProject = () => {
        const newProject = {
            id: Date.now().toString(),
            name: `Script ${projects.length + 1}`,
            pages: [{ text: '', image: null }],
            lockAndKeysText: '',
            lastModified: Date.now()
        };
        const updatedProjects = [...projects, newProject];
        setProjects(updatedProjects);
        setActiveProjectId(newProject.id);
        localStorage.setItem(projectsKey, JSON.stringify(updatedProjects));
        setActiveTab('script');
    };

    const handleDeleteProject = () => {
        if (window.confirm("WARNING: This will permanently delete your current script. Confirm?")) {
            const updatedProjects = projects.filter(p => p.id !== activeProjectId);

            if (updatedProjects.length === 0) {
                // If they deleted the last one, create a new empty one
                const defaultProject = {
                    id: Date.now().toString(),
                    name: 'Script 1',
                    pages: [{ text: '', image: null }],
                    lockAndKeysText: '',
                    lastModified: Date.now()
                };
                setProjects([defaultProject]);
                setActiveProjectId(defaultProject.id);
                localStorage.setItem(projectsKey, JSON.stringify([defaultProject]));
            } else {
                setProjects(updatedProjects);
                setActiveProjectId(updatedProjects[0].id);
                localStorage.setItem(projectsKey, JSON.stringify(updatedProjects));
            }
            setActiveTab('script');
        }
    };

    const handleAddPage = () => {
        saveScript([...pages, { text: '', image: null }]);
    };

    const handlePageChange = (index, value) => {
        const newPages = [...pages];
        newPages[index].text = value;
        saveScript(newPages);
    };

    const handleDeletePage = (index) => {
        if (pages.length === 1) return;
        const newPages = pages.filter((_, i) => i !== index);
        saveScript(newPages);
    };

    const handleImageUpload = (index, event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const newPages = [...pages];
                newPages[index].image = e.target.result;
                saveScript(newPages);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = (index) => {
        const newPages = [...pages];
        newPages[index].image = null;
        saveScript(newPages);
    };

    const downloadPDF = async () => {
        const pdf = new jsPDF('p', 'pt', 'a4');
        const elements = document.querySelectorAll('.script-page');

        for (let i = 0; i < elements.length; i++) {
            const canvas = await html2canvas(elements[i], { scale: 2 });
            const imgData = canvas.toDataURL('image/png');
            const pdfWidth = pdf.internal.pageSize.getWidth();
            const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

            if (i > 0) pdf.addPage();
            pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        }

        pdf.save('Sutram_Script.pdf');
    };

    const downloadImage = async () => {
        if (scriptRef.current) {
            const canvas = await html2canvas(scriptRef.current, { scale: 2 });
            const link = document.createElement('a');
            link.download = 'Sutram_Script_Pages.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
        }
    };

    const downloadWord = () => {
        // Construct standard HTML that Word can read as a document
        const header = "<html xmlns:o='urn:schemas-microsoft-com:office:office' " +
            "xmlns:w='urn:schemas-microsoft-com:office:word' " +
            "xmlns='http://www.w3.org/TR/REC-html40'>" +
            "<head><meta charset='utf-8'><title>Script Export</title></head><body>";
        const footer = "</body></html>";

        // Extract text and preserve newlines using <br> and wrap in paragraphs
        let htmlSource = header;
        pages.forEach((page, index) => {
            const parsedText = (page.text || '').split('\n').map(line => `<p style="font-family: Courier New, monospace; line-height: 1.5; margin: 0;">${line || '<br/>'}</p>`).join('');
            const imageHtml = page.image ? `<div style="text-align: center; margin-bottom: 20px;"><img src="${page.image}" style="max-width: 100%; height: auto;" /></div>` : '';
            htmlSource += `<div style="page-break-after: always; padding: 1in;">${imageHtml}${parsedText}</div>`;
        });
        htmlSource += footer;

        const blob = new Blob(['\ufeff', htmlSource], { type: 'application/msword' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'Sutram_Script.doc';
        link.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="script-container animate-fade-in">
            <header className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <PenTool size={28} className="gold-text" />
                            {isEditingName && activeProject ? (
                                <input
                                    type="text"
                                    defaultValue={activeProject.name}
                                    onBlur={(e) => {
                                        updateActiveProject({ name: e.target.value.trim() || 'Untitled Script' });
                                        setIsEditingName(false);
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            updateActiveProject({ name: e.target.value.trim() || 'Untitled Script' });
                                            setIsEditingName(false);
                                        }
                                    }}
                                    autoFocus
                                    className="script-name-input"
                                />
                            ) : (
                                <h2 className="gold-text" style={{ margin: 0, cursor: 'pointer', borderBottom: '1px dashed rgba(212, 175, 55, 0.5)' }} onClick={() => setIsEditingName(true)} title="Click to rename script">
                                    {activeProject?.name || 'Realtime Script Editor'}
                                </h2>
                            )}
                        </div>

                        <div className="script-tabs">
                            <button
                                className={`tab-btn ${activeTab === 'script' ? 'active' : ''}`}
                                onClick={() => setActiveTab('script')}
                            >
                                <FileText size={16} /> Script Pages
                            </button>
                            <button
                                className={`tab-btn ${activeTab === 'lock' ? 'active' : ''}`}
                                onClick={() => setActiveTab('lock')}
                            >
                                <Key size={16} /> Lock &amp; Keys
                            </button>
                        </div>
                    </div>
                    <p style={{ margin: 0 }}>Format, write, highlight scenes, and export your cinematic masterclass.</p>
                </div>
                {activeTab === 'script' && (
                    <button
                        className="btn-secondary"
                        onClick={() => setShowInstructions(true)}
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1rem' }}
                    >
                        <Info size={16} /> Formatting Instructions
                    </button>
                )}
            </header>

            <div className="editor-workspace">
                <div className="editor-controls glass-panel">
                    <div className="project-selector-group">
                        <span className="gold-text group-label">YOUR SCRIPTS:</span>
                        <select
                            className="script-selector"
                            value={activeProjectId || ''}
                            onChange={(e) => setActiveProjectId(e.target.value)}
                        >
                            {projects.map(p => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>
                    </div>

                    <button className="add-page-btn" onClick={handleNewProject} style={{ padding: '0.8rem', fontSize: '0.85rem' }}>
                        <FilePlus2 size={16} /> NEW SCRIPT
                    </button>

                    <button className="add-page-btn" onClick={handleAddPage} style={{ background: 'transparent', border: '1px solid rgba(212, 175, 55, 0.3)' }}>
                        <Plus size={18} /> ADD PAGE
                    </button>

                    <button className="btn-danger" onClick={handleDeleteProject} style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem', padding: '0.6rem', fontSize: '0.8rem' }}>
                        <Trash2 size={14} /> DELETE SCRIPT
                    </button>

                    <div className="export-group" style={{ paddingTop: '1rem' }}>
                        <span className="gold-text group-label">DOWNLOAD AS:</span>
                        <button className="export-btn pdf" onClick={downloadPDF} title="Download PDF">
                            <FileText size={16} /> PDF
                        </button>
                        <button className="export-btn word" onClick={downloadWord} title="Download Word Doc">
                            <FileCode size={16} /> WORD
                        </button>
                        <button className="export-btn img" onClick={downloadImage} title="Export as Image">
                            <FileImage size={16} /> IMAGE
                        </button>
                    </div>
                </div>

                <div className="script-viewport-container" style={{ flex: 1, overflowY: 'auto' }}>
                    {activeTab === 'script' ? (
                        <div className="script-viewport" ref={scriptRef}>
                            {pages.map((page, index) => (
                                <div key={index} className="script-page-wrapper">
                                    <div className="page-number">Page {index + 1}</div>
                                    {pages.length > 1 && (
                                        <button className="delete-page-btn" onClick={() => handleDeletePage(index)}>
                                            <X size={14} />
                                        </button>
                                    )}
                                    <label className="add-image-side-btn" title="Add Image to Page">
                                        <FileImage size={16} /> ADD IMAGE
                                        <input type="file" accept="image/*" style={{ display: 'none' }} onChange={(e) => handleImageUpload(index, e)} />
                                    </label>
                                    {page.image && (
                                        <div style={{ position: 'relative', marginBottom: '-1rem', textAlign: 'center', background: '#fff', padding: '1rem', borderRadius: '4px 4px 0 0', borderBottom: '1px dashed #ccc', zIndex: 1 }}>
                                            <img src={page.image} alt={`Page ${index + 1} reference`} style={{ maxWidth: '100%', maxHeight: '400px', borderRadius: '4px' }} />
                                            <button
                                                onClick={() => handleRemoveImage(index)}
                                                style={{ position: 'absolute', top: '16px', right: '16px', background: 'rgba(0,0,0,0.7)', color: '#ff4444', border: 'none', borderRadius: '50%', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                                                title="Remove Image"
                                            >
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    )}
                                    <textarea
                                        className="script-page"
                                        style={{ height: page.image ? '700px' : '1100px', borderRadius: page.image ? '0 0 4px 4px' : '4px' }}
                                        value={page.text}
                                        onChange={(e) => handlePageChange(index, e.target.value)}
                                        placeholder={`INT. / EXT. LOCATION - DAY / NIGHT\n\nStart your visionary scene here...`}
                                    />
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="lock-keys-viewport">
                            <div className="lock-keys-header">
                                <h3 className="gold-text">Lock &amp; Keys</h3>
                                <p>Highlight crucial scenes, track character arcs, or drop random genius ideas here. Highly secure. Always saved.</p>
                            </div>
                            <textarea
                                className="lock-keys-textarea"
                                value={lockAndKeysText}
                                onChange={(e) => saveLockAndKeys(e.target.value)}
                                placeholder="Jot down your brilliant plot twists, key motifs, and emotional anchors..."
                            />
                        </div>
                    )}
                </div>
            </div>

            {showInstructions && (
                <div className="modal-overlay animate-fade-in" onClick={() => setShowInstructions(false)}>
                    <div className="modal-card glass-panel" onClick={(e) => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3 className="gold-text">Screenplay Formatting 101</h3>
                            <button className="close-btn" onClick={() => setShowInstructions(false)}>
                                <X size={20} />
                            </button>
                        </div>
                        <div className="modal-content">
                            <p><strong>Screenplay formatting relies on indentations and caps to signal camera, action, and dialogue.</strong></p>
                            <ul>
                                <li><strong>SCENE HEADING:</strong> ALL CAPS. Starts with INT. or EXT. followed by Location and Time. Example: <code>INT. CAR - NIGHT</code></li>
                                <li><strong>ACTION:</strong> Standard capitalization. Describes what we SEE on screen. Keep it visual.</li>
                                <li><strong>CHARACTER NAME:</strong> ALL CAPS when speaking. Centered before dialogue.</li>
                                <li><strong>PARENTHETICAL:</strong> (in parentheses) below the name, indicating tone or minor action.</li>
                                <li><strong>DIALOGUE:</strong> Centered (or indented heavily). What the character says.</li>
                            </ul>
                            <div className="modal-example">
                                <pre>
                                    {`INT. INTERROGATION ROOM - NIGHT

The room is stark. Shadows swallow the corners.

                    DETECTIVE BLAKE
            (slamming the table)
        Where is the money, John?

John doesn't flinch.

                    JOHN
        In the walls. You're surrounded by it.`}
                                </pre>
                            </div>
                        </div>
                        <div className="modal-actions">
                            <button className="btn-primary" onClick={() => setShowInstructions(false)}>UNDERSTOOD</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

// Ensure PenTool is imported at the top. I need to fix the import in the next call if it's missing.
