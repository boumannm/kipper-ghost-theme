# Customizing Kipper

Most of this is set in Ghost Admin. Only the last two sections, posts per page and translations, need a change to the theme files.

## Theme settings

Open **Settings → Design & branding → Customize**.

**Site wide**

- **Color scheme**: *Light*, *Dark*, or *System*. *System* follows the light or dark setting of each reader's device.
- **Show newsletter signup**: shows a signup box above the footer on lists and below each post. Members never see it, and neither does anyone when members are off or signup is invite-only.
- **Newsletter signup text**: the line under the box's heading.
- **Show theme credit**: the "Powered by Ghost · Theme Kipper" line in the footer.

**Homepage**

- **Show featured post**: shows your newest featured post large at the top of the first home page. Featured posts are then left out of the list on that first page, so they don't show twice. To feature a post, open it in the editor and switch on **Feature this post** in post settings.

**Post**

- **Show related posts**: up to three posts that share the post's primary (first) tag.
- **Show share buttons**: X, Bluesky, Facebook, LinkedIn, email and copy link. On phones a share button opens the device's share sheet.
- **Show author box**: name, photo, bio, website and social links of each author.

## Brand: accent color, logo, icon and fonts

In **Settings → Design & branding → Brand**:

- **Accent color** colors buttons, links on hover, badges, tag labels and the line under titles. In dark mode, text in the accent color is lightened automatically so it stays readable.
- **Publication logo** replaces the site title in the header. Without a logo, the header shows the publication icon (if set) and the site title.
- **Typography**: pick a heading font and a body font. Kipper uses Quicksand for headings and Open Sans for text until you choose others.

## Navigation

In **Settings → Navigation**:

- **Primary navigation** is the menu in the header. On small screens it folds behind the menu button.
- **Secondary navigation** is a row of links in the footer.

## Social accounts

Kipper shows links for Facebook, X, Bluesky, Mastodon, Threads, LinkedIn, Instagram, YouTube and TikTok. A link only appears when an account is filled in.

- **Site accounts** (**Settings → General → Social accounts**) appear in the footer, next to the RSS link.
- **Author accounts** (**Settings → Staff → [person]**) appear on the author's page and in the author box below their posts. The author's website shows there too.

## Members, newsletters and paid content

Kipper uses Ghost Portal for everything members do: signing up, signing in, managing their account and paying. Set it up in **Settings → Membership** and **Settings → Portal**.

- When members are on, the header shows **Sign in** and **Subscribe** to visitors and **Account** to members. With invite-only signup, **Subscribe** is hidden.
- Posts for members or paying members get a *Members only* or *Premium* badge in lists.
- Readers without access see the start of the post and Ghost's own signup or upgrade message. Where that message starts is set by the "public preview" divider in the editor.
- Members see a short thank-you note under the posts they can read.

## Search, comments and recommendations

- **Search**: the magnifier in the header opens Ghost's built-in search.
- **Comments**: switch them on in **Settings → Membership → Commenting**. They appear below each post.
- **Recommendations**: when you recommend other sites (**Settings → Growth → Recommendations**), the footer gets a *Recommendations* link.

## Pages

Static pages use a simpler layout without dates, authors or share buttons. To build a landing page, switch off **Show title and feature image** in the page settings. The page then shows only what you put in the editor.

## Posts per page

Lists show 6 posts per page. To change that, edit `posts_per_page` in `package.json` and upload the theme again.

## Translations

Kipper speaks English and Dutch. It follows **Settings → General → Publication language** (`en` or `nl`).

To add a language, copy `locales/en.json` to `locales/<code>.json` (for example `de.json`), translate the values (the right-hand side) and upload the theme again. `npm run test:locales` reports keys that are missing or no longer used.
