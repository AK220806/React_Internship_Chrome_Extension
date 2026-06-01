import React, { useState } from 'react';

const GoalSetting = ({ dailyGoals, onSaveGoals }) => {
  const [goals, setGoals] = useState(dailyGoals);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setGoals({
      ...goals,
      [name]: parseInt(value) || 0
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveGoals(goals);
    alert('Goals saved successfully!');
  };

  return (
    <div className="goal-setting">
      <h2>Set Your Daily Goals</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Productive Hours Per Day</label>
          <input
            type="number"
            name="productiveHours"
            value={goals.productiveHours}
            onChange={handleChange}
            min="1"
            max="16"
            step="0.5"
          />
          <small>Target hours of productive work</small>
        </div>

        <div className="form-group">
          <label>Focused Sessions Per Day</label>
          <input
            type="number"
            name="focusedSessions"
            value={goals.focusedSessions}
            onChange={handleChange}
            min="1"
            max="20"
          />
          <small>Number of focused work sessions (25 min each)</small>
        </div>

        <div className="form-group">
          <label>Weekly Target</label>
          <div className="weekly-target">
            <span>Productive Days Goal:</span>
            <input
              type="number"
              name="weeklyProductiveDays"
              value={goals.weeklyProductiveDays || 5}
              onChange={handleChange}
              min="1"
              max="7"
            />
            <span>days/week</span>
          </div>
        </div>

        <button type="submit" className="save-btn">
          Save Goals
        </button>
      </form>

      <div className="tips">
        <h3>💡 Productivity Tips</h3>
        <ul>
          <li>Start with small, achievable goals</li>
          <li>Take regular breaks using Pomodoro technique</li>
          <li>Track your most distracting websites</li>
          <li>Review your progress daily</li>
        </ul>
      </div>
    </div>
  );
};

export default GoalSetting;