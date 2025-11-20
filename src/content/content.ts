import { PlatformDetector } from '../utils/platformDetector';
import { CapturedContent } from '../types';

class ContentCapture {
  private captureButton: HTMLElement | null = null;
  private isInitialized = false;

  constructor() {
    this.init();
  }

  private init(): void {
    if (this.isInitialized) return;
    this.isInitialized = true;

    console.log('✅ Send to Notes: Extension loaded successfully!');
    console.log('📝 Platform detected:', PlatformDetector.detect());
    console.log('💡 Select any text to capture it!');

    // Listen for text selection
    document.addEventListener('mouseup', this.handleSelection.bind(this));

    // Add capture buttons to response blocks
    this.addCaptureButtonsToResponses();

    // Watch for new responses (for dynamic content)
    this.observeNewResponses();
  }

  private handleSelection(event: MouseEvent): void {
    const selection = window.getSelection();
    if (!selection || selection.toString().trim().length === 0) {
      this.hideFloatingButton();
      return;
    }

    const selectedText = selection.toString();
    console.log('📋 Text selected:', selectedText.substring(0, 50) + (selectedText.length > 50 ? '...' : ''));
    this.showFloatingButton(event.clientX, event.clientY, selectedText);
  }

  private showFloatingButton(x: number, y: number, selectedText: string): void {
    this.hideFloatingButton();

    const button = document.createElement('div');
    button.className = 'stn-floating-capture-button';
    button.innerHTML = `
      <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
        <path d="M14 3H2C1.45 3 1 3.45 1 4V12C1 12.55 1.45 13 2 13H14C14.55 13 15 12.55 15 12V4C15 3.45 14.55 3 14 3ZM14 12H2V4H14V12Z"/>
        <path d="M4 6H12V7H4V6Z"/>
        <path d="M4 8H12V9H4V8Z"/>
        <path d="M4 10H9V11H4V10Z"/>
      </svg>
      <span>Save to Notes</span>
    `;

    button.style.left = `${x}px`;
    button.style.top = `${y + 20}px`;

    button.addEventListener('click', () => {
      this.captureSelectedText(selectedText);
      this.hideFloatingButton();
    });

    document.body.appendChild(button);
    this.captureButton = button;
    console.log('💾 Capture button shown at position:', x, y);
  }

  private hideFloatingButton(): void {
    if (this.captureButton) {
      this.captureButton.remove();
      this.captureButton = null;
    }
  }

  private addCaptureButtonsToResponses(): void {
    const platform = PlatformDetector.detect();
    const selector = PlatformDetector.getResponseSelector(platform);
    const responses = document.querySelectorAll(selector);

    responses.forEach((response) => {
      // Skip if already has a button
      if (response.querySelector('.stn-block-capture-button')) {
        return;
      }

      const button = document.createElement('button');
      button.className = 'stn-block-capture-button';
      button.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 16 16" fill="currentColor">
          <path d="M14 3H2C1.45 3 1 3.45 1 4V12C1 12.55 1.45 13 2 13H14C14.55 13 15 12.55 15 12V4C15 3.45 14.55 3 14 3Z"/>
        </svg>
      `;
      button.title = 'Save this response to notes';

      button.addEventListener('click', (e) => {
        e.stopPropagation();
        this.captureBlock(response);
      });

      // Position the button at the top-right of the response
      const wrapper = document.createElement('div');
      wrapper.className = 'stn-response-wrapper';
      response.parentNode?.insertBefore(wrapper, response);
      wrapper.appendChild(response);
      wrapper.appendChild(button);
    });
  }

  private observeNewResponses(): void {
    const observer = new MutationObserver((mutations) => {
      // Debounce to avoid excessive calls
      setTimeout(() => {
        this.addCaptureButtonsToResponses();
      }, 500);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  private captureSelectedText(text: string): void {
    const content: CapturedContent = {
      text: text,
      html: text, // For selected text, HTML is same as text
      source: PlatformDetector.detect(),
      url: window.location.href,
      timestamp: Date.now()
    };

    console.log('💾 Saving content to notes...');
    this.sendToBackground(content);

    // Show temporary success message
    const tempNotification = document.createElement('div');
    tempNotification.textContent = '✓ Saved to Notes!';
    tempNotification.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: #10B981;
      color: white;
      padding: 12px 20px;
      border-radius: 8px;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
      font-size: 14px;
      z-index: 999999;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
      animation: fadeIn 0.3s ease;
    `;
    document.body.appendChild(tempNotification);
    setTimeout(() => tempNotification.remove(), 2000);

    console.log('✅ Content saved successfully!');
  }

  private captureBlock(element: Element): void {
    const text = element.textContent || '';
    const html = element.innerHTML || '';

    const content: CapturedContent = {
      text: text.trim(),
      html: html,
      source: PlatformDetector.detect(),
      url: window.location.href,
      timestamp: Date.now()
    };

    this.sendToBackground(content);
    this.showSuccessNotification(element);
  }

  private sendToBackground(content: CapturedContent): void {
    chrome.runtime.sendMessage({
      type: 'CAPTURE_CONTENT',
      data: content
    });
  }

  private showSuccessNotification(element: Element): void {
    const notification = document.createElement('div');
    notification.className = 'stn-success-notification';
    notification.textContent = '✓ Saved to Notes';

    const wrapper = element.closest('.stn-response-wrapper');
    if (wrapper) {
      wrapper.appendChild(notification);

      setTimeout(() => {
        notification.remove();
      }, 2000);
    }
  }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new ContentCapture());
} else {
  new ContentCapture();
}
