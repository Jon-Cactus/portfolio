# Jonathan Spence: portfolio

My personal developer portfolio: a single scrolling page that introduces me, shows my projects (HanashiAI, Ultimate Tic-Tac-Toe and CactuSocial), and lists my skills, experience and contact links. It's built with React, Vite and Bootstrap 5.3, and has a light/dark mode and an English/Japanese switch. It's a fully static site, with no server, database or API keys, so it is hosted free on GitHub Pages. All the text lives in two JSON files, so updating the site never means touching the page code.

## Run it locally

You need **Node.js 20.19 or newer**. The `.nvmrc` file pins Node 24, so with [nvm](https://github.com/nvm-sh/nvm):

```bash
nvm install    # first time only: installs the version in .nvmrc
nvm use        # each time you open a new terminal
```

Then:

```bash
npm install    # first time only, and after adding packages
npm run dev
```

Open the address it prints: **http://localhost:5173/portfolio/**. The `/portfolio/` part comes from `base` in `vite.config.js` (see [Deploy](#deploy-to-github-pages)). The page reloads by itself when you save a file.

Other commands:

| Command | What it does |
|---|---|
| `npm run build` | Builds the finished site into `dist/` |
| `npm run preview` | Serves `dist/` so you can check the build before deploying |

While the data files still contain `TODO:` items or unchecked Japanese, `npm run dev` and `npm run build` print a reminder in the terminal.

## Change the content

Everything you'd want to edit is in `src/data/`:

| File | What's in it |
|---|---|
| `src/data/site.json` | Your name and role, about text, skills, experience, contact links, page title and description, and the small labels (menu items, button text) |
| `src/data/projects.json` | The project cards |

### Two languages

Any text that changes with the language is written like this:

```json
"heading": { "en": "About me", "ja": "自己紹介" }
```

If `"ja"` is missing or empty, the English is shown instead, so you can add the English first and translate later. Text that is the same in both languages (like `"React"`) can be a plain string.

**`"jaReviewed": false`** marks a section whose Japanese was written by Claude and hasn't been checked by a fluent speaker yet. The site ignores it: it's only a marker. Search for it, have the Japanese checked, then change it to `true`.

### Example: add a project

Add a new object to the list in `src/data/projects.json` (remember the comma between projects). Cards appear in the order they're listed.

```json
{
  "title": "My New App",
  "image": "projects/my-new-app.png",
  "imageAlt": {
    "en": "The My New App dashboard showing a weekly chart",
    "ja": ""
  },
  "summary": {
    "en": "One or two sentences on what it does and what my part was.",
    "ja": ""
  },
  "highlights": [
    { "en": "A detail that goes under \"What I did\".", "ja": "" },
    { "en": "Another detail.", "ja": "" }
  ],
  "tech": ["React", "Node.js", "PostgreSQL"],
  "links": {
    "live": "https://my-new-app.example.com",
    "video": "",
    "code": "https://github.com/Jon-Cactus/my-new-app"
  },
  "jaReviewed": false
}
```

- **`links`**: leave a link as `""` to hide its button. `live` shows "Live site", `video` shows "Video demo" and `code` shows "Code".
- **`highlights`**: optional. Remove it, or leave it as `[]`, if you don't want the "What I did" section.

### Add a real screenshot

1. Save it in `public/projects/`, e.g. `public/projects/hanashiai.png`. It looks best at a **16:10** shape (for example 1200 × 750 pixels).
2. In `projects.json`, change `"image"` to the new file name: `"projects/hanashiai.png"`. Don't start the path with `/`.
3. Replace the `TODO` in `"imageAlt"` with a short description of what the screenshot shows, for people who can't see it.

### Change the colours

All colours are in `src/styles/theme.css`, once for dark mode and once for light mode. The comments show the contrast of each colour. If you change one, check it still reads well with a [contrast checker](https://webaim.org/resources/contrastchecker/) (normal text needs at least 4.5:1).

### Other files you might change

- `public/og-image.png`: the picture shown when someone shares your link (1200 × 630). It has your name and role baked in, so remake it if those change.
- `public/favicon.svg`: the cactus icon in the browser tab and the navbar. `public/apple-touch-icon.png` is the same icon for iPhone home screens.

### Why there's no contact form

A form needs a server to send its messages, and this site deliberately has none, so it can be hosted free. The Contact section links to email, GitHub and LinkedIn instead.

## Deploy to GitHub Pages

The workflow in `.github/workflows/deploy.yml` does the work: on every push to `master`, GitHub runs `npm run build` and publishes the `dist/` folder.

1. **The repository must be public** to use GitHub Pages on a free account.
2. **Set `base` in `vite.config.js`** to match the repository's name:
   - Repo named `Jon-Cactus.github.io` → `base: '/'` (site at `https://jon-cactus.github.io/`)
   - Any other name, e.g. `portfolio` → `base: '/portfolio/'` (site at `https://jon-cactus.github.io/portfolio/`)

   Also set `"url"` in `src/data/site.json` → `meta` to the matching address, so link previews work.

   > **A blank page after deploying almost always means `base` is wrong.** The page loads, but its JavaScript and CSS are requested from the wrong folder.
3. **Turn on Pages:** in the repo on GitHub, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. **Push to `master`.** Watch progress in the repo's **Actions** tab. When the run turns green, the site is live at the address above. To redeploy without changing anything, open the workflow in the Actions tab and click **Run workflow**.

## Project structure

```
.github/workflows/deploy.yml   builds and publishes the site
public/                        files copied as-is: favicon, share image, project screenshots
src/
  data/                        ← all the content: edit these
  components/                  one file per section, plus small shared pieces
  hooks/                       theme, language and "which section is on screen"
  styles/theme.css             ← all the colours
  styles/main.css              layout, focus outlines and animations
  App.jsx                      puts the sections together in order
index.html                     the page shell: title and share tags are filled in from site.json
vite.config.js                 `base`, plus the small plugins for meta tags and TODO reminders
```
