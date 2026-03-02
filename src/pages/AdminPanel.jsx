import React, { useState, useEffect } from 'react';
import { UserPlus, Trash2, Key, ShieldAlert, Users } from 'lucide-react';
import './AdminPanel.css';

export default function AdminPanel({ currentUser }) {
    const [users, setUsers] = useState([]);
    const [newUsername, setNewUsername] = useState('');
    const [newPassword, setNewPassword] = useState('');

    useEffect(() => {
        const storedUsers = localStorage.getItem('sutram_users');
        if (storedUsers) {
            setUsers(JSON.parse(storedUsers));
        }
    }, []);

    const saveUsers = (updatedUsers) => {
        setUsers(updatedUsers);
        localStorage.setItem('sutram_users', JSON.stringify(updatedUsers));
    };

    const handleAddUser = (e) => {
        e.preventDefault();
        if (!newUsername.trim() || !newPassword.trim()) return;

        // Prevent duplicates
        if (users.some(u => u.username.toLowerCase() === newUsername.toLowerCase())) {
            alert('A user with this ID already exists.');
            return;
        }

        const newUser = {
            username: newUsername.trim(),
            password: newPassword.trim(),
            role: 'user'
        };

        saveUsers([...users, newUser]);
        setNewUsername('');
        setNewPassword('');
    };

    const handleDeleteUser = (usernameToDelete) => {
        if (usernameToDelete === 'kishor') {
            alert('Critical Error: The primary admin cannot be deleted.');
            return;
        }

        if (window.confirm(`Are you sure you want to permanently delete user "${usernameToDelete}"? This will wipe all their screenplays and Lock & Keys notes.`)) {
            // Remove user from roster
            const updatedUsers = users.filter(u => u.username !== usernameToDelete);
            saveUsers(updatedUsers);

            // Wipe their isolated storage data
            localStorage.removeItem(`sutramSavedScript_${usernameToDelete}`);
            localStorage.removeItem(`sutramSavedLockAndKeys_${usernameToDelete}`);
        }
    };

    if (currentUser?.role !== 'admin') {
        return (
            <div className="admin-container animate-fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
                <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center' }}>
                    <ShieldAlert size={48} color="#ef4444" style={{ marginBottom: '1rem' }} />
                    <h2 style={{ color: '#ef4444' }}>ACCESS DENIED</h2>
                    <p>You do not have clearance for the Admin Panel.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="admin-container animate-fade-in">
            <header className="page-header">
                <div>
                    <h2 className="gold-text" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <ShieldAlert size={28} /> System Administration
                    </h2>
                    <p>Manage Sutram platform access and isolated director workspaces.</p>
                </div>
            </header>

            <div className="admin-grid">
                {/* Create User Panel */}
                <div className="admin-card glass-panel section-create">
                    <div className="card-header">
                        <UserPlus size={20} className="gold-text" />
                        <h3>Provision New Director</h3>
                    </div>
                    <form onSubmit={handleAddUser} className="admin-form">
                        <div className="form-group">
                            <label>Username</label>
                            <input
                                type="text"
                                placeholder="Enter desired ID"
                                value={newUsername}
                                onChange={(e) => setNewUsername(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="text"
                                placeholder="Assign temporary passcode"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn-primary w-full" style={{ marginTop: '1rem' }}>
                            GRANT ACCESS
                        </button>
                    </form>
                </div>

                {/* Manage Users Panel */}
                <div className="admin-card glass-panel section-roster">
                    <div className="card-header">
                        <Users size={20} className="gold-text" />
                        <h3>Active Directors</h3>
                    </div>

                    <div className="user-roster">
                        {users.map(user => (
                            <div key={user.username} className={`user-row ${user.role === 'admin' ? 'admin-row' : ''}`}>
                                <div className="user-info">
                                    <span className="gold-text" style={{ fontWeight: 'bold' }}>{user.username}</span>
                                    <span className="user-role">{user.role.toUpperCase()}</span>
                                </div>
                                <div className="user-actions">
                                    <div className="password-display">
                                        <Key size={14} /> {user.password}
                                    </div>
                                    {user.role !== 'admin' && (
                                        <button
                                            className="delete-user-btn"
                                            onClick={() => handleDeleteUser(user.username)}
                                            title="Revoke Access and Wipe Data"
                                        >
                                            <Trash2 size={16} />
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
