import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import TreeAnimation from './components/TreeAnimation';
import LoginPanel from './components/LoginPanel';
import MovieSuggestion from './components/MovieSuggestion';
import VisualSceneTranslator from './pages/VisualSceneTranslator';
import CharacterConflictGenerator from './pages/CharacterConflictGenerator';
import IndieDirectorToolkit from './pages/IndieDirectorToolkit';
import VillainPsychologyLab from './pages/VillainPsychologyLab';
import SceneTensionMeter from './pages/SceneTensionMeter';
import ShortFilmBudgetPlanner from './pages/ShortFilmBudgetPlanner';
import TwoPerceptionsEngine from './pages/TwoPerceptionsEngine';
import DirectorShotPlanner from './pages/DirectorShotPlanner';
import SutramArena from './pages/SutramArena';
import ScriptEditor from './pages/ScriptEditor';
import AdminPanel from './pages/AdminPanel';
import './App.css';

// Placeholder Pages (we will build these out)
const Home = () => (
  <div className="hero-section animate-fade-in">
    <h2>Welcome to the Arena</h2>
    <p style={{ color: 'var(--color-text-secondary)', marginTop: '1rem', maxWidth: '600px', fontSize: '1.1rem' }}>
      The training ground for serious filmmakers. Master storytelling,
      directing, and cinematic intelligence.
    </p>
    <div style={{ marginTop: '2.5rem', display: 'flex', gap: '1rem' }}>
      <button className="btn-primary">START CHALLENGE</button>
      <button className="btn-secondary">VIEW TOOLKIT</button>
    </div>
  </div>
);

const Placeholder = ({ title }) => (
  <div className="animate-fade-in">
    <h2 className="gold-text">{title}</h2>
    <p style={{ marginTop: '1rem', color: 'var(--color-text-secondary)' }}>This module is currently initializing cinematic protocols...</p>
  </div>
);

function App() {
  const [showAnimation, setShowAnimation] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [showSuggestion, setShowSuggestion] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  // Initialize Admin user if not exists
  React.useEffect(() => {
    const existingUsers = localStorage.getItem('sutram_users');
    if (!existingUsers) {
      localStorage.setItem('sutram_users', JSON.stringify([
        { username: 'kishor', password: 'Singa@999', role: 'admin' }
      ]));
    }
  }, []);

  if (showAnimation) {
    return (
      <TreeAnimation
        onComplete={() => {
          setShowAnimation(false);
          setShowLogin(true);
        }}
      />
    );
  }

  if (showLogin) {
    return (
      <LoginPanel
        onLoginSuccess={(user) => {
          setCurrentUser(user);
          setShowLogin(false);
          setShowSuggestion(true);
        }}
      />
    );
  }

  if (showSuggestion) {
    return (
      <MovieSuggestion
        onProceed={() => setShowSuggestion(false)}
      />
    );
  }

  const handleLogout = () => {
    setCurrentUser(null);
    setShowLogin(true);
  };

  return (
    <Router>
      <div className="app-container">
        <Sidebar currentUser={currentUser} />

        <main className="main-content">
          <header className="topbar">
            {/* Topbar content */}
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <span className="gold-text" style={{ fontSize: '0.9rem', fontWeight: 600 }}>
                {currentUser ? `LOGGED IN AS: ${currentUser.username.toUpperCase()}` : 'TENSION METER READY'}
              </span>
              <button className="btn-danger" style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }} onClick={handleLogout}>LOGOUT</button>
            </div>
          </header>

          <div className="content-area">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/translator" element={<VisualSceneTranslator />} />
              <Route path="/conflict" element={<CharacterConflictGenerator />} />
              <Route path="/indie-toolkit" element={<IndieDirectorToolkit />} />
              <Route path="/villain-lab" element={<VillainPsychologyLab />} />
              <Route path="/tension-meter" element={<SceneTensionMeter />} />
              <Route path="/budget-planner" element={<ShortFilmBudgetPlanner />} />
              <Route path="/two-perceptions" element={<TwoPerceptionsEngine />} />
              <Route path="/director-planner" element={<DirectorShotPlanner />} />
              <Route path="/arena" element={<SutramArena />} />
              <Route path="/script-editor" element={<ScriptEditor currentUser={currentUser} />} />
              {(currentUser?.role === 'admin' || currentUser?.username === 'kishor') && (
                <Route path="/admin" element={<AdminPanel currentUser={currentUser} />} />
              )}
            </Routes>
          </div>
        </main>
      </div>
    </Router>
  );
}

export default App;
