# Repository guidance

## Project map

- Cripping Space is a participatory research toolkit with a static, framework-free website and eight interactive games.
- `index.html` contains the main page, its styles, and page-level behavior. `language.js` and `translations.js` provide English, German, and Turkish UI text.
- Each game has `game-NN.js`, `game-NN.css`, and `game-NN-content.js`. The corresponding `*-core.js` files hold reusable question and answer-label logic; `game-routing.js` connects games to the site.
- `share.js`, `share.css`, and `submission.js` handle contribution forms. `upload_server.py` is the separate WSGI upload endpoint; `Dockerfile` deploys that endpoint, not the static site.
- `downloads/` contains downloadable PDFs; `scripts/` contains their generators and source data. `tests/` contains JavaScript and Python tests.

## Working conventions

- Keep changes focused and preserve the existing vanilla JavaScript/CSS architecture. There is no package manifest or frontend build step.
- Preserve the project's participant-centered, non-prescriptive language. Treat English, German, and Turkish copy as related: update relevant translations and language-specific downloads when changing user-facing text or instructions.
- Preserve keyboard access, visible focus, semantic labels, screen-reader announcements, and light/dark theme behavior when changing UI. Check narrow screens as well as desktop layouts.
- When changing game prompts or response fields, check the matching `game-NN-content.js`, `*-core.js`, answer labels, and downloadable instructions or sheets for consistency.
- Treat contribution data as sensitive. Keep consent, optional contact details, upload limits, file validation, and server-side checks aligned; do not log submitted content or add it to the repository.
- PDF files are generated artifacts. Find the matching generator and source in `scripts/` before editing a PDF; inspect rendered output when changing layout or copy.
- Do not overwrite or clean unrelated local changes or generated files. Check `git status` before broad operations; this working tree may contain uncommitted PDF work.

## Verification

- JavaScript tests: `node --test tests/*.test.js`
- Upload service tests: `python3 -m unittest discover -s tests -p 'test_*.py'`
- For visual or interaction changes, serve the repository locally with `python3 -m http.server 8000` and check the affected flows in a browser. Do not rely on opening `index.html` directly for behavior that requires HTTP.
- Run the relevant checks after code changes. If a change affects uploads, test both client and server behavior. If it affects PDFs, inspect the generated PDF visually.
