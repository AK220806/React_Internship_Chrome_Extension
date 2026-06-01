import React, { useState, useEffect } from 'react';
import Dashboard from './components/Dashboard';
import GoalSetting from './components/GoalSetting';
import WebsiteMonitor from './components/WebsiteMonitor';
import ProductivityChart from './components/ProductivityChart';
import './App.css';

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [dailyGoals, setDailyGoals] = useState({});
  const [dailyStats, setDailyStats] = useState({});
  const [blockedWebsites, setBlockedWebsites] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    chrome.storage.local.get(['dailyGoals', 'dailyStats', 'blockedWebsites'], (result) => {
      setDailyGoals(result.dailyGoals || { productiveHours: 4, focusedSessions: 3 });
      setDailyStats(result.dailyStats || {});
      setBlockedWebsites(result.blockedWebsites || []);
    });
  };

  const saveGoals = (goals) => {
    chrome.storage.local.set({ dailyGoals: goals }, () => {
      setDailyGoals(goals);
    });
  };

  const saveBlockedWebsites = (websites) => {
    chrome.storage.local.set({ blockedWebsites: websites }, () => {
      setBlockedWebsites(websites);
    });
  };

  return (
    <div className="app">
      <div className="header">
        <h1>🎯 Productivity Tracker</h1>
        <div className="tabs">
          <button 
            className={activeTab === 'dashboard' ? 'active' : ''} 
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={activeTab === 'goals' ? 'active' : ''} 
            onClick={() => setActiveTab('goals')}
          >
            Goals
          </button>
          <button 
            className={activeTab === 'websites' ? 'active' : ''} 
            onClick={() => setActiveTab('websites')}
          >
            Websites
          </button>
          <button 
            className={activeTab === 'charts' ? 'active' : ''} 
            onClick={() => setActiveTab('charts')}
          >
            Analytics
          </button>
        </div>
      </div>
      
      <div className="content">
        {activeTab === 'dashboard' && (
          <Dashboard 
            dailyGoals={dailyGoals} 
            dailyStats={dailyStats} 
            blockedWebsites={blockedWebsites}
          />
        )}
        {activeTab === 'goals' && (
          <GoalSetting 
            dailyGoals={dailyGoals} 
            onSaveGoals={saveGoals} 
          />
        )}
        {activeTab === 'websites' && (
          <WebsiteMonitor 
            blockedWebsites={blockedWebsites} 
            onSaveBlockedWebsites={saveBlockedWebsites}
            dailyStats={dailyStats}
          />
        )}
        {activeTab === 'charts' && (
          <ProductivityChart dailyStats={dailyStats} />
        )}
      </div>
    </div>
  );
};

export default App;