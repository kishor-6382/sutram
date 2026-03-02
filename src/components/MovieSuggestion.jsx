import React, { useState, useEffect } from 'react';
import { Film, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import './MovieSuggestion.css';

// Database of movies from all over the world
const movieDatabase = [
    { title: "In the Mood for Love", year: 2000, description: "Two neighbors form a strong bond after both suspect extramarital activities of their spouses. However, they agree to keep their bond platonic so as not to commit similar wrongs." },
    { title: "Oldboy", year: 2003, description: "After being kidnapped and imprisoned for fifteen years, Oh Dae-Su is released, only to find that he must find his captor in five days." },
    { title: "Neon Genesis Evangelion", year: 1995, description: "A teenage boy finds himself recruited as a member of an elite team of pilots by his father to battle giant mechas and uncover psychological traumas." },
    { title: "City of God", year: 2002, description: "In the slums of Rio, two kids' paths diverge as one struggles to become a photographer and the other a kingpin." },
    { title: "Spirited Away", year: 2001, description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts." },
    { title: "Parasite", year: 2019, description: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan." },
    { title: "Dark", year: 2017, description: "A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the relationships among four families." },
    { title: "The Godfather", year: 1972, description: "The aging patriarch of an organized crime dynasty in postwar New York City transfers control of his clandestine empire to his reluctant youngest son." },
    { title: "Seven Samurai", year: 1954, description: "A poor village under attack by bandits recruits seven unemployed samurai to help them defend themselves." },
    { title: "Arcane", year: 2021, description: "Set in Utopian Piltover and the oppressed underground of Zaun, the story follows the origins of two iconic League of Legends champions." }
];

export default function MovieSuggestion({ onProceed }) {
    const [suggestion, setSuggestion] = useState(null);

    useEffect(() => {
        // Get watched list from localStorage
        const watchedList = JSON.parse(localStorage.getItem('sutramWatchedMovies') || '[]');

        // Filter out watched movies
        const unwatchedMovies = movieDatabase.filter(m => !watchedList.includes(m.title));

        // If all are watched, we just pick randomly from the full list to avoid empty state,
        // otherwise pick from unwatched.
        const pool = unwatchedMovies.length > 0 ? unwatchedMovies : movieDatabase;
        const randomIndex = Math.floor(Math.random() * pool.length);
        setSuggestion(pool[randomIndex]);
    }, []);

    const handleAction = (isWatched) => {
        if (isWatched && suggestion) {
            const watchedList = JSON.parse(localStorage.getItem('sutramWatchedMovies') || '[]');
            if (!watchedList.includes(suggestion.title)) {
                localStorage.setItem('sutramWatchedMovies', JSON.stringify([...watchedList, suggestion.title]));
            }
        }
        onProceed();
    };

    if (!suggestion) return null;

    return (
        <div className="suggestion-container animate-fade-in">
            <div className="suggestion-card glass-panel">
                <div className="suggestion-header">
                    <Film size={32} className="gold-text" />
                    <h2 className="gold-text">Director's Daily Study</h2>
                    <p>Analyze the greats to forge your own path.</p>
                </div>

                <div className="movie-details">
                    <div className="movie-title-box">
                        <h1 className="movie-title">{suggestion.title}</h1>
                        <span className="movie-year">{suggestion.year}</span>
                    </div>

                    <div className="movie-desc-box">
                        <p>{suggestion.description}</p>
                    </div>
                </div>

                <div className="suggestion-actions">
                    <button className="btn-secondary unwatched-btn" onClick={() => handleAction(false)}>
                        <Eye size={18} /> UNWATCHED (KEEP IN ROTATION)
                    </button>
                    <button className="btn-primary watched-btn" onClick={() => handleAction(true)}>
                        <CheckCircle2 size={18} /> WATCHED (DISMISS FOREVER)
                    </button>
                </div>
            </div>
        </div>
    );
}
