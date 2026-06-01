import React, { useState } from 'react';

const WebsiteMonitor = ({ blockedWebsites, onSaveBlockedWebsites, dailyStats }) => {
  const [newWebsite, setNewWebsite] = useState('');
  const [websiteStats, setWebsiteStats] = useState([]);

  React.useEffect(() => {
    const today = new Date().toDateString();
    const stats = dailyStats[today]?.websites || {};
    const sortedStats = Object.entries(stats)
      .map(([site, time]) => ({ site, time: Math.round(time / 60) }))
      .sort((a, b) => b.time - a.time)
      .slice(0, 10);
    setWebsiteStats(sortedStats);
  }, [dailyStats]);

  const addBlockedWebsite = () => {
    if (newWebsite && !blockedWebsites.includes(newWebsite)) {
      const updated = [...blockedWebsites, newWebsite];
      onSaveBlockedWebsites(updated);
      setNewWebsite('');
    }
  };

  const removeBlockedWebsite = (website) => {
    const updated = blockedWebsites.filter(w => w !== website);
    onSaveBlockedWebsites(updated);
  };

  return (
    <div className="website-monitor">
      <div className="top-sites">
        <h3>🌐 Most Visited Sites Today</h3>
        <div className="sites-list">
          {websiteStats.map(stat => (
            <div key={stat.site} className="site-item">
              <div className="site-name">{stat.site}</div>
              <div className="site-time">{stat.time} min</div>
              <button 
                onClick={() => addBlockedWebsite(stat.site)}
                className="block-btn"
                disabled={blockedWebsites.includes(stat.site)}
              >
                {blockedWebsites.includes(stat.site) ? 'Blocked' : 'Block'}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="blocked-sites">
        <h3>🚫 Blocked Websites</h3>
        <div className="add-blocked">
          <input
            type="text"
            placeholder="Enter website (e.g., youtube.com)"
            value={newWebsite}
            onChange={(e) => setNewWebsite(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addBlockedWebsite()}
          />
          <button onClick={addBlockedWebsite}>Add</button>
        </div>
        
        <div className="blocked-list">
          {blockedWebsites.map(site => (
            <div key={site} className="blocked-item">
              <span>{site}</span>
              <button onClick={() => removeBlockedWebsite(site)}>Remove</button>
            </div>
          ))}
        </div>
        
        <div className="warning">
          ⚠️ Time spent on blocked websites counts as unproductive time
        </div>
      </div>
    </div>
  );
};

export default WebsiteMonitor;