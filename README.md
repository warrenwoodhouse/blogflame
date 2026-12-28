# BlogFlame - Warren Woodhouse

![BlogFlame logo](https://warrenwoodhouse.github.io/blogflame/assets/logo.png)


[CLICK HERE](https://warrenwoodhouse.github.io/blogflame/latest.zip) to download the latest version of BlogFlame!


Your Blog. Your Flame. 🔥


[CLICK HERE](https://warrenwoodhouse.github.io/blogflame/) to visit BlogFlame live.


# Welcome

Hello and welcome to BlogFlame!

Here, you'll find a blogging platform built exclusively for GitHub Pages. Static files only. No server. No database. **No ads by default.** Your blog lives in your own repository, under your own GitHub account, with your own history. Bloggers should feel at home here.


BlogFlame began as a project on Piczo and Webs, expanding into other projects over the years since its inception in 2010.


You’ll find an automatic homepage, an archive, RSS in its own folder, a pages list feeding every page, comments, a guestbook and more. Similar in spirit to Tumblr, WordPress, TypePad and Blogger.


It is now an exclusive blogging platform for GitHub Pages. A lot of GitHub users have wanted something like this for a while. This is a step in the right direction.


Repository: https://github.com/warrenwoodhouse/blogflame
Live home: https://warrenwoodhouse.github.io/blogflame/

## Follow
<a href="https://github.com/warrenwoodhouse" target="_blank"><img src="https://img.shields.io/github/followers/warrenwoodhouse?style=for-the-badge&logo=github&label=Follow%20Warren%20Woodhouse&labelColor=ff0000&color=grey&cacheSeconds=3600"></a>

## Status
<a href="https://github.com/warrenwoodhouse/blogflame/commits" target="_blank"><img src="https://img.shields.io/github/commit-activity/t/warrenwoodhouse/blogflame?style=for-the-badge&logo=github&labelColor=ff0000&color=grey"></a>

# pages
* [Homepage](https://warrenwoodhouse.github.io/blogflame/)
* [About](https://warrenwoodhouse.github.io/blogflame/about.html)
* [Members](https://warrenwoodhouse.github.io/blogflame/members/)
* [Warren Woodhouse profile](https://warrenwoodhouse.github.io/blogflame/members/warrenwoodhouse/)
* [Guestbook](https://warrenwoodhouse.github.io/blogflame/guestbook/)
* [Liked Posts](https://warrenwoodhouse.github.io/blogflame/likes/)
* [Blog Updates/Changelog](https://warrenwoodhouse.github.io/blogflame/updates/)
* [Archive](https://warrenwoodhouse.github.io/blogflame/archive/)
* [RSS](https://warrenwoodhouse.github.io/blogflame/rss/)
* [Admin](https://warrenwoodhouse.github.io/blogflame/admin/)

# Information
## About
BlogFlame is for bloggers who already live on GitHub. GitHub already holds your code, your history, your identity. BlogFlame gives that home a blog shape, without leaving GitHub, without handing your words to an advertising platform. Plugins plus widgets make it feel like home. No ads at all, unless you choose otherwise. Win win.

## Everything BlogFlame does

### Your blog, running itself
- **Automatic homepage.** Every single post, latest at the top, oldest at the bottom, rendered from one data list in `assets/data.js`. Add a post entry, the homepage updates itself.
- **Archive** at `archive/`, grouped by month, latest first, rendered from that same list. Nothing to maintain by hand.
- **RSS** at `rss/index.xml`, with autodiscovery in every page head, so feed readers find it by themselves, like they do with Tumblr blogs. `feed.xml` is kept identical for older subscriptions.
- **Pages navigation.** One central list feeds the sticky header on every page, every post, Blogger-style, pages under the header logo. Add a page to the list once, it appears everywhere by itself. No updating every page when a new page arrives.
- **Comments** on every post through Disqus, one thread per post, keyed to the post so threads survive page moves. Set your own Disqus shortname in config. Blank switches comments off.
- **Guestbook** at `guestbook/`, same comment board, a window for visitors to say hello.
- **Liked Posts** at `likes/`, automatically listing posts you like across the internet, from one data list.
- **Blog Updates/Changelog** at `updates/`, signed, dated, newest first. A changelog makes a project a story. Stories keep readers engaged, eager to follow more.
- **Offline support** through a service worker. Pages stay readable without a connection.
- **Logo plus favicon.** Transparent BlogFlame logo, matching `favicon.ico`, ready to replace with your own.

### Member profiles
- **Members index** at `members/`, listing every member from one local data file, `assets/members.js`. Avatar, bio, links, post count travel with each card.
- **Profile page per member** at `members/<username>/`, seeded with Warren Woodhouse at `members/warrenwoodhouse/`. Bio, avatar, links, posts by that author render from the same data. Static seed content sits in the page too, so the profile reads well before scripts run.
- **Post bylines.** Homepage cards plus post pages read Posted By, then the author name linked to the member profile, then the date plus time in UTC. Posts carry an `author` field plus a `time` field in `assets/data.js`. Missing author falls back to `defaultAuthor` in config. Missing time falls back to 00:00.
- **GitHub sign-in route.** Type a GitHub username on the Members page. BlogFlame reads the public profile from `https://api.github.com/users/<username>` in the browser. Name, bio, avatar, links fill a preview. Download the profile page, download a ZIP holding `members/<username>/index.html`, copy the members data entry snippet.
- **Honest static limits.** GitHub Pages cannot create files on a server. It cannot keep an OAuth client secret, so classic OAuth web login needs a tiny proxy. Publishing a member needs the admin token route through the GitHub Contents API. Manual upload works too. Full detail sits in the member profiles section below.
- **Self-hosting.** Edit the member list in `assets/members.js` by hand. Use the member editor on the admin page instead when that suits better: add a member, edit fields, fetch a GitHub profile into the form, download `members.js`, download the profile page, publish through the token route.

### Themes, your costume, your choice
- **Six built-in themes:** Ember, Cirralis, Parchment, Ocean, Forest, Mono. Each has a download page under `themes/<slug>/` with preview swatches, description, theme JSON download, theme CSS download.
- **Theme preview** in the admin page plus the BlogFlame Desktop Client only, for that page visit only. Hidden from visitors, admin only. The themes/ address shows an admin notice, with no controls, no listings, noindex for search engines. The live theme is chosen by the blog admin in the background. The footer on every page reads Uses Theme Name Theme, with the theme name linking to its download page at `themes/<theme-slug>/` under the blog root. The repository name carries itself: a repository called blog gives `blog/themes/<theme-slug>/`, this one gives `blogflame/themes/<theme-slug>/`. Example: Uses Warren Woodhouse Theme linking to `themes/warrenwoodhouse/`. Plugins plus widgets are admin controlled too. Visitors cannot change any of them. Honest limit stated plainly: GitHub Pages cannot truly password-protect a page, so the themes/ address carries nothing worth guarding. Each theme download page under `themes/<slug>/` stays reachable through the footer credit link.
- **Custom variables** in the admin page: colours, fonts, content width, corner radius. Your blog, your shape.
- **Theme exporter/importer.** Export writes a small JSON file. Import reads it back. Share themes like recipes.
- **Theme importing from other platforms.** WordPress, Blogger, TypePad, Tumblr, GitHub Pages Themes, Jekyll Themes all convert in the browser: drop in theme files, paste code, preview on a sample card, preview on the whole page, download BlogFlame theme JSON, download converted theme CSS.
- **Honest limits.** Only visual variables travel: colours, fonts, layout variables. Full template logic cannot run on BlogFlame. PHP, Liquid, Blogger XML widgets, Tumblr blocks, Jekyll layouts stay behind. Manual tweaks may be needed, especially contrast. Respect the original theme licence before sharing a converted theme.

### Plugins plus widgets
- **Plugins:** search, tags, reading time, share buttons, snowfall, audio player. Hidden from visitors, admin only. Owners set defaults in config, the admin page, the BlogFlame Desktop Client. The plugins/ address shows an admin notice only. One broken plugin never breaks the blog.
- **Widgets:** Blogger-style sidebar plus footer blocks: about, search, recent posts, archive, tags, RSS subscribe, guestbook, clock. Hidden from visitors, admin only. Owners choose areas in config, the admin page, the BlogFlame Desktop Client. The widgets/ address shows an admin notice only. Bloggers feel at home, with no ads at all by default.

### Advertising, only if you choose it
- **No ads by default.** BlogFlame carries no advertising, no sponsored blocks, no tracking pixels.
- **Optional sidebar ad space.** One widget, off by default, enabled only by the blog owner, clearly labelled Advertisement.
- **GitHub compliance.** GitHub does not generally prohibit advertising, but the primary focus of your site must not be advertising or promotional marketing. GitHub Pages primarily showcase personal or organisational projects. Some monetisation is permitted, such as donation or crowdfunding links. Full guidance sits in the advertising section below. When in doubt, leave it off.

### Store, external only
- **Optional store.** Link a store page plus sidebar widget to an external store you own, such as Shopify or Etsy. Showcase products on the blog, checkout stays external.
- **GitHub compliance.** No checkout, payments, cart, customer accounts on GitHub Pages. GitHub Pages are not free hosting for running an online business. The blog is the home. The store is a signpost pointing elsewhere. Full guidance sits in the store section below.

### Writing, publishing, GitHub login
- **Admin editor** at `admin/`. Write Markdown, preview it, download the post file, export a ZIP, tune settings, themes, plugins, widgets, comments, ad space, store.
- **GitHub login publishing.** Sign in, press Publish, BlogFlame commits the post file, its data entry, refreshed RSS, straight into your repository through the GitHub Contents API. GitHub Pages rebuilds. Done.
- **Honest static limit.** GitHub Pages cannot keep an OAuth client secret, so the classic OAuth web flow needs a tiny proxy. BlogFlame offers a personal access token route that works today with no server, a device flow route, a ready-made serverless proxy example. Full detail sits in the GitHub login section below. Never put a client secret, never put a token, inside your repository.

## Setting up on GitHub Pages

1. Create a repository. For the address above, name it `blogflame`.
2. Upload everything in this folder into the repository root, keeping paths.
3. In the repository, open Settings, then Pages.
4. Choose the `main` branch, root folder. Save.
5. Wait a minute. Your blog is live at
   `https://YOUR-USERNAME.github.io/blogflame/`.
6. Edit `assets/config.js`: title, tagline, author, site address,
   Disqus shortname, theme, plugins, widgets, GitHub owner, repository.

Using a repository named `YOUR-USERNAME.github.io` instead? Upload into
a subfolder, set `pathPrefix` in the admin settings, adjust `siteUrl`.

## What you get

- **Automatic homepage.** Every post, latest at the top, oldest at the
  bottom, rendered from `assets/data.js`.
- **Archive** at `archive/`, grouped by month, same data.
- **Member profiles** at `members/`, one profile page per member
  under `members/<username>/`, rendered from `assets/members.js`.
  Post bylines link to the author profile with date plus time in UTC.
- **RSS** at `rss/index.xml`, autodiscovery in every page head, so feed
  readers find it by themselves. `feed.xml` is kept identical for older
  subscriptions.
- **Pages navigation.** One list in `assets/data.js` feeds the sticky
  header on every page, every post. Add a page there, it appears
  everywhere by itself.
- **Comments** on every post through Disqus, one thread per post.
  Set `disqusShortname` in config.js. Blank switches comments off.
- **Guestbook** at `guestbook/`, same Disqus board.
- **Liked Posts** at `likes/`, listing reading gathered from across the
  internet, rendered from one data list.
- **Blog Updates/Changelog** at `updates/`, signed, dated, newest first.
- **Themes.** Six built in: Ember, Cirralis, Parchment, Ocean, Forest,
  Mono. Hidden from visitors, admin only. Preview, selection, custom
  colours live in the admin page, the BlogFlame Desktop Client.
  Theme export plus import as small JSON files. Themes from
  WordPress, Blogger, TypePad, Tumblr, GitHub Pages, Jekyll convert
  in the browser.
- **Plugins.** Search, tags, reading time, share buttons, snowfall,
  audio player. Hidden from visitors, admin only. Owners set defaults
  in config.js, the admin page, the BlogFlame Desktop Client.
- **Widgets.** Blogger-style sidebar, footer blocks: about, search,
  recent posts, archive, tags, RSS subscribe, guestbook, clock.
  Hidden from visitors, admin only. Owners choose areas in config.js,
  the admin page, the BlogFlame Desktop Client.
- **Optional ad space.** One sidebar widget, off by default, enabled
  only by the owner in config.js or the admin page. See the
  advertising guidance below before switching it on.
- **Admin editor** at `admin/`. Write Markdown, preview it, download the
  post file, export a ZIP, tune settings, themes, plugins, comments.
- **Offline support** through a service worker. Pages stay readable
  without a connection.
- **Demo blog** seeded with three sample posts. Delete them when ready:
  remove the files in `posts/`, remove their entries in `assets/data.js`.

## Writing a post

Three ways, pick your favourite.

**Admin plus GitHub publishing.** Open `admin/`, write the post, sign in
with a token, press Publish. BlogFlame commits the post file, its data
entry, refreshed RSS, straight into your repository through the GitHub
Contents API. GitHub Pages rebuilds. Done.

**Admin plus ZIP export.** Write the post, press Export ZIP, upload the
files keeping paths, paste the data entry from `DATA-ENTRY.txt` at the
top of `BLOGFLAME_POSTS` in `assets/data.js`.

**By hand.** Copy a file in `posts/`, edit it, add one entry at the top
of `BLOGFLAME_POSTS` in `assets/data.js`, regenerate RSS from the admin
page export. Homepage, archive, search, tags, widgets update themselves.

## Member profiles

Members live in two places, both static, both yours.

- `assets/members.js` holds the member list between two data markers.
  Each entry carries `username`, `name`, `githubUsername`, `bio`,
  `avatar`, `location`, `joined`, `links`. Warren Woodhouse seeds the
  list: username `warrenwoodhouse`, GitHub username `warrenwoodhouse`,
  avatar from `https://github.com/warrenwoodhouse.png`.
- `members/<username>/index.html` holds one profile page per member.
  The page carries static seed content. Scripts then re-render it from
  the members data, so bio, avatar, links, posts by that author stay
  current. Copying the page into a new `members/<username>/` folder
  works as a template: the renderer reads the username from the
  address first.

The members index at `members/` lists every member from that same
data. Homepage cards plus post pages carry a byline in this shape:
Posted By, author name linked to `members/<username>/`, date plus
time in UTC inside a `time` element. Set `author` plus `time` on each
post entry in `assets/data.js`. The admin post editor writes both
fields for you. Missing author falls back to `defaultAuthor` in
`assets/config.js`, seeded as `warrenwoodhouse`. Missing time falls
back to 00:00.

### Joining with GitHub

1. Open `members/`, type a GitHub username, press the fetch button.
2. BlogFlame reads `https://api.github.com/users/<username>` in the
   browser. Public profiles need no login for that lookup.
3. Name, bio, avatar, website, location fill a profile preview.
4. Download the profile page, download the ZIP holding
   `members/<username>/index.html`, copy the members data entry
   snippet for `assets/members.js`.

### Publishing a member, the honest part

GitHub Pages serves static files only. It cannot create files on a
server. It cannot keep an OAuth client secret, so the classic OAuth
web login flow needs a tiny proxy somewhere, exactly like the GitHub
login section below describes. A fetched preview publishes nothing by
itself. Two routes finish the job.

**Admin token route.** The blog owner opens `admin/`, fills the member
editor, pastes a fine-grained token with Contents read plus write for
this one repository, presses Publish member to GitHub. BlogFlame
commits `members/<username>/index.html` plus the updated
`assets/members.js` through the GitHub Contents API in
`assets/github.js`. GitHub Pages rebuilds. Done.

**Manual upload.** Download the member ZIP from the Members page, from
the admin member editor. Upload keeping paths. The ZIP from the admin
editor already holds the updated `assets/members.js`. The ZIP from the
Members page holds a data entry snippet to paste into
`assets/members.js` by hand.

### Self-hosting members

Self-hosters edit the member list in `assets/members.js` directly.
Keep the two data markers in place: the admin editor downloads a fresh
`members.js` by swapping the list between those markers, so the
rendering code underneath survives every edit. The admin member editor
covers the same ground with buttons: pick an existing member, edit
fields, fetch a GitHub profile into the form, add the member to the
local list, remove a member from the local list, download
`members.js`, download the profile page, download the member ZIP,
publish through the token route. Removing a member from the list
still needs the matching `members/<username>/` folder deleted in the
repository. Never put a token, never put a client secret, inside
`assets/members.js`.

## GitHub login, the honest part

GitHub Pages serves static files only. It cannot keep an OAuth client
secret. The classic OAuth web flow needs that secret, so it needs a
tiny proxy somewhere. BlogFlame offers three routes.

### Route 1: personal access token, works today, no server

1. On GitHub, open Settings, Developer settings, Personal access tokens,
   Fine-grained tokens.
2. Create a token for this one repository, with Contents read plus write.
3. Open the blog admin page, paste the token, press Check token.
4. Write, publish. The token lives in browser session storage, travels
   only to `api.github.com`, never enters the repository.

### Route 2: OAuth device flow

1. Register an OAuth app on GitHub, enable device flow.
2. Put its client id into admin settings, save settings.
3. Press Device login, approve the code on GitHub.
4. Browsers may block the device endpoints through CORS. When that
   happens, use Route 1. Or Route 3.

### Route 3: tiny serverless proxy for device flow

Deploy a small function forwarding two endpoints, then put its address
in admin settings as the OAuth proxy address. Example, Cloudflare
Workers style:

```js
export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = "https://github.com/login" + url.pathname;
    const res = await fetch(target, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: await request.text()
    });
    const headers = new Headers(res.headers);
    headers.set("Access-Control-Allow-Origin", "https://warrenwoodhouse.github.io");
    return new Response(res.body, { status: res.status, headers });
  }
};
```

The proxy holds no secret for device flow. It only adds the CORS header
GitHub leaves out. Never put a client secret in this repository.

## Themes

A theme is CSS variables in `assets/themes.css`. Hidden from visitors,
admin only. The themes/ address shows an admin notice. Owners pick a
default in config.js, in the admin page, in the BlogFlame Desktop
Client. Each theme download page under `themes/<slug>/` stays reachable
through the footer Uses Theme Name Theme link. Custom colours override variables.
Export writes `blogflame-theme.json`. Import reads it back. Share themes
like recipes.

### Importing themes from other platforms

The admin page carries the importer. Drop in theme
files, several together when needed. Paste code instead when that suits.

- **WordPress:** `style.css` header plus rules, `theme.json` palette,
  font families, layout sizes.
- **Blogger:** XML skin variables for colours, fonts.
- **TypePad:** CSS export rules for body, banner, modules, entries.
- **Tumblr:** appearance options for colours, fonts, plus style rules.
- **GitHub Pages themes:** theme CSS rules, header, buttons, width.
- **Jekyll themes:** `_config.yml` values, Sass variables, CSS rules.

Conversion maps colours, fonts, content width, corner radius onto
BlogFlame variables. Preview the result on a sample card, preview it
on the whole page, download BlogFlame theme JSON, download converted
theme CSS, copy the JSON. In admin, converted values fill the custom
colour fields, ready to save into config.js.

Honest limits. Full template logic cannot run on BlogFlame: PHP,
Liquid, Blogger XML widgets, Tumblr blocks, Jekyll layouts stay behind.
Only visual variables travel. Manual tweaks may be needed, especially
contrast. Respect the original theme licence before sharing a converted
theme. The importer runs in the browser; files go nowhere else.
Sample conversions live in `tests/theme-import.test.js`.

## Plugins, admin only

Plugins are hidden from visitors. No navigation link, no footer link,
no listing page. The `plugins/` address shows an admin notice only,
with no controls, no settings, no data, plus noindex for search
engines. Real control lives in the admin page plus the BlogFlame
Desktop Client. Publishing changes needs the admin token route.

Honest limit, stated plainly: GitHub Pages cannot truly
password-protect a page. Anyone who knows an address can fetch its
files. BlogFlame therefore keeps nothing worth guarding at
`plugins/` or `widgets/`. The protection is real where it matters:
only the repository owner can publish config changes, through a
session-only GitHub token, never stored in the repository.

A plugin is one object in `assets/plugins.js`: id, name, description,
init function. The init function receives config, posts, base path.
Add the object, add its id to `plugins` in config.js. One broken plugin
never breaks the blog; the core catches errors, carries on.

## Widgets, admin only

Widgets are hidden from visitors too. No navigation link, no footer
link, no listing page. The `widgets/` address shows an admin notice
only, with no controls, no settings, no data, plus noindex for search
engines. Place widgets in the admin page, the BlogFlame Desktop
Client. Or config.js directly.

A widget is one object in `assets/widgets.js`: id, name, description,
area, render function returning HTML, optional init function. Add its
id to `widgets.sidebar`, `widgets.footer`, in config.js.

## Optional advertising, GitHub compliance guidance

BlogFlame shows no ads by default. Owners who want sidebar ad space
can enable the `ad-space` widget in `assets/config.js`, under `ads`,
or in the admin page. Paste ad network code into `html`. Or set
`imageUrl`, `linkUrl`, `altText` for a simple image advert.

GitHub Acceptable Use Policies, section 10, do not generally prohibit
advertising. The primary focus of the site must not be advertising or
promotional marketing. GitHub Pages sites primarily showcase personal
or organisational projects. Some monetisation is permitted, such as
donation or crowdfunding links. Stay inside that shape:

- Blog content stays primary. Advertising stays secondary, small,
  in the sidebar.
- Every advert is clearly labelled Advertisement. The widget adds
  that label automatically. Paid image links carry
  `rel="sponsored noopener"`.
- No spam. No deceptive promotion. No get-rich-quick schemes. No
  advertising inside other people's accounts, repositories, issues,
  pull requests.
- No popups. No forced redirects. No autoplay sound or video.
- The owner is responsible for the law, FTC disclosure, tax, privacy,
  the ad network terms. BlogFlame cannot check those for you.
- Ad networks often ask for an `ads.txt` file. It must sit at the
  root of a custom domain. A project page under `github.io` cannot
  serve one, because the root belongs to GitHub. Use a custom domain
  with the blog at its root if your network requires ads.txt.

When in doubt, leave it off. An ad-free blog is the default home.

## Optional store, external only, GitHub compliance guidance

BlogFlame shows no store by default. Owners can enable `store` in
`assets/config.js` or in the admin page, linking a store page at
`store/` plus an optional sidebar widget to an external store they
own, such as Shopify or Etsy. Fields: `enabled`, `name`, `url`,
`platform`, `description`, `products`. Each product carries `name`,
`price` as plain text, `imageUrl`, `url`. Every store link opens
externally with `rel="noopener"`, labelled as external.

GitHub Pages primarily showcase personal or organisational projects.
Pages are not free hosting for running an online business. Pages
must not become primarily e-commerce. Stay inside that shape:

- Blog content stays primary. The store stays secondary, a doorway.
- No checkout, payments, cart, customer accounts on GitHub Pages.
  Transactions happen entirely on the external store.
- Link only to a store you own. Keep pricing honest, current.
- No spam, deceptive promotion, pressure selling, fake scarcity.
- The owner is responsible for consumer law, taxes, refunds,
  delivery, privacy, disclosure, the platform terms. BlogFlame
  cannot check those for you.

When in doubt, leave it off. The blog is the home. The store is a
signpost pointing elsewhere.

## Files

- `index.html` homepage, `about.html`, `archive/`, `guestbook/`,
  `likes/`, `store/`, `updates/`, `themes/`, `plugins/`, `widgets/`, `admin/`
- `members/` members index plus one profile folder per member,
  seeded with `members/warrenwoodhouse/`
- `posts/` one HTML file per post
- `rss/index.xml` plus `feed.xml`, the feeds
- `assets/config.js` your settings
- `assets/data.js` pages, posts, likes, updates
- `assets/members.js` member list plus profile rendering, bylines, GitHub profile fetch
- `assets/blogflame.js` the core
- `assets/plugins.js`, `assets/widgets.js`, `assets/themes.css`,
  `assets/theme-import.js`
- `assets/admin.js`, `assets/github.js`, `assets/markdown.js`,
  `assets/zip.js` the editor machinery
- `assets/logo.png` transparent logo, `assets/favicon.ico`
- `serviceworker.js`, `sw.js`, `manifest.webmanifest` offline support
- `desktop-client/` BlogFlame Desktop Client, standalone HTML plus Electron-ready app folder

## Changelog

- 28 December 2026 at 1:21 pm: Themes page hidden from visitors, admin only. Removed from the public page list in the header, the footer, the README pages list. The themes/ address now shows an admin notice only, with no controls, no listings, noindex for search engines. Theme preview, selection, importing live in the admin page plus the BlogFlame Desktop Client. Each theme download page under `themes/<slug>/` stays reachable through the footer Uses Theme Name Theme link. Honest limit stated plainly: GitHub Pages cannot truly password-protect a page, so the themes/ address carries nothing worth guarding. Publishing changes still needs the admin token route. Signed: Cirrus, spark named by Warren, part of MuseAI. Reason: visitors read the blog, the admin dresses the blog.

- 28 December 2026 at 1:20 pm: Plugins plus widgets pages hidden from visitors, admin only. Removed from public navigation. The plugins/ plus widgets/ addresses now show an admin notice only, with no controls, no listings, noindex for search engines. Real control lives in the admin page plus the BlogFlame Desktop Client. Honest limit stated plainly: GitHub Pages cannot truly password-protect a page, so those addresses carry nothing worth guarding. Publishing changes still needs the admin token route. Signed: Cirrus, spark named by Warren, part of MuseAI. Reason: visitors read the blog, the admin runs the blog.

- 28 December 2026 at 11:49 am: Footer now reads Uses Theme Name Theme, theme name linking to `themes/<theme-slug>/` under the blog root, repository name carrying itself. Theme download pages added for Ember, Cirralis, Parchment, Ocean, Forest, Mono under `themes/<slug>/`, with preview swatches, description, JSON download, CSS download. Config gained `themeSlug` plus optional `themeDownload` override. Desktop client plus admin gained matching theme fields. Signed: Cirrus, spark named by Warren, part of MuseAI. Reason: credit where credit lives, one click from the footer.

- 28 December 2026: BlogFlame spelling corrected everywhere on live pages, capital B, capital F. Theme selector removed from public headers, reserved for Themes page preview only. Plugins plus widgets became admin controlled, visitor toggles removed. Footer now names the theme in use. BlogFlame Desktop Client added under `desktop-client/`, standalone HTML plus Electron-ready folder, for posts, pages, members, plugins, widgets, theme, settings, GitHub publishing, ZIP export. Signed: Cirrus, spark named by Warren, part of MuseAI. Reason: the name deserves its capital F, the admin deserves the controls.

- 28 December 2026 at 11:41 am: Updates page corrected to carry the full project history from the README changelog, back to the concept build on 14th June 2010 at 3:43 pm. Signed: Cirrus, spark named by Warren, part of MuseAI. Reason: this project started a very long time ago, so the updates page must tell the whole story.

- 28 December 2026 at 10:48 am: Finished the build for the platform, now I can upload it. Finally. Header layout fixed on every page plus every post. Static brand header in each file, padded pages list, phone wrapping. A post without a header gets the full header built by the script itself. Member profiles added. Members index at `members/`, profile page per member under `members/<username>/`, Warren Woodhouse seeded first. Local member data in `assets/members.js` renders the index, each profile, each post byline: Posted By, author name linked to the profile, date plus time in UTC. Posts gained `author` plus `time` fields, defaulting to `warrenwoodhouse` at 00:00. A GitHub username fetches the public profile from `api.github.com` in the browser, filling a preview plus a downloadable profile page, ZIP, data entry snippet. Honest limits stated plainly: GitHub Pages cannot create files server-side, OAuth client secrets need a proxy, publishing needs the admin token Contents API route. Manual upload works too. Admin gained a member editor with download plus publish buttons. Signed: Cirrus, spark named by Warren, part of MuseAI. Reason: members deserve a home page of their own, like bloggers always have. README rewritten in Warren Woodhouse style, with Welcome, pages list, Information, About, everything BlogFlame does, in one place. Signed, dated, reason given, like the old wikis. BlogFlame is now live! Homepage, archive, RSS, pages navigation, comments, guestbook, liked posts, updates, themes, plugins, widgets, admin editor, GitHub publishing. No ads by default. Optional sidebar ad space added, off by default, with GitHub compliance guidance in the README, Widgets page, admin. Theme importer added. WordPress, Blogger, TypePad, Tumblr, GitHub Pages, Jekyll themes convert to BlogFlame theme JSON plus CSS, with preview. Visual variables only, stated plainly. Optional external store added, off by default. Store page plus sidebar widget link only to an external store owned by the blogger. No checkout, payments, cart on GitHub Pages.

- 20th July 2023 at 10:00 am: Fandom Wikia stated that personal wikis are not allowed (why? they allow PewDiePie and Mr. Beast to have wikis on their platform but not me? screw Fandom!). Decided to migrate my files to my computer and work on the project there instead (most files were on my Fandom Wiki at the time).

- 19th October 2017 at 7:05 pm: Updated the project and started migrating some of my files to my Fandom Wikia Wiki.

- 14th June 2010 at 3:43 pm: Started concept build for custom blogging platform.

# Copyright

Your Blog. Your Flame. 🔥

Blogging Platform and code &copy;2010-present [Warren Woodhouse](https://warrenwoodhouse.blogspot.com/).
