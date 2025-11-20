# Send to Notes - LLM Capture Plugin

A browser extension that captures LLM responses and saves them to your notes. Works with ChatGPT, Claude, Gemini, Copilot, Perplexity, and more!

## Features

- **Text Selection Capture**: Select any text on LLM platforms and save it with one click
- **Block Capture**: Hover over LLM responses to capture entire response blocks
- **Smart Detection**: Automatically detects popular LLM platforms and adapts accordingly
- **Flexible Storage**: Create new notes or append to existing ones
- **Apple Notes Integration**: Optionally sync captured content to Apple Notes (macOS/iOS)
- **Source Tracking**: Automatically includes platform, URL, and timestamp with captured content
- **Export Options**: Export notes as text files

## Supported Platforms

- ChatGPT (chat.openai.com)
- Claude (claude.ai)
- Gemini (gemini.google.com)
- Microsoft Copilot (copilot.microsoft.com)
- Perplexity AI (perplexity.ai)
- And more!

## Installation

### Development Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sendtonotes
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Build the extension**
   ```bash
   npm run build
   ```

4. **Load in your browser**

   **Chrome/Edge:**
   1. Open `chrome://extensions/` (or `edge://extensions/`)
   2. Enable "Developer mode" (toggle in top-right)
   3. Click "Load unpacked"
   4. Select the `dist` folder

   **Firefox:**
   1. Open `about:debugging#/runtime/this-firefox`
   2. Click "Load Temporary Add-on"
   3. Select the `manifest.json` file in the `dist` folder

## Usage

### First Time Setup

1. Click the extension icon in your browser toolbar
2. Configure your preferences:
   - Choose to create new notes or append to existing ones
   - Enable/disable source information
   - Enable Apple Notes integration (optional)

### Capturing Content

#### Method 1: Text Selection
1. Visit any supported LLM platform
2. Select the text you want to capture
3. Click the "Save to Notes" button that appears
4. Content is automatically saved!

#### Method 2: Block Capture
1. Hover over any LLM response
2. Click the capture button (📄) that appears in the top-right
3. The entire response is saved!

### Managing Notes

1. Click the extension icon to open the popup
2. View all your captured notes in the "Notes" tab
3. Export notes as text files
4. Send individual notes to Apple Notes
5. Delete notes you no longer need

## Configuration Options

### Save Behavior

- **Create new note each time**: Every capture creates a separate note
- **Append to existing note**: All captures are added to a selected note

### Content Options

- **Include source information**: Adds platform name, URL, and timestamp to captures
- **Auto-sync to Apple Notes**: Automatically sends captures to Apple Notes (macOS/iOS only)

## Development

### Project Structure

```
sendtonotes/
├── src/
│   ├── background/       # Background service worker
│   ├── content/          # Content scripts (injected into LLM pages)
│   ├── popup/            # Extension popup UI
│   ├── types/            # TypeScript type definitions
│   └── utils/            # Utility functions
├── icons/                # Extension icons
├── manifest.json         # Extension manifest
├── webpack.config.js     # Webpack configuration
└── package.json          # Project dependencies
```

### Build Scripts

- `npm run build` - Production build
- `npm run dev` - Development build with watch mode
- `npm run type-check` - TypeScript type checking

### Tech Stack

- **TypeScript** - Type-safe JavaScript
- **React** - UI components for popup
- **Webpack** - Module bundling
- **Chrome Extension API** - Browser extension functionality

## Apple Notes Integration

The extension can automatically send captured content to Apple Notes using the `x-apple-notes://` URL scheme. This feature:

- Works on macOS and iOS devices
- Creates new notes with captured content
- Includes title and timestamp
- Requires Apple Notes integration to be enabled in settings

**Note**: This feature only works on Apple devices (macOS/iOS) as it uses Apple's proprietary URL scheme.

## Privacy

- All notes are stored locally in your browser using `chrome.storage.local`
- No data is sent to external servers
- Apple Notes integration (when enabled) uses local URL schemes
- The extension only has permissions for supported LLM platforms

## Troubleshooting

### Extension doesn't appear
- Make sure you've loaded the extension in developer mode
- Check that the `dist` folder was created during build
- Try reloading the extension

### Capture button doesn't show
- Refresh the LLM page after installing the extension
- Check that you're on a supported platform
- Look in the browser console for any errors

### Apple Notes integration doesn't work
- This feature only works on macOS/iOS
- Ensure Apple Notes is installed and configured
- Check that the integration is enabled in extension settings

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## License

MIT License - See LICENSE file for details

## Roadmap

- [ ] Support for more LLM platforms
- [ ] Cloud sync options
- [ ] Rich text formatting preservation
- [ ] Browser bookmarklet version
- [ ] Mobile app support
- [ ] Tags and categories for notes
- [ ] Full-text search
- [ ] Note organization and folders
- [ ] Export to Markdown/PDF

## Support

For issues, questions, or feature requests, please open an issue on GitHub.
