# Logo and banner

- `logo.svg` is the You Build It logo.
- `banner.webp` is the moving banner at the top of the main README.
- `banner.png` is the still shown to people who turn off motion.
- `banner.js` holds the banner's words and terminal scenes, and `draw.html` lays them out.

The fonts in `fonts/` are Geist, under the [SIL Open Font License](fonts/OFL.txt). The heading's italic words are set in Georgia, which is not in this folder: install it before rebuilding, or the banner falls back to another serif. macOS and Windows include it.

The copy, play, circle-check and file-code-2 icons in `banner.js` are from [Lucide](https://lucide.dev), under the ISC license in [LUCIDE-LICENSE.txt](LUCIDE-LICENSE.txt).

## Draw the banner again

You need Node.js, Python 3 with [Pillow](https://pypi.org/project/pillow/) and [Playwright](https://playwright.dev/) with Chromium. From the repository root:

```bash
npm install --no-save --no-package-lock playwright
npx playwright install chromium
node brand/render.mjs /tmp/banner-frames
python3 brand/webp.py /tmp/banner-frames
```
