# Changelog

All notable changes to Kipper. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow [Semantic Versioning](https://semver.org).

## [2.0.2] - 2026-12-18

### Added

- A GitHub Actions workflow that runs gscan, the translation check and a build check on every pull request and on pushes to `main`.

### Changed

- `npm run test:ci` now fails on any gscan error, not only fatal ones.
- Removed the deprecated `css.devSourcemap` option from the Vite config. It only affected the dev server, which the theme doesn't use.

## [2.0.1] - 2026-12-18

### Fixed

- Excerpts on post cards and the featured post could end in a broken character, for example "you&" for "you'd". Excerpts now show in full and are cut to three lines (four for the featured post) with CSS.
- In the open mobile menu, Sign in and Subscribe were indented further than the other menu items.

## [2.0.0] - 2026-12-18

A rebuild for Ghost 6. Kipper 2 needs Ghost 6.0 or later; stay on 1.0.0-beta1 for Ghost 4 and 5.

### Added

- Build with Vite 8 and Sass. Sources live in `src/`, and the output goes to `assets/built/`.
- Theme settings in Ghost Admin: color scheme, newsletter signup and its text, featured post, related posts, share buttons, author box and theme credit.
- Dark mode, with a "System" option that follows the reader's device.
- Support for Ghost's custom fonts (Settings → Design & branding).
- Ghost's built-in search, from a search button in the header.
- Native comments below posts, when comments are switched on in Ghost.
- A newsletter signup box for visitors who are not members yet.
- Sign in, Subscribe and Account buttons in the header, all handled by Ghost Portal.
- Share bar below posts: X, Bluesky, Facebook, LinkedIn, email, copy link, and the device's own share sheet where available.
- Author box below posts, with bio, website and social links. Posts with several authors show one box per author.
- Social links for Bluesky, Mastodon, Threads, LinkedIn, Instagram, YouTube and TikTok, for the site and for authors.
- A footer menu from Ghost's secondary navigation, and a Recommendations link when recommendations are on.
- `page.hbs` for static pages, which honors "Show title and feature image".
- `tag.hbs` with tag description and post count. The author page now shows bio, location, website and post count.
- Responsive images (`srcset`) with alt text and captions from the editor.
- Wide and full-width images, responsive video embeds, and styles for code, tables and quotes.
- Accessibility: skip link, labelled navigation and icons, visible keyboard focus, and support for reduced motion.
- New translation strings, plus a `npm run test:locales` check that keeps `locales/*.json` in step with the templates.
- `npm run zip` to build an uploadable theme zip.

### Changed

- Bootstrap 5.3.3 from a CDN became Bootstrap 5.3.9 bundled from npm, trimmed to the parts the theme uses (grid, navbar, collapse).
- Google Fonts became self-hosted variable fonts through Fontsource.
- The Font Awesome 5 webfont became inline Font Awesome 7 SVG icons.
- The home, tag and author pages now list the posts of that page and paginate. Before, every page listed all posts.
- Pagination shows "Page X of Y" with newer/older links.
- Related posts are shown again (they were never included) and now show images.
- Posts always render `{{content}}`, so readers without access see Ghost's own paywall and signup message.
- Error page shows the status code and message.
- Ghost's card styles (`card_assets`) are now on for every card, including bookmark and gallery.
- Dutch translations reviewed and made consistent.

### Removed

- jQuery and the inline member scripts. Portal handles signup, sign-in and checkout messages.
- The custom `members/signup`, `members/signin` and `members/account` pages and their routes. They relied on Stripe plans, which Ghost no longer supports. Portal replaces them.
- The theme's own gallery script and bookmark card styles, which Ghost's card assets replace.
- `{{twitter_url}}` and `{{facebook_url}}`. They are replaced by `{{social_url}}`.

### Fixed

- `{{body_class}}` sat on a `<main>` element and the page had no `<body>`.
- The members menu used Bootstrap 4's `data-toggle` attribute, so it never opened under Bootstrap 5.
- Tag links on posts were built from tag names instead of tag URLs.

## [1.0.0-beta1]

First beta, for Ghost 4.
