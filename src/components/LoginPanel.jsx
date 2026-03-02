import React, { useState } from 'react';
import { Lock, LogIn, AlertCircle } from 'lucide-react';
import './LoginPanel.css';

export default function LoginPanel({ onLoginSuccess }) {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();

        try {
            const usersData = localStorage.getItem('sutram_users');
            const users = usersData ? JSON.parse(usersData) : [];

            const matchedUser = users.find(u => u.username === username && u.password === password);

            if (matchedUser) {
                onLoginSuccess(matchedUser);
            } else {
                setError('Invalid cinematic credentials. Access denied.');
            }
        } catch (e) {
            setError('System error verifying credentials.');
        }
    };

    return (
        <div className="login-container animate-fade-in">
            <div className="login-card glass-panel">
                <div className="login-header">
                    <Lock size={32} className="gold-text" />
                    <h2 className="gold-text">Restricted Access</h2>
                    <p>Please authenticate to enter the Sutram Director's OS.</p>
                </div>

                <form onSubmit={handleLogin} className="login-form">
                    <div className="form-group">
                        <label>Director ID</label>
                        <input
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Passcode</label>
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <div className="login-error">
                            <AlertCircle size={16} />
                            <span>{error}</span>
                        </div>
                    )}

                    <button type="submit" className="btn-primary login-btn">
                        <LogIn size={18} /> INITIATE LINK
                    </button>
                </form>
            </div>
        </div>
    );
}
