import React, { useState } from 'react';
import { DollarSign, PieChart, Users, MapPin, Camera, Utensils, Scissors, Megaphone, ChevronRight } from 'lucide-react';
import './ShortFilmBudgetPlanner.css';

export default function ShortFilmBudgetPlanner() {
    const [formData, setFormData] = useState({
        actors: 2,
        days: 3,
        locations: 2,
        equipment: 'Indie',
        crew: 5
    });

    const [isCalculating, setIsCalculating] = useState(false);
    const [results, setResults] = useState(null);

    const handleCalculate = () => {
        setIsCalculating(true);
        setTimeout(() => {
            // Very basic mock calculation based on standard indie rates
            const actorCost = formData.actors * formData.days * 200;
            const crewCost = formData.crew * formData.days * 250;
            const locationCost = formData.locations * formData.days * 300;
            const eqMultiplier = formData.equipment === 'Pro' ? 800 : formData.equipment === 'Indie' ? 250 : 50;
            const eqCost = eqMultiplier * formData.days;
            const foodCost = (parseInt(formData.actors) + parseInt(formData.crew)) * formData.days * 35;
            const postCost = 1500;
            const marketingCost = 500;
            const contingency = (actorCost + crewCost + locationCost + eqCost + foodCost + postCost) * 0.15;

            const total = actorCost + crewCost + locationCost + eqCost + foodCost + postCost + marketingCost + contingency;

            setResults({
                total: Math.round(total),
                breakdown: [
                    { name: 'Cast', cost: Math.round(actorCost), icon: Users, percentage: (actorCost / total) * 100 },
                    { name: 'Crew', cost: Math.round(crewCost), icon: Users, percentage: (crewCost / total) * 100 },
                    { name: 'Locations', cost: Math.round(locationCost), icon: MapPin, percentage: (locationCost / total) * 100 },
                    { name: 'Equipment', cost: Math.round(eqCost), icon: Camera, percentage: (eqCost / total) * 100 },
                    { name: 'Meals & Crafty', cost: Math.round(foodCost), icon: Utensils, percentage: (foodCost / total) * 100 },
                    { name: 'Post-Production', cost: Math.round(postCost), icon: Scissors, percentage: (postCost / total) * 100 },
                    { name: 'Marketing/Festivals', cost: Math.round(marketingCost), icon: Megaphone, percentage: (marketingCost / total) * 100 },
                ],
                reduce: 'Cut 1 shoot day by pre-lighting the night before. Borrow lighting gear from local university.',
                invest: 'Feed your crew better. Invest $200 more in high-quality sound mixing.'
            });
            setIsCalculating(false);
        }, 800);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    return (
        <div className="budget-container animate-fade-in">
            <header className="page-header">
                <h2 className="gold-text">Short Film Budget Planner</h2>
                <p>Estimate costs, visualize expenses, and learn where to cut corners creatively.</p>
            </header>

            <div className="budget-grid">
                <div className="input-section glass-panel">
                    <div className="panel-header">
                        <DollarSign size={18} className="gold-text" />
                        <h3>Shoot Parameters</h3>
                    </div>

                    <div className="form-group row">
                        <div className="select-wrapper">
                            <label>Number of Shoot Days</label>
                            <input type="number" min="1" max="30" name="days" value={formData.days} onChange={handleChange} />
                        </div>
                        <div className="select-wrapper">
                            <label>Number of Actors (Speaking)</label>
                            <input type="number" min="1" max="20" name="actors" value={formData.actors} onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-group row">
                        <div className="select-wrapper">
                            <label>Crew Size</label>
                            <input type="number" min="1" max="50" name="crew" value={formData.crew} onChange={handleChange} />
                        </div>
                        <div className="select-wrapper">
                            <label>Key Locations</label>
                            <input type="number" min="1" max="10" name="locations" value={formData.locations} onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Equipment Package Level</label>
                        <select name="equipment" value={formData.equipment} onChange={handleChange}>
                            <option>Micro-Budget (Owned/Borrowed)</option>
                            <option>Indie (Basic Rentals, Mirrorless)</option>
                            <option>Pro (Arri/RED, Full G&E truck)</option>
                        </select>
                    </div>

                    <button
                        className="btn-primary"
                        style={{ width: '100%', display: 'flex', gap: '0.5rem', justifyContent: 'center', marginTop: '1rem' }}
                        onClick={handleCalculate}
                        disabled={isCalculating}
                    >
                        {isCalculating ? 'Crunching Numbers...' : 'CALCULATE BUDGET'}
                        {!isCalculating && <ChevronRight size={18} />}
                    </button>
                </div>

                {results && (
                    <div className="results-section glass-panel animate-fade-in">
                        <div className="panel-header">
                            <PieChart size={18} className="gold-text" />
                            <h3>Estimated Budget Breakdown</h3>
                        </div>

                        <div className="total-budget">
                            <h4>Estimated Total</h4>
                            <div className="total-amount">${results.total.toLocaleString()}</div>
                            <p className="contingency-note">*Includes 15% contingency buffer</p>
                        </div>

                        <div className="breakdown-list">
                            {results.breakdown.map((item, idx) => {
                                const Icon = item.icon;
                                return (
                                    <div key={idx} className="breakdown-item">
                                        <div className="item-icon-name">
                                            <Icon size={16} className="gold-text" />
                                            <span>{item.name}</span>
                                        </div>
                                        <div className="item-track-container">
                                            <div className="cost-label">${item.cost.toLocaleString()}</div>
                                            <div className="cost-track">
                                                <div className="cost-fill" style={{ width: `${Math.max(5, item.percentage)}%` }}></div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="advice-grid">
                            <div className="advice-card reduce">
                                <h5>Where to Reduce</h5>
                                <p>{results.reduce}</p>
                            </div>
                            <div className="advice-card invest">
                                <h5>Where to Invest</h5>
                                <p>{results.invest}</p>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
