// Multiple dark mode themes
const darkThemes = {
  // Classic inverted dark mode (BEST for Google Docs, but images get inverted)
  classic: `
    html {
      filter: invert(0.9) hue-rotate(180deg) contrast(0.95) brightness(0.9) !important;
      background-color: #0d1117 !important;
      transition: filter 0.3s ease, background-color 0.3s ease;
    }
    
    /* Restore original look for images, videos, and similar elements */
    img, video, picture, svg, canvas, iframe, input[type="image"] {
      filter: invert(1) hue-rotate(-180deg) brightness(1.1) !important;
    }
    
    html input,
    html textarea,
    html select,
    html [contenteditable="true"] {
      background-color: #161b22 !important;
      color: #fff !important;
      caret-color: #fff !important;
      border: 1px solid #30363d !important;
      -webkit-text-fill-color: #fff !important;
    }
    
    html ::placeholder {
      color: rgba(230,237,243,0.55) !important;
    }
  `,

  // Gentle theme - Fixed input visibility
  gentle: `
    html {
      background-color: #1e1e1e !important;
    }
    
    body {
      background-color: #1e1e1e !important;
      color: #d4d4d4 !important;
    }
    
    * {
      color: #d4d4d4 !important;
      border-color: #3e3e3e !important;
    }
    
    *:not(input):not(textarea):not(select):not(button):not([contenteditable="true"]) {
      background-color: inherit !important;
    }
    
    /* Force visibility for black/white text */
    *[style*="color: #000"], *[style*="color: rgb(0, 0, 0)"], *[style*="color:#000"] {
      color: #fff !important;
    }
    *[style*="color: #fff"], *[style*="color: rgb(255, 255, 255)"], *[style*="color:#fff"] {
      color: #d4d4d4 !important;
    }
    
    a {
      color: #7cb8ff !important;
    }
    
    a:visited {
      color: #b392f0 !important;
    }
    
    /* FIXED: Input fields now have visible contrast */
    button, input, textarea, select, [contenteditable="true"] {
      background-color: #2d2d2d !important;
      color: #e8e8e8 !important;
      border: 1px solid #555 !important;
      caret-color: #e8e8e8 !important;
      -webkit-text-fill-color: #e8e8e8 !important;
    }
    
    input::placeholder, textarea::placeholder {
      color: rgba(232, 232, 232, 0.6) !important;
      opacity: 1 !important;
      -webkit-text-fill-color: rgba(232, 232, 232, 0.6) !important;
    }
    
    img, picture, video, canvas, svg, iframe {
      opacity: 0.9 !important;
    }
    
    code, pre {
      background-color: #2d2d2d !important;
      color: #cccccc !important;
    }
  `,

  // Warm theme - Fixed input visibility
  warm: `
    html {
      background-color: #2b2520 !important;
    }
    
    body {
      background-color: #2b2520 !important;
      color: #e8d5c4 !important;
    }
    
    * {
      color: #e8d5c4 !important;
      border-color: #4a3f35 !important;
    }
    
    *:not(input):not(textarea):not(select):not(button):not([contenteditable="true"]) {
      background-color: inherit !important;
    }
    
    a {
      color: #ffa86a !important;
    }
    
    /* FIXED: Input fields now have visible contrast */
    button, input, textarea, select, [contenteditable="true"] {
      background-color: #3d3228 !important;
      color: #f5e6d3 !important;
      border: 1px solid #6a5a45 !important;
      caret-color: #f5e6d3 !important;
      -webkit-text-fill-color: #f5e6d3 !important;
    }
    
    input::placeholder, textarea::placeholder {
      color: rgba(245, 230, 211, 0.6) !important;
      opacity: 1 !important;
      -webkit-text-fill-color: rgba(245, 230, 211, 0.6) !important;
    }
    
    img, picture, video, canvas, svg, iframe {
      opacity: 0.88 !important;
      filter: sepia(0.05) !important;
    }
  `,

  // Cool theme - Fixed input visibility
  cool: `
    html {
      background-color: #1a1f2e !important;
    }
    
    body {
      background-color: #1a1f2e !important;
      color: #c9d1d9 !important;
    }
    
    * {
      color: #c9d1d9 !important;
      border-color: #30363d !important;
    }
    
    *:not(input):not(textarea):not(select):not(button):not([contenteditable="true"]) {
      background-color: inherit !important;
    }
    
    a {
      color: #58a6ff !important;
    }
    
    /* FIXED: Input fields now have visible contrast */
    button, input, textarea, select, [contenteditable="true"] {
      background-color: #21262d !important;
      color: #e6edf3 !important;
      border: 1px solid #444c56 !important;
      caret-color: #e6edf3 !important;
      -webkit-text-fill-color: #e6edf3 !important;
    }
    
    input::placeholder, textarea::placeholder {
      color: rgba(230, 237, 243, 0.6) !important;
      opacity: 1 !important;
      -webkit-text-fill-color: rgba(230, 237, 243, 0.6) !important;
    }
    
    img, picture, video, canvas, svg, iframe {
      opacity: 0.92 !important;
    }
  `,

  // Midnight theme - Fixed input visibility
  midnight: `
    html {
      background-color: #212935 !important;
    }
    
    body {
      background-color: #343e4c !important;
      color: #c9d1d9 !important;
    }
    
    * {
      color: #c9d1d9 !important;
      border-color: #21262d !important;
    }
    
    *:not(input):not(textarea):not(select):not(button):not([contenteditable="true"]) {
      background-color: inherit !important;
    }
    
    a {
      color: #58a6ff !important;
    }
    
    /* FIXED: Input fields now have visible contrast */
    button, input, textarea, select, [contenteditable="true"] {
      background-color: #161b22 !important;
      color: #e6edf3 !important;
      border: 1px solid #444c56 !important;
      caret-color: #e6edf3 !important;
      -webkit-text-fill-color: #e6edf3 !important;
    }
    
    input::placeholder, textarea::placeholder {
      color: rgba(230, 237, 243, 0.6) !important;
      opacity: 1 !important;
      -webkit-text-fill-color: rgba(230, 237, 243, 0.6) !important;
    }
    
    img, picture, video, canvas, svg, iframe {
      opacity: 0.85 !important;
    }
  `
};

let darkModeStyleElement = null;
let isTranslating = false;
let originalTexts = new Map();
let translationObserver = null;
let currentLanguage = 'none';
let currentTheme = 'classic';

// Apply dark theme
function applyDarkTheme(themeName) {
  const css = darkThemes[themeName];
  if (!css) {
    console.warn(`No theme found for ${themeName}, using classic`);
    themeName = 'classic';
  }

  currentTheme = themeName;

  if (darkModeStyleElement) {
    darkModeStyleElement.remove();
  }
  
  darkModeStyleElement = document.createElement('style');
  darkModeStyleElement.id = 'darklang-theme';
  darkModeStyleElement.textContent = darkThemes[themeName];
  document.head.appendChild(darkModeStyleElement);
}

// Remove dark mode
function removeDarkMode() {
  if (darkModeStyleElement) {
    darkModeStyleElement.remove();
    darkModeStyleElement = null;
  }
}

// Get all text nodes
function getTextNodes(element) {
  const textNodes = [];
  const walk = document.createTreeWalker(
    element,
    NodeFilter.SHOW_TEXT,
    {
      acceptNode: function(node) {
        // Skip script, style, and empty nodes
        if (node.parentElement.tagName === 'SCRIPT' || 
            node.parentElement.tagName === 'STYLE' ||
            node.parentElement.tagName === 'NOSCRIPT' ||
            !node.textContent.trim()) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    }
  );
  
  let node;
  while (node = walk.nextNode()) {
    textNodes.push(node);
  }
  return textNodes;
}

// Translate text using Google Translate (free, no API key needed)
async function translateText(text, targetLang) {
  try {
    // Using Google Translate's public endpoint
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    // Extract translated text
    if (data && data[0]) {
      return data[0].map(item => item[0]).join('');
    }
    return text;
  } catch (error) {
    console.error('Translation error:', error);
    return text;
  }
}

// Translate page content
async function translatePage(targetLang) {
  if (isTranslating) return;
  isTranslating = true;
  currentLanguage = targetLang;
  
  // Store original texts if not already stored
  if (originalTexts.size === 0) {
    const textNodes = getTextNodes(document.body);
    textNodes.forEach(node => {
      originalTexts.set(node, node.textContent);
    });
  }
  
  // Translate in batches
  const textNodes = Array.from(originalTexts.keys());
  const batchSize = 50;
  
  for (let i = 0; i < textNodes.length; i += batchSize) {
    const batch = textNodes.slice(i, i + batchSize);
    
    await Promise.all(batch.map(async (node) => {
      const originalText = originalTexts.get(node);
      if (originalText && originalText.trim().length > 0) {
        const translated = await translateText(originalText, targetLang);
        node.textContent = translated;
      }
    }));
    
    // Small delay between batches to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 100));
  }
  
  isTranslating = false;
  
  // Start observing for new content (like Twitter tweets)
  if (targetLang !== 'none') {
    startDynamicTranslation(targetLang);
  }
}

// Dynamic translation observer for new content (Twitter, feeds, etc.)
function startDynamicTranslation(targetLang) {
  // Stop existing observer
  if (translationObserver) {
    translationObserver.disconnect();
  }
  
  // Create new observer
  translationObserver = new MutationObserver(async (mutations) => {
    for (const mutation of mutations) {
      if (mutation.addedNodes.length > 0) {
        for (const node of mutation.addedNodes) {
          // Only process element nodes
          if (node.nodeType === Node.ELEMENT_NODE) {
            // Get all text nodes in the new content
            const textNodes = getTextNodes(node);
            
            // Translate each text node
            for (const textNode of textNodes) {
              // Skip if already translated
              if (!originalTexts.has(textNode)) {
                const originalText = textNode.textContent;
                originalTexts.set(textNode, originalText);
                
                if (originalText && originalText.trim().length > 0) {
                  const translated = await translateText(originalText, targetLang);
                  textNode.textContent = translated;
                }
                
                // Small delay to avoid overwhelming the API
                await new Promise(resolve => setTimeout(resolve, 50));
              }
            }
          }
        }
      }
    }
  });
  
  // Start observing
  translationObserver.observe(document.body, {
    childList: true,
    subtree: true
  });
}

// Stop dynamic translation
function stopDynamicTranslation() {
  if (translationObserver) {
    translationObserver.disconnect();
    translationObserver = null;
  }
  currentLanguage = 'none';
}

// Check and apply saved settings on page load
async function applySavedSettings() {
  const url = window.location.hostname;
  const siteKey = `site_${url}`;
  
  chrome.storage.sync.get([siteKey, 'autoEnable'], (result) => {
    const siteSettings = result[siteKey] || {};
    const autoEnable = result.autoEnable || false;
    
    console.log(`[DarkLang] Loading settings for ${url}:`, siteSettings); // Debug
    
    // Apply dark mode with saved theme (default to classic)
    if (siteSettings.darkMode || autoEnable) {
      const theme = siteSettings.darkTheme || 'classic';
      console.log(`[DarkLang] Applying theme: ${theme}`); // Debug
      applyDarkTheme(theme);
    }
    
    // Apply translation
    if (siteSettings.language && siteSettings.language !== 'none') {
      translatePage(siteSettings.language);
    }
  });
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'toggleDarkMode') {
    if (request.enabled) {
      const theme = request.theme || 'classic';
      applyDarkTheme(theme);
    } else {
      removeDarkMode();
    }
  }
  
  if (request.action === 'changeTheme') {
    applyDarkTheme(request.theme);
  }
  
  if (request.action === 'translate') {
    stopDynamicTranslation(); // Stop old observer
    translatePage(request.language);
  }
  
  if (request.action === 'stopTranslation') {
    stopDynamicTranslation();
    originalTexts.clear();
  }
  
  return true;
});

// Apply settings when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applySavedSettings);
} else {
  applySavedSettings();
}

// Re-apply translation when navigating on single-page apps (like Twitter)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    // URL changed, re-apply settings after a short delay
    setTimeout(() => {
      if (currentLanguage && currentLanguage !== 'none') {
        translatePage(currentLanguage);
      }
    }, 1000);
  }
}).observe(document, { subtree: true, childList: true });