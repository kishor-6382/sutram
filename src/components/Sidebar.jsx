import React from 'react';
import { NavLink } from 'react-router-dom';
import {
    Camera, UserX, Film, Ghost, Activity,
    DollarSign, SplitSquareHorizontal, Video, Swords, Home, PenTool
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
    { path: '/', label: 'Dashboard', icon: Home },
    { path: '/translator', label: 'Scene Translator', icon: Camera },
    { path: '/conflict', label: 'Conflict Generator', icon: UserX },
    { path: '/indie-toolkit', label: 'Indie Toolkit', icon: Film },
    { path: '/villain-lab', label: 'Villain Lab', icon: Ghost },
    { path: '/tension-meter', label: 'Tension Meter', icon: Activity },
    { path: '/budget-planner', label: 'Budget Planner', icon: DollarSign },
    { path: '/two-perceptions', label: '2 Perceptions', icon: SplitSquareHorizontal },
    { path: '/director-planner', label: 'Director Planner', icon: Video },
    { path: '/arena', label: 'Sutram Arena', icon: Swords },
    { path: '/script-editor', label: 'Script Editor', icon: PenTool },
];

export default function Sidebar({ currentUser }) {
    return (
        <aside className="sidebar glass-panel">
            <div className="brand">
                <h1 className="gold-text">SUTRAM</h1>
                <p className="subtitle" style={{ fontSize: '0.75rem', marginTop: '-4px', opacity: 0.7 }}>by kishor ram</p>
                <p className="subtitle" style={{ marginTop: '0.5rem' }}>Cinematic Intelligence</p>
            </div>
            <nav className="nav-menu">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        >
                            <Icon size={18} className="nav-icon" />
                            <span>{item.label}</span>
                        </NavLink>
                    );
                })}

                {(currentUser?.role === 'admin' || currentUser?.username === 'kishor') && (
                    <NavLink
                        to="/admin"
                        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                        style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '1rem' }}
                    >
                        <UserX size={18} className="nav-icon" />
                        <span className="gold-text">Admin Panel</span>
                    </NavLink>
                )}
            </nav>

            <div className="sidebar-footer">
                <div className="pro-badge">
                    <span>PRO</span>
                </div>
                <p className="level-text">Lvl 1: Beginner Storyteller</p>
            </div>
        </aside>
    );
}
