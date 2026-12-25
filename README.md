# <img src="brand/logo.svg" width="44" height="44" alt="" align="top"> You Build It Examples

<p>
  <picture>
    <source media="(prefers-reduced-motion: reduce)" srcset="brand/banner.png">
    <img src="brand/banner.webp" width="800" alt="A head start on your build. The JavaScript starter is copied, run and tested with three passing tests, then the Python starter runs.">
  </picture>
</p>

<p>
  <img src="https://img.shields.io/badge/JavaScript-starter-A5D6B9?style=flat-square&labelColor=26754E&logo=javascript&logoColor=A5D6B9" alt="JavaScript starter">
  <img src="https://img.shields.io/badge/Python-starter-A5D6B9?style=flat-square&labelColor=26754E&logo=python&logoColor=A5D6B9" alt="Python starter">
  <img src="https://img.shields.io/badge/Jest-tests-A5D6B9?style=flat-square&labelColor=26754E&logo=jest&logoColor=A5D6B9" alt="Jest tests">
  <img src="https://img.shields.io/badge/Flox-dev%20env-A5D6B9?style=flat-square&labelColor=26754E" alt="Flox dev env">
  <img src="https://img.shields.io/badge/PolyForm%20Shield-license-A5D6B9?style=flat-square&labelColor=26754E" alt="PolyForm Shield license">
</p>

Starter command-line projects in JavaScript and Python for any [You Build It](https://youbuildit.vercel.app) challenge.

## 📁 Repository Structure

```
youbuildit-examples/
├── templates/
│   ├── javascript/basic-cli/   # Node.js starter with Jest tests and ESLint
│   └── python/basic-cli/       # Python starter, standard library only
└── brand/                      # The logo and banner, with their sources
```

## 🚀 Use a Starter

Run these from the repository root.

### JavaScript

[The JavaScript starter](templates/javascript/basic-cli/README.md) parses arguments with [Commander.js](https://github.com/tj/commander.js/), has a `--verbose` flag, and comes with [Jest](https://jestjs.io/) tests and [ESLint](https://eslint.org/). You need Node.js and npm.

```bash
cp -r templates/javascript/basic-cli my-tool
cd my-tool
npm install
npm start -- --verbose notes.txt
npm test
```

### Python

[The Python starter](templates/python/basic-cli/src/main.py) parses arguments with `argparse`, has `--verbose` and `--version` flags, and reads each file you give it. You need Python 3.

```bash
cp -r templates/python/basic-cli my-python-tool
cd my-python-tool
python3 src/main.py -v src/main.py
```

## 🤝 Contributing

We welcome contributions! Here's how you can help:

### Adding a Starter
1. Fork this repository
2. Create a new directory under `templates/`
3. Include:
   - Clear README with instructions
   - Well-commented code
   - Tests (when applicable)
   - Documentation
4. Submit a pull request

### Improving Existing Starters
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

This project is licensed under the [PolyForm Shield License 1.0.0](https://polyformproject.org/licenses/shield/1.0.0) — see [LICENSE](LICENSE) for details.

## 📞 Support

- 🌐 Visit [youbuildit.vercel.app](https://youbuildit.vercel.app)
- 💬 Share feedback and report issues in the [feedback repository](https://github.com/youbuildit/youbuildit-feedback/issues)

---

Happy coding! 🎉

*Build real applications, one challenge at a time.*