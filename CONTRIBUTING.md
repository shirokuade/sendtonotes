# Contributing to Send to Notes

Thank you for considering contributing to Send to Notes! This document provides guidelines for contributing to the project.

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Create a new branch: `git checkout -b feature/your-feature-name`
4. Make your changes
5. Test your changes thoroughly
6. Commit with clear messages: `git commit -m "Add: description of your changes"`
7. Push to your fork: `git push origin feature/your-feature-name`
8. Open a Pull Request

## Development Setup

```bash
# Install dependencies
npm install

# Start development mode (with watch)
npm run dev

# Build for production
npm run build

# Type check
npm run type-check
```

## Project Structure

- `src/background/` - Background service worker for message handling
- `src/content/` - Content scripts injected into LLM pages
- `src/popup/` - React-based popup UI
- `src/types/` - TypeScript type definitions
- `src/utils/` - Shared utility functions

## Coding Guidelines

### TypeScript

- Use TypeScript for all new code
- Define proper types/interfaces in `src/types/`
- Avoid using `any` type
- Use strict type checking

### React Components

- Use functional components with hooks
- Keep components small and focused
- Use proper prop typing
- Follow React best practices

### Styling

- Use CSS modules or scoped CSS
- Follow the existing design system
- Ensure dark mode compatibility
- Make UI responsive

### Code Quality

- Write clean, readable code
- Add comments for complex logic
- Follow existing code style
- Keep functions small and focused

## Adding Support for New LLM Platforms

To add support for a new LLM platform:

1. **Update manifest.json**
   - Add the platform URL to `host_permissions`
   - Add to `content_scripts.matches`

2. **Update platformDetector.ts**
   - Add platform detection in `detect()` method
   - Add response selector in `getResponseSelector()`

3. **Test thoroughly**
   - Verify text selection works
   - Verify block capture works
   - Check that styling doesn't conflict

Example:
```typescript
// In platformDetector.ts
static detect(): Platform {
  const hostname = window.location.hostname;
  // ... existing checks ...
  if (hostname.includes('newplatform.com')) return 'newplatform';
  return 'unknown';
}

static getResponseSelector(platform: Platform): string {
  const selectors: Record<Platform, string> = {
    // ... existing selectors ...
    'newplatform': '.response-class',
    'unknown': 'p, div'
  };
  return selectors[platform];
}
```

## Feature Requests

Before implementing a new feature:

1. Check existing issues to avoid duplication
2. Open an issue to discuss the feature
3. Wait for feedback from maintainers
4. Implement after approval

## Bug Reports

When reporting bugs, please include:

- Browser name and version
- Extension version
- Steps to reproduce
- Expected vs actual behavior
- Screenshots (if applicable)
- Console errors (if any)

## Pull Request Process

1. **Update documentation** if needed
2. **Add tests** for new functionality (when testing is implemented)
3. **Ensure build passes**: `npm run build`
4. **Check types**: `npm run type-check`
5. **Write clear PR description**:
   - What does this PR do?
   - Why is this change needed?
   - How was it tested?
6. **Link related issues**
7. **Be responsive** to review feedback

## Code Review

- Be respectful and constructive
- Focus on the code, not the person
- Explain your suggestions clearly
- Be open to discussion

## Areas to Contribute

### High Priority
- Support for more LLM platforms
- Bug fixes
- Performance improvements
- Accessibility improvements

### Medium Priority
- UI/UX enhancements
- Documentation improvements
- Code refactoring
- Testing infrastructure

### Nice to Have
- Cloud sync options
- Rich text formatting
- Mobile support
- Additional export formats

## Questions?

Feel free to:
- Open an issue for questions
- Discuss in pull requests
- Reach out to maintainers

## License

By contributing, you agree that your contributions will be licensed under the MIT License.

Thank you for contributing! 🎉
