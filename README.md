# Kipper

A minimalist [Ghost](https://github.com/TryGhost/Ghost) theme for blogs and personal sites. Kipper 2 supports Ghost 6.0 and later.

![Kipper](https://github.com/boumannm/kipper-ghost-theme/raw/main/assets/screenshot-desktop.png)

## Features

- Responsive layout with a featured post at the top of the home page.
- Light, dark or system color scheme, set in Ghost Admin.
- Ghost's custom fonts and accent color work out of the box.
- Members and newsletters through Ghost Portal: sign in, subscribe, account, paywalls and a newsletter signup box.
- Built-in search, native comments and recommendations.
- Share buttons, an author box and related posts (same primary tag) below each post.
- Social links for Facebook, X, Bluesky, Mastodon, Threads, LinkedIn, Instagram, YouTube and TikTok, for the site and for each author.
- Tag, author and error pages, and a footer menu (Ghost's secondary navigation).
- Responsive images, wide and full-width images, responsive video embeds.
- Self-hosted fonts and inline SVG icons: no Google Fonts, icon font or jQuery.
- Translations: English and Dutch.

## Install

1. Download `kipper-<version>.zip` from the [releases page](https://github.com/boumannm/kipper-ghost-theme/releases), or build it yourself with `npm run zip`.
2. In Ghost Admin, go to **Settings → Design & branding → Change theme → Upload theme** and choose the zip.
3. Activate the theme.

Downloading the repository as a zip from GitHub works too: the built CSS and JavaScript in `assets/built/` are committed.

## Theme settings

In **Settings → Design & branding → Customize** you can set:

| Setting | Where | Default |
| --- | --- | --- |
| Color scheme (Light, Dark, System) | Site wide | Light |
| Show newsletter signup | Site wide | On |
| Newsletter signup text | Site wide | "Get the latest posts delivered right to your inbox." |
| Show theme credit | Site wide | On |
| Show featured post | Homepage | On |
| Show related posts | Post | On |
| Show share buttons | Post | On |
| Show author box | Post | On |

[docs/customization.md](docs/customization.md) explains these and the Ghost settings Kipper uses (navigation, social accounts, members, fonts, translations).

## Development

```sh
npm install
npm run dev     # rebuild assets/built/ on every change
npm run build   # production build
npm test        # check the theme with gscan
npm run zip     # build and pack dist/kipper-<version>.zip
```

[docs/development.md](docs/development.md) describes the project layout, the build, and how to test against a local Ghost.

## Changelog

See [CHANGELOG.md](CHANGELOG.md).

## Credits

- Icons: [Font Awesome Free](https://fontawesome.com) (CC BY 4.0)
- Fonts: [Open Sans](https://fonts.google.com/specimen/Open+Sans) and [Quicksand](https://fonts.google.com/specimen/Quicksand) (SIL OFL 1.1), through [Fontsource](https://fontsource.org)
- Layout helpers: [Bootstrap](https://getbootstrap.com) (MIT)

## License

MIT, see [LICENSE](LICENSE).
