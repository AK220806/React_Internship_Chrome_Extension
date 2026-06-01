// Track active tab time
let activeTabId = null;
let activeTabUrl = null;
let startTime = null;
let dailyStats = {};

// Initialize storage and set up alarms
chrome.runtime.onInstalled.addListener(() => {
  // Initialize daily stats
  const today = new Date().toDateString();
  chrome.storage.local.get(['dailyStats'], (result) => {
    if (!result.dailyStats) {
      dailyStats[today] = { websites: {}, totalTime: 0, productiveTime: 0 };
      chrome.storage.local.set({ dailyStats });
    }
  });
  
  // Set up alarm to check for day rollover
  chrome.alarms.create('checkDay', { periodInMinutes: 1 });
  
  // Set up idle detection
  chrome.idle.setDetectionInterval(60);
});

// Track tab activation
chrome.tabs.onActivated.addListener((activeInfo) => {
  updateTracking(activeTabId);
  chrome.tabs.get(activeInfo.tabId, (tab) => {
    if (!chrome.runtime.lastError && tab.url && !tab.url.startsWith('chrome://')) {
      activeTabId = tab.id;
      activeTabUrl = new URL(tab.url).hostname;
      startTime = Date.now();
    }
  });
});

// Track tab updates
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (tabId === activeTabId && changeInfo.url) {
    updateTracking(activeTabId);
    if (!changeInfo.url.startsWith('chrome://')) {
      activeTabUrl = new URL(changeInfo.url).hostname;
      startTime = Date.now();
    }
  }
});

// Track idle state
chrome.idle.onStateChanged.addListener((newState) => {
  if (newState === 'idle' || newState === 'locked') {
    updateTracking(activeTabId);
    activeTabUrl = null;
    startTime = null;
  } else if (newState === 'active' && activeTabId) {
    startTime = Date.now();
  }
});

// Update tracking data
function updateTracking(tabId) {
  if (activeTabUrl && startTime) {
    const timeSpent = (Date.now() - startTime) / 1000; // in seconds
    
    if (timeSpent > 0 && timeSpent < 3600) { // Sanity check
      saveTimeSpent(activeTabUrl, timeSpent);
    }
  }
}

// Save time spent on website
function saveTimeSpent(website, timeSpent) {
  const today = new Date().toDateString();
  
  chrome.storage.local.get(['dailyStats', 'blockedWebsites'], (result) => {
    let stats = result.dailyStats || {};
    let blockedWebsites = result.blockedWebsites || [];
    
    if (!stats[today]) {
      stats[today] = { websites: {}, totalTime: 0, productiveTime: 0 };
    }
    
    if (!stats[today].websites[website]) {
      stats[today].websites[website] = 0;
    }
    
    stats[today].websites[website] += timeSpent;
    stats[today].totalTime += timeSpent;
    
    // Check if website is productive (not in blocked list)
    const isProductive = !blockedWebsites.includes(website);
    if (isProductive) {
      stats[today].productiveTime += timeSpent;
    }
    
    chrome.storage.local.set({ dailyStats: stats });
  });
}

// Check for day rollover
chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'checkDay') {
    const today = new Date().toDateString();
    chrome.storage.local.get(['dailyStats'], (result) => {
      if (!result.dailyStats[today]) {
        // New day, reset daily stats
        chrome.storage.local.set({ 
          dailyStats: { ...result.dailyStats, [today]: { websites: {}, totalTime: 0, productiveTime: 0 } }
        });
      }
    });
  }
});