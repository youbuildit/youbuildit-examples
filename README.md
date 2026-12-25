# You Build It - Code Examples & Templates

Welcome to the You Build It examples repository! 🚀

This repository contains:
- 📝 **Starter Templates**: Basic project structures to get you started
- 💡 **Reference Implementations**: Example solutions and approaches
- 🔧 **Helper Scripts**: Useful utilities for challenge development
- 📚 **Learning Resources**: Additional materials and guides

## 📁 Repository Structure

```
examples/
├── command-line/          # Command-line tool examples
│   ├── cat/              # Build Your Own cat
│   ├── cut/              # Build Your Own cut
│   ├── grep/             # Build Your Own grep
│   └── ...
├── web-development/       # Web development examples
│   ├── http-client/      # Build Your Own HTTP Client
│   ├── json-parser/      # Build Your Own JSON Parser
│   └── ...
├── systems/              # Systems programming examples
│   ├── docker/           # Build Your Own Docker
│   ├── database/         # Build Your Own Database
│   └── ...
├── templates/            # Starter templates
│   ├── javascript/       # JavaScript project templates
│   ├── python/          # Python project templates
│   ├── go/              # Go project templates
│   └── ...
└── scripts/             # Helper scripts and utilities
```

## 🎯 What You'll Find Here

### 🔧 Starter Templates
Ready-to-use project templates with:
- Basic project structure
- Configuration files
- Development dependencies
- Testing setup
- Documentation templates

### 💡 Reference Implementations
Example solutions that demonstrate:
- Different approaches to solving challenges
- Best practices and patterns
- Code organization
- Error handling
- Testing strategies

### 📚 Learning Resources
Additional materials including:
- Architecture diagrams
- Concept explanations
- Performance considerations
- Extension ideas

## 🚀 How to Use

### 1. Browse Examples
Navigate through the directories to find examples for challenges you're working on.

### 2. Use Templates
Copy starter templates to quickly set up new projects:

```bash
# Copy a template
cp -r templates/javascript/basic-cli ./my-challenge
cd my-challenge
npm install
```

### 3. Reference Implementations
Study the reference implementations to understand different approaches and techniques.

## 📋 Available Examples

### Command Line Tools
- **cat** - File concatenation and display
- **cut** - Text field extraction
- **grep** - Pattern matching and searching
- **head/tail** - File content viewing
- **find** - File system searching

### Web Development
- **HTTP Client** - Making HTTP requests
- **JSON Parser** - Parsing JSON data
- **Web Server** - Basic HTTP server

### Systems Programming
- **Database** - Simple database implementation
- **Docker** - Container runtime basics

*More examples are added regularly based on available challenges!*

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Adding Examples
1. Fork this repository
2. Create a new directory for your example
3. Include:
   - Clear README with instructions
   - Well-commented code
   - Tests (when applicable)
   - Documentation
4. Submit a pull request

### Improving Existing Examples
- Fix bugs
- Add documentation
- Improve code quality
- Add tests

### Guidelines
- **Code Quality**: Write clean, well-documented code
- **Documentation**: Include clear instructions and explanations
- **Testing**: Add tests when appropriate
- **Consistency**: Follow existing patterns and conventions

### Running the Checks
This repository has no hosted CI. Its checks run on your computer with Bellows, a local check runner. Flox provides the tools each check needs (Node.js 22 and Python 3) from `.flox/`, so install Flox first.

Fetch `origin/main`, then run this from the repository root before you merge a change:

```bash
bellows verify --repository youbuildit/youbuildit-examples --base origin/main --head HEAD --mode head --profile local
```

The `local` profile installs, lints, tests and runs the JavaScript starter in `templates/javascript/basic-cli`, and runs the Python starter in `templates/python/basic-cli`.

## 🔗 Related Repositories

- 🌐 [You Build It Website](https://github.com/youbuildit/youbuildit.dev) - Main platform
- 💬 [Community Feedback](https://github.com/youbuildit/youbuildit-feedback) - Share feedback and suggestions

## 📝 License

This project is licensed under the [PolyForm Shield License 1.0.0](https://polyformproject.org/licenses/shield/1.0.0/) — see [LICENSE](LICENSE) for details.

## 📞 Support

- 🌐 Visit [youbuildit.dev](https://youbuildit.dev)
- 💬 Join discussions in [youbuildit-feedback](https://github.com/youbuildit/youbuildit-feedback)
- 🐛 Report issues in the [feedback repository](https://github.com/youbuildit/youbuildit-feedback/issues)

---

Happy coding! 🎉

*Build real applications, one challenge at a time.*