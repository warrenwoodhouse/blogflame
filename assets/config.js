/* BlogFlame settings. Edit this one file to make the blog yours.
   Nothing secret belongs here. Never put a token in this file. */
window.BLOGFLAME_CONFIG = {
  title: "BlogFlame",
  tagline: "A blogging platform built exclusively for GitHub Pages.",
  author: "Warren Woodhouse",
  defaultAuthor: "warrenwoodhouse",
  description: "Posts, pages, themes, plugins, comments, RSS. All static. All yours.",
  siteUrl: "https://warrenwoodhouse.github.io/blogflame/",
  theme: "ember",
  themeName: "Ember",
  themeSlug: "ember",
  /* Optional override. Leave blank for themes/<theme-slug>/ under this blog root. */
  themeDownload: "",
  themeAuthor: "BlogFlame",
  themeSource: "Built-in BlogFlame theme selected by the blog admin.",
  customCss: {},
  disqusShortname: "warrenwoodhouse",
  github: {
    owner: "warrenwoodhouse",
    repo: "blogflame",
    branch: "main",
    pathPrefix: "",
    oauthClientId: "",
    oauthProxyUrl: ""
  },
  plugins: {
    "search": true,
    "tags": true,
    "reading-time": true,
    "share-buttons": true,
    "snowfall": false,
    "audio-player": false
  },
  widgets: {
    sidebar: ["about", "search", "recent-posts", "archive", "tags", "rss-subscribe", "store", "ad-space"],
    footer: ["guestbook", "clock"]
  },
  /* Optional sidebar ad space. Off by default: BlogFlame shows no
     ads unless the owner switches this on. Read the advertising
     guidance in README.md first. Blog content stays primary. */
  ads: {
    enabled: false,
    html: "",
    imageUrl: "",
    linkUrl: "",
    altText: "Advertisement"
  },
  /* Optional store. Off by default. Links only to an external
     store owned by the blogger, such as Shopify or Etsy. No
     checkout, payments, cart here. Read the store guidance in
     README.md first. Blog content stays primary. */
  store: {
    enabled: false,
    name: "",
    url: "",
    platform: "",
    description: "",
    products: []
  },
  audioTracks: [
    { title: "Demo track", src: "assets/audio/demo.mp3" }
  ]
};
