# Troubleshooting Guide

## Extension Not Working - Step by Step Fix

### Step 1: Load the Extension

1. **Open your browser's extension page:**
   - Chrome: `chrome://extensions/`
   - Edge: `edge://extensions/`
   - Brave: `brave://extensions/`
   - Opera: `opera://extensions/`
   - Firefox: `about:debugging#/runtime/this-firefox`

2. **Enable Developer Mode:**
   - Look for a toggle in the top-right corner
   - Turn it ON (it should be blue/enabled)

3. **Load the extension:**
   - Click "Load unpacked" (Chrome/Edge/Brave)
   - Click "Load Temporary Add-on" (Firefox)
   - Select the `dist` folder from this project
   - **Important:** Select the `dist` folder, NOT the root project folder

4. **Verify it's loaded:**
   - You should see "Send to Notes - LLM Capture" in the extensions list
   - The extension should be enabled (toggle is ON)
   - You should see the extension icon in your toolbar

### Step 2: Check Permissions

1. Click on the extension card in `chrome://extensions/`
2. Look for "Site access" or "Permissions"
3. Make sure it shows the supported domains:
   - chat.openai.com
   - claude.ai
   - gemini.google.com
   - copilot.microsoft.com
   - perplexity.ai

### Step 3: Visit a Supported Site

The extension ONLY works on these websites:
- ✅ https://chat.openai.com (ChatGPT)
- ✅ https://claude.ai (Claude)
- ✅ https://gemini.google.com (Gemini)
- ✅ https://copilot.microsoft.com (Copilot)
- ✅ https://perplexity.ai (Perplexity)

❌ It will NOT work on:
- Regular websites
- Google.com
- Your local files
- The test.html file (not included in permissions)

### Step 4: Refresh the Page

**IMPORTANT:** Content scripts only inject when a page loads!

1. Navigate to a supported site (e.g., https://chat.openai.com)
2. Press `F5` or click the refresh button
3. Wait for the page to fully load

### Step 5: Check Console for Confirmation

1. Press `F12` to open Developer Tools
2. Click the "Console" tab
3. Look for these messages:
   ```
   ✅ Send to Notes: Extension loaded successfully!
   📝 Platform detected: chatgpt (or claude, gemini, etc.)
   💡 Select any text to capture it!
   ```

If you see these messages, the extension is working!

### Step 6: Test Text Selection

1. On a supported LLM page, ask the AI a question
2. Wait for a response
3. Select some text from the response (click and drag)
4. Release the mouse button
5. Look for:
   - A blue "Save to Notes" button near your cursor
   - Console message: `📋 Text selected: ...`
   - Console message: `💾 Capture button shown at position: ...`

### Step 7: Save Content

1. Click the "Save to Notes" button
2. You should see:
   - A green notification: "✓ Saved to Notes!"
   - Console message: `💾 Saving content to notes...`
   - Console message: `✅ Content saved successfully!`

### Step 8: View Your Notes

1. Click the extension icon in your browser toolbar
2. You should see your saved notes in the popup
3. If you don't see anything, check the Settings tab

## Common Issues

### Issue: "Nothing happens when I select text"

**Possible causes:**

1. **Not on a supported website**
   - Solution: Make sure you're on chat.openai.com, claude.ai, etc.

2. **Page wasn't refreshed after loading extension**
   - Solution: Press F5 to refresh the page

3. **Extension isn't actually loaded**
   - Solution: Check `chrome://extensions/` and verify it's there and enabled

4. **Browser blocked the extension**
   - Solution: Check for any browser security warnings

### Issue: "No console messages appear"

This means the content script isn't loading. Check:

1. Extension is loaded in `chrome://extensions/`
2. Extension is enabled (toggle is ON)
3. You're on a supported website
4. You refreshed the page after loading the extension
5. No browser errors in the console (red messages)

### Issue: "Button appears but clicking does nothing"

1. Check browser console for errors (red messages)
2. Verify the extension icon is visible in toolbar
3. Try clicking the extension icon - does the popup open?
4. If popup doesn't open, the extension may not be running properly

### Issue: "Extension icon doesn't appear in toolbar"

1. Go to `chrome://extensions/`
2. Find "Send to Notes"
3. Look for the puzzle piece icon or pin icon
4. Click to pin the extension to your toolbar

### Issue: "Notes don't save"

1. Click extension icon - does popup open?
2. Check the Console tab in the popup (F12 while popup is open)
3. Check background service worker errors:
   - Go to `chrome://extensions/`
   - Find "Send to Notes"
   - Click "service worker" link
   - Look for errors

### Issue: "Extension works but I can't find my notes"

1. Click the extension icon in your toolbar
2. Look in the "Notes" tab
3. If empty, check Settings tab
4. Try saving something again and immediately check

## Debugging Steps

### Check Extension Status

```
1. Go to chrome://extensions/
2. Find "Send to Notes - LLM Capture"
3. Check:
   - Enabled? (toggle is ON)
   - Version: 1.0.0
   - ID: (should have one)
   - Errors: (should be none)
```

### Check Console Logs

```
1. Open LLM website (e.g., chat.openai.com)
2. Press F12
3. Go to Console tab
4. Refresh page (F5)
5. Look for "Send to Notes" messages
```

### Check Background Worker

```
1. Go to chrome://extensions/
2. Find "Send to Notes"
3. Click "service worker" or "background page"
4. Check for errors in the console
```

### Check Storage

```
1. Press F12 on any page
2. Go to Application tab (Chrome) or Storage tab (Firefox)
3. Expand "Local Storage" → "Extension"
4. Look for your extension ID
5. Check if notes are being saved
```

## Still Not Working?

### Try a Clean Reinstall

```bash
# 1. Remove extension from browser
Go to chrome://extensions/ → Remove

# 2. Delete dist folder and rebuild
cd /home/user/sendtonotes
rm -rf dist node_modules
npm install
npm run build

# 3. Reload extension
Go to chrome://extensions/ → Load unpacked → Select dist/
```

### Check Build Output

```bash
npm run build

# Should show:
# ✓ content.js
# ✓ background.js
# ✓ popup.js
# ✓ manifest.json
# No errors
```

### Test on Different Sites

Try each supported platform:
1. ChatGPT: https://chat.openai.com
2. Claude: https://claude.ai
3. Gemini: https://gemini.google.com

If it works on one but not others, that's a clue about platform detection.

## Getting Help

If you're still stuck:

1. Check the browser console for error messages
2. Check `chrome://extensions/` for extension errors
3. Try the test.html file (you'll need to add it to manifest permissions first)
4. Check if other extensions are interfering
5. Try in an Incognito/Private window (make sure to enable extension for incognito)

## Quick Test Checklist

- [ ] Extension loaded in `chrome://extensions/`
- [ ] Developer mode is ON
- [ ] Extension is enabled
- [ ] On a supported website (chat.openai.com, claude.ai, etc.)
- [ ] Page was refreshed after loading extension
- [ ] Browser console shows "✅ Send to Notes: Extension loaded successfully!"
- [ ] Text selection shows the capture button
- [ ] Clicking button shows success notification
- [ ] Extension popup opens and shows notes

If all checkboxes are checked, the extension is working correctly! 🎉

## Firefox-Specific Issues

Firefox has stricter content security policies:

1. Temporary extensions are removed when Firefox closes
2. You need to reload every time you restart Firefox
3. Some APIs might work differently
4. Check `about:debugging` for errors

## Performance Tips

- Extension is lightweight and shouldn't affect browser performance
- Notes are stored locally - no network requests
- If you have thousands of notes, consider exporting and cleaning up old ones

## Privacy Note

- All data is stored locally in your browser
- No data is sent to external servers
- Apple Notes integration uses local URL schemes
- Extension only has access to specified LLM websites
