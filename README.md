# David Hall’s workbench

The portfolio at davidhall.tech uses static HTML, CSS and native JavaScript. Without JavaScript, the same projects and career history are available as a single readable document.

Use Node 22 and run `npm ci`. Run `npm start` to build and serve the site at http://localhost:3000 (the local server requires Python 3). Edit `public/index.html` for copy or `public/workbench/` for visuals and interaction. Rebuild with `npm run build` or run `npm test` to rebuild and check the release.

The build generates a one-column text PDF at `/David-Hall-CV.pdf` and the corresponding plain Markdown at `/profile.md` from the same HTML. The discovery file at `/llms.txt` points to the Markdown. Netlify publishes `build/` using `netlify.toml`. The production branch is selected in the Netlify project.

## Workbench interactions

Click the brass shade, use the lamp control or press `L` to switch between amber and night lighting. Tune the CRT by clicking its glass or using the scope in the terminal. The fifth channel opens a signal puzzle. You can also press `/` in DH/OS and search for `ghost` to play or replay it.

For a manual check, use the arrow keys on each slider to match the two traces. Decoding returns to the workbench with a jellyfish display. Escape should dismiss the receiver without leaving the current file. Check both portrait and landscape layouts with reduced motion enabled.
