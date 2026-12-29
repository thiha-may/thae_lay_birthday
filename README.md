# A Birthday Surprise for Aye Chan May ♡

A responsive, single-page birthday experience built with HTML5, CSS3, Bootstrap 5, and vanilla JavaScript.

## Birthday details
- Name: Aye Chan May
- Date shown on the site: 22 January 1995
- Her portrait is stored at `assets/aye-chan-may.webp`

## Run locally
You can open `index.html` directly in a browser. For a local development server, use VS Code Live Server or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Deploy to GitHub Pages
1. Create a new GitHub repository (for example, `aye-chan-may-birthday`).
2. Upload `index.html`, `style.css`, `script.js`, `README.md`, and the `assets` folder.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select **main** and **/(root)**, then click **Save**.
6. Wait for GitHub Pages to publish the site; the public URL will appear in the Pages section.

All project asset paths are relative, so the site works from a GitHub Pages project URL.

## Customize
- Replace `assets/aye-chan-may.webp` with another photo, keeping the same filename.
- Edit the birthday wording in `index.html`.
- Adjust colors, typography, and layout in `style.css`.
- Change interactions in `script.js`.

Bootstrap and Google Fonts are loaded from CDNs, so an internet connection is needed for those external resources.
