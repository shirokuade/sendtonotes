import { CapturedContent, Settings } from '../types';
import { StorageManager } from '../utils/storage';

class BackgroundService {
  constructor() {
    this.init();
  }

  private init(): void {
    // Listen for messages from content scripts
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      this.handleMessage(message, sender, sendResponse);
      return true; // Keep channel open for async response
    });

    // Initialize default settings on install
    chrome.runtime.onInstalled.addListener(() => {
      this.onInstalled();
    });
  }

  private async onInstalled(): Promise<void> {
    // Check if this is first install
    const settings = await StorageManager.getSettings();

    // If no settings exist, show onboarding
    if (!settings.defaultNote && settings.defaultNote !== null) {
      // Open popup or welcome page
      chrome.action.openPopup();
    }
  }

  private async handleMessage(
    message: any,
    sender: chrome.runtime.MessageSender,
    sendResponse: (response: any) => void
  ): Promise<void> {
    try {
      switch (message.type) {
        case 'CAPTURE_CONTENT':
          await this.handleCaptureContent(message.data);
          sendResponse({ success: true });
          break;

        case 'GET_NOTES':
          const notes = await StorageManager.getNotes();
          sendResponse({ success: true, data: notes });
          break;

        case 'GET_SETTINGS':
          const settings = await StorageManager.getSettings();
          sendResponse({ success: true, data: settings });
          break;

        case 'SAVE_TO_APPLE_NOTES':
          await this.saveToAppleNotes(message.data);
          sendResponse({ success: true });
          break;

        default:
          sendResponse({ success: false, error: 'Unknown message type' });
      }
    } catch (error) {
      console.error('Background service error:', error);
      sendResponse({ success: false, error: String(error) });
    }
  }

  private async handleCaptureContent(content: CapturedContent): Promise<void> {
    const settings = await StorageManager.getSettings();

    // Prepare note content
    const timestamp = new Date(content.timestamp).toLocaleString();
    let noteContent = content.text;

    if (settings.includeSource) {
      noteContent = `Source: ${content.source} (${content.url})\nCaptured: ${timestamp}\n\n${noteContent}`;
    }

    // Check if we should append to existing note or create new one
    if (settings.defaultNote) {
      // Append to existing note
      await StorageManager.appendToNote(settings.defaultNote, noteContent);
    } else {
      // Create new note
      const title = this.generateNoteTitle(content);
      await StorageManager.createNote(title, noteContent, content.source);
    }

    // If Apple Notes is enabled, also save there
    if (settings.appleNotesEnabled) {
      await this.saveToAppleNotes(content);
    }

    // Show notification
    this.showNotification('Content saved to notes!');
  }

  private generateNoteTitle(content: CapturedContent): string {
    const platform = content.source.charAt(0).toUpperCase() + content.source.slice(1);
    const date = new Date(content.timestamp).toLocaleDateString();
    const preview = content.text.substring(0, 50).trim();

    return `${platform} - ${date} - ${preview}${content.text.length > 50 ? '...' : ''}`;
  }

  private async saveToAppleNotes(content: CapturedContent): Promise<void> {
    // Create Apple Notes URL scheme
    const title = this.generateNoteTitle(content);
    const body = encodeURIComponent(content.text);

    // Apple Notes URL scheme format
    const appleNotesUrl = `x-apple-notes://create?title=${encodeURIComponent(title)}&body=${body}`;

    // Attempt to open Apple Notes
    // Note: This will only work on macOS/iOS
    try {
      await chrome.tabs.create({ url: appleNotesUrl, active: false });
      // Close the tab immediately as it just triggers the URL scheme
      setTimeout(async () => {
        const tabs = await chrome.tabs.query({ url: appleNotesUrl });
        tabs.forEach(tab => tab.id && chrome.tabs.remove(tab.id));
      }, 1000);
    } catch (error) {
      console.error('Failed to open Apple Notes:', error);
    }
  }

  private showNotification(message: string): void {
    chrome.notifications.create({
      type: 'basic',
      iconUrl: '../icons/icon48.png',
      title: 'Send to Notes',
      message: message
    });
  }
}

// Initialize background service
new BackgroundService();
