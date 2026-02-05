# Contributing to React Native Squad WebView

Thank you for your interest in contributing! We welcome all contributions, whether it's bug fixes, new features, documentation improvements, or suggestions.

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- React Native development environment set up

### Setup

1. **Fork the repository**
   
   Click the "Fork" button at the top right of the repository page.

2. **Clone your fork**
   
   ```bash
   git clone https://github.com/YOUR_USERNAME/react-native-squadco-webview.git
   cd react-native-squadco-webview
   ```

3. **Install dependencies**
   
   ```bash
   npm install
   ```

4. **Build the project**
   
   ```bash
   npm run build
   ```

5. **Test with the example app**
   
   ```bash
   cd example
   npm install
   npm start
   ```

## Making Changes

### Branch Naming

Create a descriptive branch for your changes:

```bash
git checkout -b feature/add-new-payment-method
git checkout -b fix/webview-loading-issue
git checkout -b docs/update-readme
```

### Code Style

- Use TypeScript for all new code
- Follow existing code patterns and formatting
- Add comments for complex logic
- Keep functions small and focused

### Commit Messages

Write clear, concise commit messages:

```
feat: add support for QR code payments
fix: resolve WebView not loading on Android
docs: update installation instructions
refactor: simplify payment URL builder
```

Prefixes:
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `refactor:` - Code refactoring
- `test:` - Adding or updating tests
- `chore:` - Maintenance tasks

## Submitting a Pull Request

1. **Push your changes**
   
   ```bash
   git push origin your-branch-name
   ```

2. **Create a Pull Request**
   
   Go to the original repository and click "New Pull Request".

3. **Describe your changes**
   
   - Provide a clear title
   - Explain what changes you made and why
   - Reference any related issues (e.g., "Fixes #123")
   - Include screenshots for UI changes

4. **Request review**
   
   Add @valentina-cyril as a reviewer.

## Pull Request Checklist

Before submitting, ensure:

- [ ] Code compiles without errors (`npm run build`)
- [ ] Changes work in the example app
- [ ] No console errors or warnings introduced
- [ ] Documentation updated if needed
- [ ] Commit messages follow the convention

## Reporting Issues

When reporting bugs, please include:

- Package version
- React Native version
- Platform (iOS/Android)
- Steps to reproduce
- Expected vs actual behavior
- Error messages or screenshots

## Feature Requests

We're open to new ideas! When suggesting features:

- Explain the use case
- Describe the expected behavior
- Consider backward compatibility

## Questions?

If you have questions, feel free to:

- Open a GitHub issue
- Reach out to the maintainers

## Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow

---

Thank you for helping make this project better!
