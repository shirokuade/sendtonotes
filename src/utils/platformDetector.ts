export type Platform = 'chatgpt' | 'claude' | 'gemini' | 'copilot' | 'perplexity' | 'unknown';

export class PlatformDetector {
  static detect(): Platform {
    const hostname = window.location.hostname;

    if (hostname.includes('openai.com')) return 'chatgpt';
    if (hostname.includes('claude.ai')) return 'claude';
    if (hostname.includes('gemini.google.com') || hostname.includes('bard.google.com')) return 'gemini';
    if (hostname.includes('bing.com') || hostname.includes('copilot.microsoft.com')) return 'copilot';
    if (hostname.includes('perplexity.ai')) return 'perplexity';

    return 'unknown';
  }

  static getResponseSelector(platform: Platform): string {
    const selectors: Record<Platform, string> = {
      'chatgpt': '[data-message-author-role="assistant"]',
      'claude': '[data-testid="message"]',
      'gemini': '.model-response-text',
      'copilot': '.ac-textBlock',
      'perplexity': '.prose',
      'unknown': 'p, div'
    };

    return selectors[platform];
  }

  static getResponseContainers(): NodeListOf<Element> {
    const platform = this.detect();
    const selector = this.getResponseSelector(platform);
    return document.querySelectorAll(selector);
  }
}
