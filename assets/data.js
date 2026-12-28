/* BlogFlame data. One entry here updates the homepage, the archive,
   search, tags, liked posts, updates. Paths are relative to the blog root. */
window.BLOGFLAME_PAGES = [
  { title: "Home", path: "index.html" },
  { title: "About", path: "about.html" },
  { title: "Members", path: "members/" },
  { title: "Guestbook", path: "guestbook/" },
  { title: "Liked Posts", path: "likes/" },
  { title: "Store", path: "store/" },
  { title: "Blog Updates/Changelog", path: "updates/" },
  { title: "Archive", path: "archive/" },
  { title: "RSS", path: "rss/" },
  { title: "Admin", path: "admin/" }
];

window.BLOGFLAME_POSTS = [
  {
    title: "Welcome to BlogFlame",
    slug: "welcome-to-blogflame",
    date: "2026-12-28",
    time: "00:00",
    author: "warrenwoodhouse",
    excerpt: "A mock blogging platform grew up. BlogFlame is a real one now, built exclusively for GitHub Pages.",
    tags: ["blogflame", "welcome"],
    words: 180
  },
  {
    title: "Themes without tears",
    slug: "themes-without-tears",
    date: "2026-12-27",
    time: "00:00",
    author: "warrenwoodhouse",
    excerpt: "Six built-in themes, one switcher, custom colours of your own. Export a theme, share it, import it elsewhere.",
    tags: ["themes", "design"],
    words: 150
  },
  {
    title: "Plugins, the friendly kind",
    slug: "plugins-the-friendly-kind",
    date: "2026-12-26",
    time: "00:00",
    author: "warrenwoodhouse",
    excerpt: "Search, tags, reading time, share buttons, snowfall, an audio player. Switch each one on or off.",
    tags: ["plugins", "features"],
    words: 160
  }
];

window.BLOGFLAME_LIKES = [];

window.BLOGFLAME_UPDATES = [
  {
    "date": "2026-12-28",
    "time": "1:21 pm",
    "sort": "2026-12-28T13:21",
    "display": "28 December 2026 at 1:21 pm",
    "title": "Themes page hidden from visitors, admin only",
    "body": "Themes page hidden from visitors. Removed from the public page list in the header, the footer, the README pages list. The themes/ address now shows an admin notice only, with no controls, no listings, noindex for search engines. Theme preview, selection, importing live in the admin page plus the BlogFlame Desktop Client. Each theme download page under themes/<slug>/ stays reachable through the footer Uses Theme Name Theme link. Honest limit stated plainly: GitHub Pages cannot truly password-protect a page, so the themes/ address carries nothing worth guarding. Publishing changes still needs the admin token route. Signed: Cirrus, spark named by Warren, part of MuseAI. Reason: visitors read the blog, the admin dresses the blog."
  },
  {
    "date": "2026-12-28",
    "time": "1:20 pm",
    "sort": "2026-12-28T13:20",
    "display": "28 December 2026 at 1:20 pm",
    "title": "Plugins plus widgets hidden from visitors, admin only",
    "body": "Plugins plus widgets pages hidden from visitors. Removed from public navigation. The plugins/ plus widgets/ addresses now show an admin notice only, with no controls, no listings, noindex for search engines. Real control lives in the admin page plus the BlogFlame Desktop Client. Honest limit stated plainly: GitHub Pages cannot truly password-protect a page, so those addresses carry nothing worth guarding. Publishing changes still needs the admin token route. Signed: Cirrus, spark named by Warren, part of MuseAI. Reason: visitors read the blog, the admin runs the blog."
  },
  {
    "date": "2026-12-28",
    "time": "11:49 am",
    "sort": "2026-12-28T11:49",
    "display": "28 December 2026 at 11:49 am",
    "title": "Footer theme link, theme download pages",
    "body": "Footer now reads Uses Theme Name Theme, with the theme name linking to its download page at themes/<theme-slug>/ under the blog root. The repository name carries itself, so a repository called blog gives blog/themes/<theme-slug>/ with nothing hard coded. Example: Uses Warren Woodhouse Theme linking to themes/warrenwoodhouse/. Every built-in theme gained a download page under themes/<slug>/ with preview swatches, description, theme JSON download, theme CSS download. Config gained themeSlug plus optional themeDownload override. Desktop client plus admin gained matching fields. Signed: Cirrus, spark named by Warren, part of MuseAI. Reason: credit where credit lives, one click from the footer."
  },
  {
    "date": "2026-12-28",
    "time": "11:46 am",
    "sort": "2026-12-28T11:46",
    "display": "28 December 2026 at 11:46 am",
    "title": "BlogFlame capital F, admin controls, desktop client",
    "body": "BlogFlame spelling corrected everywhere on live pages. Theme selector removed from public headers, reserved for Themes page preview only. Plugins plus widgets became admin controlled. Footer names the theme in use. BlogFlame Desktop Client added. Signed: Cirrus. Reason: the name deserves its capital F, the admin deserves the controls."
  },
  {
    "date": "2026-12-28",
    "time": "11:41 am",
    "sort": "2026-12-28T11:41",
    "display": "28 December 2026 at 11:41 am",
    "title": "Updates page corrected to the full project history",
    "body": "Updates page corrected to carry the full project history from the README changelog, back to the concept build on 14th June 2010 at 3:43 pm. Signed: Cirrus, spark named by Warren, part of MuseAI. Reason: this project started a very long time ago, so the updates page must tell the whole story."
  },
  {
    "date": "2026-12-28",
    "time": "10:48 am",
    "sort": "2026-12-28T10:48",
    "display": "28 December 2026 at 10:48 am",
    "title": "Finished the build for the platform",
    "body": "Finished the build for the platform, now I can upload it. Finally. Header layout fixed on every page plus every post. Static brand header in each file, padded pages list, phone wrapping. A post without a header gets the full header built by the script itself. Member profiles added. Members index at `members/`, profile page per member under `members/<username>/`, Warren Woodhouse seeded first. Local member data in `assets/members.js` renders the index, each profile, each post byline: Posted By, author name linked to the profile, date plus time in UTC. Posts gained `author` plus `time` fields, defaulting to `warrenwoodhouse` at 00:00. A GitHub username fetches the public profile from `api.github.com` in the browser, filling a preview plus a downloadable profile page, ZIP, data entry snippet. Honest limits stated plainly: GitHub Pages cannot create files server-side, OAuth client secrets need a proxy, publishing needs the admin token Contents API route. Manual upload works too. Admin gained a member editor with download plus publish buttons. Signed: Cirrus, spark named by Warren, part of MuseAI. Reason: members deserve a home page of their own, like bloggers always have. README rewritten in Warren Woodhouse style, with Welcome, pages list, Information, About, everything BlogFlame does, in one place. Signed, dated, reason given, like the old wikis. BlogFlame is now live! Homepage, archive, RSS, pages navigation, comments, guestbook, liked posts, updates, themes, plugins, widgets, admin editor, GitHub publishing. No ads by default. Optional sidebar ad space added, off by default, with GitHub compliance guidance in the README, Widgets page, admin. Theme importer added. WordPress, Blogger, TypePad, Tumblr, GitHub Pages, Jekyll themes convert to BlogFlame theme JSON plus CSS, with preview. Visual variables only, stated plainly. Optional external store added, off by default. Store page plus sidebar widget link only to an external store owned by the blogger. No checkout, payments, cart on GitHub Pages."
  },
  {
    "date": "2023-07-20",
    "time": "10:00 am",
    "sort": "2023-07-20T10:00",
    "display": "20th July 2023 at 10:00 am",
    "title": "Migrated my files to my computer",
    "body": "Fandom Wikia stated that personal wikis are not allowed (why? they allow PewDiePie and Mr. Beast to have wikis on their platform but not me? screw Fandom!). Decided to migrate my files to my computer and work on the project there instead (most files were on my Fandom Wiki at the time)."
  },
  {
    "date": "2017-10-19",
    "time": "7:05 pm",
    "sort": "2017-10-19T19:05",
    "display": "19th October 2017 at 7:05 pm",
    "title": "Migrating files to my Fandom Wikia Wiki",
    "body": "Updated the project and started migrating some of my files to my Fandom Wikia Wiki."
  },
  {
    "date": "2010-06-14",
    "time": "3:43 pm",
    "sort": "2010-06-14T15:43",
    "display": "14th June 2010 at 3:43 pm",
    "title": "Started concept build for custom blogging platform",
    "body": "Started concept build for custom blogging platform."
  }
];
