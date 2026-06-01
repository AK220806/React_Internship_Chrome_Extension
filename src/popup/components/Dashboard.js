import React, { useState, useEffect } from 'react';

const Dashboard = ({ dailyGoals, dailyStats, blockedWebsites }) => {
  const [todayStats, setTodayStats] = useState(null);
  const [productivityScore, setProductivityScore] = useState(0);

  useEffect(() => {
    const today = new Date().toDateString();
    const stats = dailyStats[today] || { websites: {}, totalTime: 0, productiveTime: 0 };
    setTodayStats(stats);
    
    // Calculate productivity score
    if (stats.totalTime > 0) {
      const score = (stats.productiveTime / stats.totalTime) * 100;
      setProductivityScore(Math.round(score));
    }
  }, [dailyStats]);

  const getGoalProgress = () => {
    if (!todayStats) return { productiveProgress: 0, focusedProgress: 0 };
    
    const productiveProgress = (todayStats.productiveTime / 3600 / dailyGoals.productiveHours) * 100;
    const focusedProgress = (todayStats.focusedSessions / dailyGoals.focusedSessions) * 100;
    
    return {
      productiveProgress: Math.min(productiveProgress, 100),
      focusedProgress: Math.min(focusedProgress, 100)
    };
  };

  const progress = getGoalProgress();

  return (
    <div className="dashboard">
      <div className="score-section">
        <div className="productivity-score">
          <div className="score-circle">
            <span className="score-value">{productivityScore}%</span>
            <span className="score-label">Productivity Score</span>
          </div>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Today's Activity</h3>
          <div className="stat-value">
            {todayStats ? Math.round(todayStats.totalTime / 60) : 0} min
          </div>
          <div className="stat-label">Total Time</div>
        </div>

        <div className="stat-card">
          <h3>Productive Time</h3>
          <div className="stat-value" style={{ color: '#4CAF50' }}>
            {todayStats ? Math.round(todayStats.productiveTime / 60) : 0} min
          </div>
          <div className="stat-label">Focused Work</div>
        </div>

        <div className="stat-card">
          <h3>Distractions</h3>
          <div className="stat-value" style={{ color: '#f44336' }}>
            {todayStats ? Math.round((todayStats.totalTime - todayStats.productiveTime) / 60) : 0} min
          </div>
          <div className="stat-label">On Blocked Sites</div>
        </div>
      </div>

      <div className="goals-progress">
        <h3>Daily Goals Progress</h3>
        
        <div className="progress-item">
          <div className="progress-label">
            <span>Productive Hours</span>
            <span>{todayStats ? Math.round(todayStats.productiveTime / 3600 * 10) / 10 : 0}/{dailyGoals.productiveHours}h</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress.productiveProgress}%` }}></div>
          </div>
        </div>

        <div className="progress-item">
          <div className="progress-label">
            <span>Focused Sessions</span>
            <span>{todayStats?.focusedSessions || 0}/{dailyGoals.focusedSessions}</span>
          </div>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress.focusedProgress}%` }}></div>
          </div>
        </div>
      </div>

      {blockedWebsites.length > 0 && (
        <div className="blocked-alert">
          <h4>⚠️ Blocked Websites</h4>
          <div className="blocked-list">
            {blockedWebsites.map(site => (
              <span key={site} className="blocked-tag">{site}</span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;