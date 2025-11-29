// Get current tab
async function getCurrentTab() {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return tab;
}

// Show status message
function showStatus(message, duration = 2000) {
  const status = document.getElementById('status');
  status.textContent = message;
  status.classList.add('show');
  setTimeout(() => {
    status.classList.remove('show');
  }, duration);
}

// Load saved settings
async function loadSettings() {
  const tab = await getCurrentTab();
  const url = new URL(tab.url).hostname;
  
  // Get global settings
  const { autoEnable = false } = await chrome.storage.sync.get('autoEnable');
  document.getElementById('autoEnableToggle').checked = autoEnable;
  
  // Get site-specific settings
  const siteKey = `site_${url}`;
  const { [siteKey]: siteSettings = {} } = await chrome.storage.sync.get(siteKey);
  
  console.log(`[DarkLang Popup] Settings for ${url}:`, siteSettings); // Debug
  
  document.getElementById('darkModeToggle').checked = siteSettings.darkMode || autoEnable;
  document.getElementById('themeSelect').value = siteSettings.darkTheme || 'classic';
  document.getElementById('languageSelect').value = siteSettings.language || 'none';
}

// Save dark mode setting
async function saveDarkMode(enabled) {
  const tab = await getCurrentTab();
  const url = new URL(tab.url).hostname;
  const siteKey = `site_${url}`;
  
  const { [siteKey]: siteSettings = {} } = await chrome.storage.sync.get(siteKey);
  siteSettings.darkMode = enabled;
  
  // If no theme is saved yet, set classic as default
  if (!siteSettings.darkTheme) {
    siteSettings.darkTheme = 'classic';
  }
  
  await chrome.storage.sync.set({ [siteKey]: siteSettings });
  
  // Apply immediately with current theme
  const theme = siteSettings.darkTheme || 'classic';
  chrome.tabs.sendMessage(tab.id, { 
    action: 'toggleDarkMode', 
    enabled: enabled,
    theme: theme
  });
  
  showStatus(enabled ? '🌙 Dark mode enabled' : '☀️ Dark mode disabled');
}

// Save and apply theme change
async function changeTheme() {
  const tab = await getCurrentTab();
  const url = new URL(tab.url).hostname;
  const siteKey = `site_${url}`;
  const theme = document.getElementById('themeSelect').value;
  
  // Get current settings
  const { [siteKey]: siteSettings = {} } = await chrome.storage.sync.get(siteKey);
  
  // Save the new theme
  siteSettings.darkTheme = theme;
  
  // If dark mode isn't enabled, enable it now
  if (!siteSettings.darkMode) {
    siteSettings.darkMode = true;
    document.getElementById('darkModeToggle').checked = true;
  }
  
  // Save to storage
  await chrome.storage.sync.set({ [siteKey]: siteSettings });
  
  console.log(`Saved theme for ${url}:`, theme); // Debug log
  
  // Apply the theme immediately
  chrome.tabs.sendMessage(tab.id, { 
    action: 'changeTheme', 
    theme: theme 
  }).catch(err => console.log('Message send error:', err));
  
  const themeNames = {
    classic: 'Classic',
    gentle: 'Gentle',
    warm: 'Warm',
    cool: 'Cool', 
    midnight: 'Midnight'
  };
  showStatus(`🎨 Theme changed to ${themeNames[theme]}`);
}

// Save auto-enable setting
async function saveAutoEnable(enabled) {
  await chrome.storage.sync.set({ autoEnable: enabled });
  showStatus(enabled ? 'Auto dark mode enabled' : 'Auto dark mode disabled');
}

// Translate page
async function translatePage() {
  const tab = await getCurrentTab();
  const language = document.getElementById('languageSelect').value;
  
  if (language === 'none') {
    showStatus('Please select a language');
    return;
  }
  
  const url = new URL(tab.url).hostname;
  const siteKey = `site_${url}`;
  
  const { [siteKey]: siteSettings = {} } = await chrome.storage.sync.get(siteKey);
  siteSettings.language = language;
  await chrome.storage.sync.set({ [siteKey]: siteSettings });
  
  showStatus('🌐 Translating page...', 3000);
  
  chrome.tabs.sendMessage(tab.id, { 
    action: 'translate', 
    language: language 
  });
}

// Reset translation
async function resetTranslation() {
  const tab = await getCurrentTab();
  const url = new URL(tab.url).hostname;
  const siteKey = `site_${url}`;
  
  const { [siteKey]: siteSettings = {} } = await chrome.storage.sync.get(siteKey);
  siteSettings.language = 'none';
  await chrome.storage.sync.set({ [siteKey]: siteSettings });
  
  document.getElementById('languageSelect').value = 'none';
  
  // Stop dynamic translation
  chrome.tabs.sendMessage(tab.id, { action: 'stopTranslation' });
  
  showStatus('♻️ Reloading original...');
  chrome.tabs.reload(tab.id);
}

// Event listeners
document.getElementById('darkModeToggle').addEventListener('change', (e) => {
  saveDarkMode(e.target.checked);
});

document.getElementById('themeSelect').addEventListener('change', changeTheme);

document.getElementById('autoEnableToggle').addEventListener('change', (e) => {
  saveAutoEnable(e.target.checked);
});

document.getElementById('translateBtn').addEventListener('click', translatePage);
document.getElementById('resetBtn').addEventListener('click', resetTranslation);

// Load settings on popup open
loadSettings();