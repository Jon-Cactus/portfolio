import { readFileSync } from 'node:fs'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // `base` is the folder your site is served from on GitHub Pages:
  //   - repo named "Jon-Cactus.github.io"  → base: '/'
  //   - any other repo name, e.g. "portfolio" → base: '/portfolio/'
  // A blank page after deploying almost always means this is wrong.
  // If you change it, change "url" in src/data/site.json to match.
  base: '/portfolio/',

  plugins: [react(), siteMeta(), dataReminders()],
})

function readData(file) {
  return readFileSync(new URL(`./src/data/${file}`, import.meta.url), 'utf8')
}

// Fills in the __SITE_...__ placeholders in index.html from src/data/site.json,
// so the page title, description and link-preview tags come from your data file too.
function siteMeta() {
  return {
    name: 'site-meta',
    transformIndexHtml(html) {
      const { meta } = JSON.parse(readData('site.json'))
      const values = {
        __SITE_TITLE__: meta.title.en,
        __SITE_DESCRIPTION__: meta.description.en,
        __SITE_URL__: meta.url,
        __SITE_IMAGE__: new URL(meta.image, meta.url).href,
        __SITE_IMAGE_ALT__: meta.imageAlt.en,
      }
      return html.replace(/__SITE_[A-Z_]+__/g, (placeholder) => escapeHtml(values[placeholder]))
    },
  }
}

function escapeHtml(text) {
  return String(text)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

// Prints a reminder in the terminal (when you run `npm run dev` or `npm run build`)
// while the data files still have TODOs, or Japanese that hasn't been checked yet.
function dataReminders() {
  return {
    name: 'data-reminders',
    buildStart() {
      for (const file of ['site.json', 'projects.json']) {
        const text = readData(file)
        const todos = (text.match(/TODO:/g) || []).length
        const unchecked = (text.match(/"jaReviewed": false/g) || []).length
        if (todos) console.warn(`  Reminder: src/data/${file} has ${todos} TODO(s) to fill in.`)
        if (unchecked) {
          console.warn(`  Reminder: src/data/${file} has ${unchecked} part(s) with unchecked Japanese ("jaReviewed": false).`)
        }
      }
    },
  }
}
