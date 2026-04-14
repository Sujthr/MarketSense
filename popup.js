document.getElementById('saveBtn').addEventListener('click', () => {
  const apiKey = document.getElementById('apiKey').value;
  chrome.storage.local.set({ 'geminiApiKey': apiKey }, () => {
    document.getElementById('status').innerText = 'API Key saved securely!';
  });
});

// Load the key if it already exists
chrome.storage.local.get(['geminiApiKey'], (result) => {
  if (result.geminiApiKey) {
    document.getElementById('apiKey').value = result.geminiApiKey;
  }
});