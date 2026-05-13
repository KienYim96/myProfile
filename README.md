# Personal Blog & Portfolio — Yim Chik Kien

A personal site built with [VitePress](https://vitepress.dev) + [Tailwind CSS](https://tailwindcss.com), deployed for free on GitHub Pages.

Source for: home, about, projects, skills, blog, contact.

## Local development

```bash
npm install
npm run docs:dev      # serve at http://localhost:5173
npm run docs:build    # build static site to .vitepress/dist
npm run docs:preview  # preview the production build locally
```

## Deployment

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the VitePress site and publishes it to GitHub Pages.

**One-time GitHub setup**:

1. Create a repo named **`<your-username>.github.io`** (so the site lives at `https://<your-username>.github.io`).
2. Push this directory to the new repo.
3. In repo Settings → Pages, set **Source: GitHub Actions**.
4. The first push to `main` will run the workflow and publish the site.

If you instead use a project repo (e.g. `personal-blog`), set `base: '/personal-blog/'` in `.vitepress/config.ts` so asset paths resolve correctly.

## Editing

| What | Where |
|---|---|
| Site config & nav | `.vitepress/config.ts` |
| Theme tweaks / Tailwind directives | `.vitepress/theme/style.css` |
| Tailwind config | `tailwind.config.js` |
| Home page | `index.md` |
| About / Projects / Skills / Contact | `about.md`, `projects.md`, `skills.md`, `contact.md` |
| Blog index | `blog/index.md` |
| Blog posts | `blog/*.md` |

## Adding a blog post

1. Create `blog/<slug>.md` with frontmatter:

   ```yaml
   ---
   title: Your post title
   description: One-line summary
   date: 2026-04-30
   ---
   ```

2. Add it to the list in `blog/index.md`.
3. Add a sidebar entry in `.vitepress/config.ts` under `themeConfig.sidebar['/blog/']`.

## Stack

- VitePress 1.x (Vue 3, Vite-powered static site generator)
- Tailwind CSS 3.x
- PostCSS + Autoprefixer
- GitHub Actions → GitHub Pages
