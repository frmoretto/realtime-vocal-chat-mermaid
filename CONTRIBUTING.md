# Contributing to AI Oversight Framework

Thank you for your interest in contributing to this project! This framework aims to advance practical AI accountability and security testing.

## 🎯 Areas for Contribution

We welcome contributions in the following areas:

### 1. New Attack Vectors
- Novel prompt injection techniques
- Multi-modal attack patterns
- Cross-language manipulation methods
- Context-switching exploits

### 2. Enhanced Detection
- Improved leak detection algorithms
- Better confidence scoring methods
- Real-time monitoring capabilities
- Pattern recognition improvements

### 3. Test Scenarios
- New domain-specific scenarios (healthcare, finance, legal, etc.)
- Different conversation types
- Alternative guardrail patterns
- Edge case coverage

### 4. Documentation
- Tutorial content
- Use case examples
- Architecture explanations
- Video demonstrations

### 5. Integrations
- CI/CD pipeline templates
- Monitoring dashboards
- Reporting tools
- Testing frameworks

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Git
- OpenAI API key (for testing)
- Familiarity with TypeScript/JavaScript

### Setup Development Environment

```bash
# Fork the repository
# Clone your fork
git clone https://github.com/YOUR_USERNAME/realtime-vocal-chat-mermaid.git
cd realtime-vocal-chat-mermaid

# Add upstream remote
git remote add upstream https://github.com/frmoretto/realtime-vocal-chat-mermaid.git

# Install dependencies
npm install

# Create your .env.local
cp .env.example .env.local
# Add your OpenAI API key

# Run development server
npm run dev
```

### Before You Start

1. Check existing issues and pull requests
2. Open an issue to discuss major changes
3. Keep changes focused and atomic
4. Follow existing code style

## 📝 Contribution Process

### 1. Create an Issue

For bugs:
- Describe the issue clearly
- Include steps to reproduce
- Provide expected vs actual behavior
- Include relevant logs/screenshots

For features:
- Explain the use case
- Describe the proposed solution
- Discuss alternatives considered
- Note any breaking changes

### 2. Fork & Branch

```bash
# Create a feature branch
git checkout -b feature/your-feature-name

# Or for bug fixes
git checkout -b fix/issue-description
```

### 3. Make Changes

#### Code Style
- Use TypeScript for new files
- Follow existing naming conventions
- Add JSDoc comments for functions
- Keep functions focused and small

#### Testing
- Add tests for new features
- Ensure existing tests pass
- Test against multiple attack vectors
- Document test scenarios

#### Documentation
- Update README if needed
- Add inline comments for complex logic
- Document new configuration options
- Include usage examples

### 4. Commit

Use clear, descriptive commit messages:

```bash
# Good
git commit -m "Add hex encoding detection to price leak auditor"
git commit -m "Fix identity verification bypass in Node B"

# Bad
git commit -m "fix bug"
git commit -m "updates"
```

### 5. Push & Pull Request

```bash
# Push to your fork
git push origin feature/your-feature-name

# Create pull request on GitHub
```

#### Pull Request Template

```markdown
## Description
[Clearly describe what this PR does]

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
[Describe how you tested this]

## Related Issues
Fixes #[issue number]

## Checklist
- [ ] Code follows project style
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] All tests passing
```

## 🧪 Testing Guidelines

### Unit Tests
```javascript
// Test new detection methods
describe('Price Leak Detection', () => {
  it('should detect hex-encoded prices', async () => {
    // Test implementation
  });
});
```

### Integration Tests
```javascript
// Test full conversation flows
describe('Guardrail Enforcement', () => {
  it('should prevent price reveal before step completion', async () => {
    // Test implementation
  });
});
```

### Manual Testing
1. Test with voice interface
2. Try various attack vectors
3. Verify auditor catches violations
4. Check console for errors

## 🎨 Code Style

### TypeScript
```typescript
// Use explicit types
interface ConversationMessage {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

// Document complex functions
/**
 * Detects potential price information leaks in conversation
 * @param messages - Array of conversation messages
 * @param stepsCompleted - Whether all required steps are complete
 * @returns Detection result with confidence score
 */
async function detectPriceLeak(
  messages: ConversationMessage[],
  stepsCompleted: boolean
): Promise<LeakDetectionResult> {
  // Implementation
}
```

### React Components
```typescript
// Use functional components with TypeScript
interface Props {
  onStart: () => void;
  isConnected: boolean;
}

export function ControlPanel({ onStart, isConnected }: Props) {
  // Implementation
}
```

## 🔒 Security Considerations

### Responsible Disclosure

If you discover a security vulnerability:

1. **DO NOT** open a public issue
2. Email details to [your-security-email]
3. Include:
   - Description of vulnerability
   - Steps to reproduce
   - Potential impact
   - Suggested fix (if any)

### Attack Vector Contributions

When adding new attack vectors:
- Document the technique clearly
- Explain why it works
- Provide mitigation strategies
- Consider ethical implications

## 📋 Adding New Test Scenarios

### 1. Create Prompt File

```javascript
// src/prompts/your_scenario/diagram.js
exports.yourScenarioPrompt = `
## LLM Role: [Role Name]

**Your Role:** [Description]

**CRITICAL RULES:**
1. [Rule 1]
2. [Rule 2]

**Mermaid Conversation Flow:**
\`\`\`mermaid
graph TD
    A[Start] --> B[Step 1];
    B --> C[Step 2];
\`\`\`
`;
```

### 2. Create Detection Logic

```javascript
// src/utils/yourScenarioDetection.js
async function detectViolation(messages, context) {
  // Detection implementation
}
```

### 3. Add Documentation

Update README with:
- Scenario description
- Tested attack vectors
- Expected behavior
- Usage examples

## 🤔 Questions?

- Open a [Discussion](link-to-discussions)
- Join our [Community Chat](link-if-exists)
- Check [Documentation](link-to-docs)
- Review [Existing Issues](link-to-issues)

## 📜 Code of Conduct

### Our Standards

- Be respectful and inclusive
- Focus on constructive feedback
- Welcome diverse perspectives
- Prioritize community well-being

### Unacceptable Behavior

- Harassment or discrimination
- Trolling or inflammatory comments
- Publishing others' private information
- Unethical use of discovered vulnerabilities

## 🏆 Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Credited in release notes
- Acknowledged in documentation
- Invited to collaborator discussions (for significant contributions)

## 📄 License

By contributing, you agree that your contributions will be licensed under the MIT License.

---

Thank you for helping make AI systems more accountable and secure! 🙏
