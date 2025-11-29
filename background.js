// Background service worker for the extension

// Listen for extension installation
chrome.runtime.onInstalled.addListener(() => {
  console.log('DarkLang Pro extension installed!');
  
  // Set default settings
  chrome.storage.sync.set({
    autoEnable: false
  });
});

// Listen for tab updates to apply settings automatically
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  // Only run when page is fully loaded
  if (changeInfo.status === 'complete' && tab.url) {
    // Apply saved settings
    applySavedSettingsToTab(tabId, tab.url);
  }
});

// Apply saved settings to a tab
async function applySavedSettingsToTab(tabId, url) {
  try {
    const hostname = new URL(url).hostname;
    const siteKey = `site_${hostname}`;
    
    const result = await chrome.storage.sync.get([siteKey, 'autoEnable']);
    const siteSettings = result[siteKey] || {};
    const autoEnable = result.autoEnable || false;
    
    console.log(`[DarkLang BG] Settings for ${hostname}:`, siteSettings); // Debug
    
    // Check if we should apply dark mode
    if (siteSettings.darkMode || autoEnable) {
      const theme = siteSettings.darkTheme || 'classic'; // Default to classic
      console.log(`[DarkLang BG] Applying theme: ${theme}`); // Debug
      
      // Wait a bit for content script to load
      setTimeout(() => {
        chrome.tabs.sendMessage(tabId, {
          action: 'toggleDarkMode',
          enabled: true,
          theme: theme
        }).catch(() => {
          // Ignore errors (e.g., if content script not ready)
        });
      }, 100);
    }
    
    // Check if we should apply translation
    if (siteSettings.language && siteSettings.language !== 'none') {
      setTimeout(() => {
        chrome.tabs.sendMessage(tabId, {
          action: 'translate',
          language: siteSettings.language
        }).catch(() => {
          // Ignore errors
        });
      }, 200);
    }
  } catch (error) {
    // Ignore errors for non-http URLs
  }
}

// Handle messages from content script or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getSettings') {
    chrome.storage.sync.get(null, (items) => {
      sendResponse(items);
    });
    return true; // Will respond asynchronously
  }
});