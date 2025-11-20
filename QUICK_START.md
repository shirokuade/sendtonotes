# Quick Start Guide

Get Send to Notes running in 5 minutes!

## Prerequisites

- Node.js 16+ and npm
- A Chromium-based browser (Chrome, Edge, Brave, etc.) or Firefox

## Installation

### 1. Install Dependencies

```bash
npm install
```

This will install:
- TypeScript
- React & React DOM
- Webpack and loaders
- Chrome types
- Other dev dependencies

### 2. Build the Extension

```bash
npm run build
```

This creates a `dist/` folder with:
- Bundled JavaScript files
- Extension manifest
- Icons
- HTML and CSS files

### 3. Load in Browser

#### Chrome/Edge/Brave

1. Open your browser
2. Go to extensions page:
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
   - Brave: `brave://extensions/`
3. Enable **Developer mode** (toggle in top-right corner)
4. Click **Load unpacked**
5. Select the `dist` folder from this project
6. The extension icon should appear in your toolbar!

#### Firefox

1. Open Firefox
2. Go to `about:debugging#/runtime/this-firefox`
3. Click **Load Temporary Add-on**
4. Navigate to the `dist` folder
5. Select the `manifest.json` file
6. Extension loaded!

> **Note**: In Firefox, temporary extensions are removed when you close the browser. You'll need to reload them each time.

## First Use

1. **Click the extension icon** in your toolbar
2. You'll see the welcome screen
3. **Configure settings**:
   - Choose save behavior (new note vs append)
   - Enable/disable source information
   - Optionally enable Apple Notes integration

## Try It Out!

1. **Visit a supported platform**:
   - ChatGPT: https://chat.openai.com
   - Claude: https://claude.ai
   - Gemini: https://gemini.google.com
   - Copilot: https://copilot.microsoft.com
   - Perplexity: https://perplexity.ai

2. **Ask the AI a question**

3. **Capture the response**:
   - **Method 1**: Select any text and click "Save to Notes"
   - **Method 2**: Hover over the response and click the capture button

4. **View your notes**:
   - Click the extension icon
   - See all captured content in the Notes tab

## Development Mode

For active development with auto-reload:

```bash
npm run dev
```

This starts webpack in watch mode. Changes to source files will automatically rebuild.

To see changes in your browser:
1. Make code changes
2. Wait for webpack to finish building (watch the terminal)
3. Go to extensions page
4. Click the reload button for Send to Notes
5. Refresh any LLM pages you have open

## Common Issues

### "Cannot read property of undefined" errors
- Make sure you've run `npm install`
- Try deleting `node_modules` and `dist`, then reinstall:
  ```bash
  rm -rf node_modules dist
  npm install
  npm run build
  ```

### Extension doesn't show up
- Check that Developer Mode is enabled
- Verify the `dist` folder exists and contains files
- Look for errors in the Extensions page

### Capture button doesn't appear
- Refresh the LLM page after loading the extension
- Check browser console for errors (F12)
- Verify you're on a supported platform

### Build errors
- Check Node.js version: `node --version` (should be 16+)
- Clear npm cache: `npm cache clean --force`
- Remove and reinstall: `rm -rf node_modules && npm install`

## Next Steps

- Read [README.md](./README.md) for full documentation
- Check [CONTRIBUTING.md](./CONTRIBUTING.md) to contribute
- Explore the source code in `src/`

## File Structure

```
dist/                    # Built extension (load this in browser)
├── background.js        # Background service worker
├── content.js           # Content script (injected into pages)
├── content.css          # Content script styles
├── popup.js             # Popup UI code
├── popup.html           # Popup HTML
├── manifest.json        # Extension manifest
└── icons/               # Extension icons

src/                     # Source code
├── background/          # Background service worker source
├── content/            # Content script source
├── popup/              # Popup UI source (React)
├── types/              # TypeScript types
└── utils/              # Shared utilities
```

## Useful Commands

```bash
# Install dependencies
npm install

# Development build with watch
npm run dev

# Production build
npm run build

# TypeScript type checking
npm run type-check
```

## Getting Help

- Check the [README](./README.md)
- Look at existing [issues](../../issues)
- Open a new issue if you're stuck

Happy coding! 🚀
