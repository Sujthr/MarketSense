# DeepDive Context Tutor

A Chrome extension that lets you highlight any complex text on a webpage and get an instant, simple explanation powered by Google Gemini AI.

## Features

- **Right-Click to Explain** — Select any text, right-click, and choose "Explain with DeepDive"
- **Simple Explanations** — AI explains concepts as if you're 15, using analogies when helpful
- **Non-Blocking UI** — Results appear in a sleek overlay on the page, no popups or new tabs
- **Secure API Key Storage** — Your Gemini API key is stored locally in Chrome, never hardcoded

## Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/Sujthr/GeminiPlugin.git
   ```
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable **Developer mode** (top-right toggle)
4. Click **Load unpacked** and select the `GeminiPlugin` folder

## Setup

1. Get a free Gemini API key from [Google AI Studio](https://aistudio.google.com/apikey)
2. Click the DeepDive extension icon in your browser toolbar
3. Enter your API key and click **Save Key**

> Your API key is stored locally in your browser's extension storage. It is never hardcoded or shared.

## Usage

1. Navigate to any webpage
2. Highlight a piece of text you want explained
3. Right-click and select **"Explain with DeepDive"**
4. Read the AI-generated explanation in the overlay that appears

## Tech Stack

- **Chrome Extension** (Manifest V3)
- **Google Gemini 2.5 Flash-Lite** for AI explanations
- **Chrome Storage API** for secure local key storage
- **Chrome Context Menus API** for right-click integration

## Project Structure

```
GeminiPlugin/
├── manifest.json    # Extension configuration
├── background.js    # Service worker — context menu + Gemini API calls
├── popup.html       # Popup UI for API key setup
├── popup.js         # API key save/load logic
├── icons/           # Extension icons (SKT branding)
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## License

MIT
