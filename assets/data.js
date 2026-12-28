/* Blogflame data. One entry here updates the homepage, the archive,
   search, tags, liked posts, updates. Paths are relative to the blog root. */
window.BLOGFLAME_PAGES = [
  { title: "Home", path: "index.html" },
  { title: "About", path: "about.html" },
  { title: "Members", path: "members/" },
  { title: "Guestbook", path: "guestbook/" },
  { title: "Liked Posts", path: "likes/" },
  { title: "Store", path: "store/" },
  { title: "Themes", path: "themes/" },
  { title: "Plugins", path: "plugins/" },
  { title: "Widgets", path: "widgets/" },
  { title: "Blog Updates/Changelog", path: "updates/" },
  { title: "Archive", path: "archive/" },
  { title: "RSS", path: "rss/" },
  { title: "Admin", path: "admin/" }
];

window.BLOGFLAME_POSTS = [
  {
    title: "Welcome to Blogflame",
    slug: "welcome-to-blogflame",
    date: "2026-12-28",
    time: "00:00",
    author: "warrenwoodhouse",
    excerpt: "A mock blogging platform grew up. Blogflame is a real one now, built exclusively for GitHub Pages.",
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
    date: "2026-12-28",
    title: "Header layout fixed everywhere",
    body: "Every page plus every post now carries the same padded header layout: brand, pages list, theme switcher. A static header sits in each file before JavaScript runs. A post arriving without a header gets the full header built by itself, so the layout cannot drift."
  },
  {
    date: "2026-12-28",
    title: "Member profiles",
    body: "Members now have profile pages under members/. The members index lists every member from assets/members.js. Post bylines link to the author profile with the date plus time in UTC. A GitHub username fills a profile preview in the browser. Publishing still needs the admin token route. Manual upload works too."
  },
  {
    date: "2026-12-28",
    title: "Theme importer for other platforms",
    body: "Themes from WordPress, Blogger, TypePad, Tumblr, GitHub Pages, Jekyll convert into Blogflame theme JSON on the Themes page, in admin too. Colours, fonts, layout variables travel. Template logic stays behind, honestly."
  },
  {
    date: "2026-12-28",
    title: "Optional external store",
    body: "Blog owners can link a store page plus sidebar widget to an external store of their own, such as Shopify or Etsy. Off by default. No checkout, payments, cart on GitHub Pages."
  },
  {
    date: "2026-12-28",
    title: "Blogflame is born",
    body: "Exported from the Cirralis blog system. Automatic homepage, archive, RSS, pages navigation, comments, guestbook, liked posts, updates, themes, plugins, admin editor, GitHub publishing."
  }
];
