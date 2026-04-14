// Create the context menu when the extension is installed
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "explain-text",
    title: "Explain with DeepDive",
    contexts: ["selection"]
  });
});

// Listen for the right-click action
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "explain-text") {
    const selectedText = info.selectionText;
    
    // 1. Inject a sleek, non-blocking "Thinking" UI
    chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: () => {
        // Remove any old ones first
        const oldUI = document.getElementById('deepdive-ui');
        if (oldUI) oldUI.remove();

        const loader = document.createElement('div');
        loader.id = 'deepdive-ui';
        loader.style.cssText = 'position:fixed; top:20px; right:20px; background:#4285f4; color:white; padding:15px; border-radius:8px; z-index:999999; font-family:sans-serif; box-shadow:0 4px 12px rgba(0,0,0,0.15); transition: all 0.3s ease;';
        loader.innerText = 'DeepDive is thinking... 🤔';
        document.body.appendChild(loader);
      }
    });

    // 2. Get the API key and call Gemini
    chrome.storage.local.get(['geminiApiKey'], async (result) => {
      const apiKey = result.geminiApiKey;
      
      // Handle missing API Key
      if (!apiKey) {
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          func: () => {
             document.getElementById('deepdive-ui').innerText = '⚠️ Please set your Gemini API key in the extension popup!';
             setTimeout(() => document.getElementById('deepdive-ui').remove(), 4000);
          }
        });
        return;
      }

      try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{
              parts: [{ text: `Explain the following text as if I am 15 years old. Use an analogy if it helps. Keep it under 3 sentences. Text: "${selectedText}"` }]
            }]
          })
        });

        const data = await response.json();
        
        // Check if the API returned an error (like an invalid key)
        if (data.error) {
            throw new Error(data.error.message);
        }

        const explanation = data.candidates[0].content.parts[0].text;

        // 3. Inject the result into the page beautifully
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          func: (text) => {
            const ui = document.getElementById('deepdive-ui');
            ui.style.background = '#ffffff';
            ui.style.color = '#202124';
            ui.style.border = '1px solid #dadce0';
            ui.style.maxWidth = '350px';
            ui.style.lineHeight = '1.5';
            ui.innerHTML = `<strong>✨ DeepDive Explanation:</strong><br><br>${text}<br><br><button id="dd-close" style="background:#ea4335; color:white; border:none; padding:6px 12px; border-radius:4px; cursor:pointer; font-weight:bold;">Close</button>`;
            
            document.getElementById('dd-close').onclick = () => ui.remove();
          },
          args: [explanation]
        });

      } catch (error) {
        // Handle network or API errors gracefully
        console.error("Gemini API Error:", error);
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          func: (errMsg) => {
            const ui = document.getElementById('deepdive-ui');
            ui.style.background = '#ea4335';
            ui.innerText = `Error: ${errMsg}`;
            setTimeout(() => ui.remove(), 5000);
          },
          args: [error.message]
        });
      }
    });
  }
});