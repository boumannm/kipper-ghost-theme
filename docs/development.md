# Developing Kipper

## Requirements

- Node.js 22 or later
- A local Ghost 6 install to test against, either the [Ghost CLI](https://ghost.org/docs/install/local/) or Docker (see below)

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Installs the build tools and libraries |
| `npm run dev` | Rebuilds `assets/built/` whenever a file in `src/` changes |
| `npm run build` | Production build (minified) into `assets/built/` |
| `npm test` | Checks the theme with [gscan](https://github.com/TryGhost/gscan), Ghost's theme validator |
| `npm run test:ci` | gscan (fails on errors) plus the translation check |
| `npm run test:locales` | Compares `locales/*.json` with the `{{t}}` strings in the templates |
| `npm run icons` | Regenerates the SVG icon partials in `partials/icons/` |
| `npm run zip` | Builds and writes `dist/kipper-<version>.zip` for upload |

Run `npm run build` before committing: `assets/built/` is committed, so the theme works when someone downloads the repository straight from GitHub.

## Layout

```
├── default.hbs            Page shell: <head>, header, footer, scripts
├── index.hbs              Home page and post collections
├── post.hbs               Single post
├── page.hbs               Static page
├── tag.hbs                Tag archive
├── author.hbs             Author archive
├── error.hbs              404 and other errors
├── partials/
│   ├── site-header.hbs    Logo, navigation, search and member buttons
│   ├── navigation.hbs     Menu items, used by {{navigation}} for header and footer
│   ├── pagination.hbs     Used by {{pagination}}
│   ├── newsletter-signup.hbs
│   ├── social-links.hbs   Site or author social links, using {{social_url}}
│   ├── ui/footer.hbs
│   ├── post/              Card, featured post, image, badge, share, author box, related posts
│   └── icons/             Generated SVG icons (npm run icons)
├── locales/               en.json, nl.json
├── src/
│   ├── js/main.js         Entry: loads the styles, Bootstrap collapse, share and embed scripts
│   └── scss/
│       ├── main.scss              Fonts, Bootstrap parts, theme partials
│       ├── _bootstrap-config.scss Bootstrap variables
│       └── theme/                 Kipper's own styles, one file per area
├── assets/
│   ├── built/             Build output (main.css, main.js, fonts/)
│   └── images/            Fallback images
├── scripts/               icons.mjs, zip.mjs, check-locales.mjs
└── vite.config.js
```

## Styles

- `src/scss/theme/_variables.scss` holds the colors, widths and fonts as CSS custom properties. Dark mode only swaps these variables.
- Ghost sets `--ghost-accent-color`, `--gh-font-heading` and `--gh-font-body`. The theme falls back to its own values when they are missing.
- Use `var(--accent)` for backgrounds and borders, and `var(--accent-text)` for text in the accent color. The second one is lightened in dark mode.
- Only part of Bootstrap is loaded (see `main.scss`). To use another Bootstrap component, import its partial there.
- Ghost's `card_assets` supplies the styles for editor cards (bookmark, gallery, callout, toggle, product and so on). Kipper sets the reading column, the `.kg-width-wide` and `.kg-width-full` widths, and the general typography in `_content.scss`.

## JavaScript

There's little of it, and none of it is needed to read the site:

- `bootstrap/js/dist/collapse` opens and closes the mobile menu.
- `share.js` shows the copy-link button, and the native share button where the browser supports it.
- `embeds.js` keeps YouTube, Vimeo and similar videos at their aspect ratio.

Portal, search and comments are loaded by Ghost through `{{ghost_head}}` and `{{ghost_foot}}`.

## Icons

Icons are Font Awesome Free SVGs, inlined through partials such as `{{> "icons/rss"}}`. To add one, add it to the list in `scripts/icons.mjs` and run `npm run icons`. The icons take the text color and are sized at `1em`.

## Testing against Ghost with Docker

```sh
npm run zip
mkdir -p /tmp/kipper-test && cd /tmp/kipper-test && unzip -o /path/to/dist/kipper-2.0.0.zip -d kipper

docker run -d --name kipper-ghost --memory 900m -p 127.0.0.1:2368:2368 \
  -e NODE_ENV=development -e url=http://localhost:2368 \
  -e database__client=sqlite3 \
  -e database__connection__filename=/var/lib/ghost/content/data/ghost.db \
  -v /tmp/kipper-test/kipper:/var/lib/ghost/content/themes/kipper:ro \
  ghost:6-alpine
```

Open http://localhost:2368/ghost, create the owner account, and activate Kipper in **Settings → Design & branding → Change theme**. After a rebuild, unzip again and run `docker restart kipper-ghost` so Ghost reloads the templates.

Before a release, check at least: the home page (featured post, pagination), a post with wide and full images, a members-only and a paid post while logged out, a tag page, an author page, a static page, a 404, light and dark mode, and a narrow screen.

## Continuous integration

`.github/workflows/theme-checks.yml` runs on every pull request and on pushes to `main`. It:

1. installs the locked dependencies (`npm ci`),
2. runs gscan, which fails on any error for Ghost 6 (warnings are shown but don't fail),
3. checks that `locales/*.json` matches the templates, and
4. rebuilds the assets and fails if `assets/built/` differs from what's committed.

If the last step fails, run `npm run build` and commit `assets/built/`.

## Releasing

1. Bump `version` in `package.json` and add an entry to `CHANGELOG.md`.
2. Run `npm test` and `npm run zip`.
3. Commit, tag (`git tag v2.0.0`) and attach `dist/kipper-<version>.zip` to a GitHub release.
