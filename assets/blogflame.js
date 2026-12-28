/* BlogFlame core. Navigation, homepage, archive, likes, updates,
   themes, comments, plugins. Everything renders from config.js
   plus data.js, so one new entry updates every listing by itself. */
(function () {
  var script = document.currentScript;
  var base = script.src.replace(/assets\/blogflame\.js.*$/, "");
  var config = window.BLOGFLAME_CONFIG || {};
  var posts = (window.BLOGFLAME_POSTS || []).slice().sort(function (a, b) {
    return String(b.date).localeCompare(String(a.date));
  });
  var esc = function (s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };
  var prettyDate = function (iso) {
    var d = new Date(iso + "T12:00:00");
    return isNaN(d) ? iso : d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  };

  /* Themes */
  var THEMES = ["ember", "cirralis", "parchment", "ocean", "forest", "mono"];
  function applyTheme(name, custom) {
    document.documentElement.setAttribute("data-theme", THEMES.indexOf(name) !== -1 ? name : "ember");
    var root = document.documentElement.style;
    ["--bg", "--bg2", "--panel", "--text", "--muted", "--accent", "--accent2", "--line", "--button", "--button-text", "--font", "--content-width", "--radius"].forEach(function (v) {
      root.removeProperty(v);
    });
    if (custom) Object.keys(custom).forEach(function (k) { root.setProperty(k, custom[k]); });
  }
  /* Theme is chosen by the admin in config. Visitors cannot change it.
     Preview lives on the Themes page only, for that page visit only. */
  applyTheme(config.theme || "ember", config.customCss || {});

  /* Header: sticky bar, brand, pages navigation */
  function buildHeader() {
    var header = document.querySelector("header.site");
    if (!header) {
      /* A post without a header still gets the full site header. */
      header = document.createElement("header");
      header.className = "site";
      document.body.insertBefore(header, document.body.firstChild);
    }
    var here = location.pathname;
    var nav = (window.BLOGFLAME_PAGES || []).filter(function (p) {
      return p.path !== "store/" || (config.store && config.store.enabled);
    }).map(function (p) {
      var href = base + p.path;
      var current = here.endsWith("/" + p.path) || (p.path === "index.html" && (here.endsWith("/") || here.endsWith("/index.html")));
      return '<a href="' + esc(href) + '"' + (current ? ' aria-current="page"' : "") + ">" + esc(p.title) + "</a>";
    }).join("");
    header.innerHTML =
      '<div class="header-inner">' +
      '<a class="brand" href="' + esc(base + "index.html") + '"><img src="' + esc(base + "assets/logo.png") + '" alt="' + esc(config.title || "BlogFlame") + '"></a>' +
      '<nav class="pages" aria-label="Pages">' + nav + "</nav>" +
      "</div>";
  }

  function card(p) {
    var byline = window.BlogflameMembers ? window.BlogflameMembers.bylineHtml(p, base)
      : "Posted By " + '<a href="' + esc(base + "members/" + encodeURIComponent(p.author || config.defaultAuthor || "warrenwoodhouse") + "/") + '">' + esc(p.authorName || p.author || config.defaultAuthorName || "Warren Woodhouse") + "</a> \u00b7 " + esc(prettyDate(p.date)) + " at " + esc(p.time || "00:00") + " UTC";
    return '<article class="card" data-post-card data-tags="' + esc((p.tags || []).join(",")) + '">' +
      '<p class="meta" data-words="' + esc(p.words || 0) + '">' + byline + "</p>" +
      "<h2>" + esc(p.title) + "</h2><p>" + esc(p.excerpt || "") + "</p>" +
      '<p><a class="button" href="' + esc(base + "posts/" + p.slug + ".html") + '">Read</a></p></article>';
  }

  function renderHome() {
    var host = document.querySelector("[data-blogflame-posts]");
    if (host) host.innerHTML = posts.map(card).join("");
    var title = document.querySelector("[data-blog-title]");
    if (title) title.textContent = config.title || "BlogFlame";
    var tagline = document.querySelector("[data-blog-tagline]");
    if (tagline) tagline.textContent = config.tagline || "";
  }

  function renderArchive() {
    var host = document.querySelector("[data-blogflame-archive]");
    if (!host) return;
    var months = {};
    posts.forEach(function (p) {
      var key = String(p.date).slice(0, 7);
      (months[key] = months[key] || []).push(p);
    });
    host.innerHTML = Object.keys(months).sort().reverse().map(function (key) {
      var d = new Date(key + "-15T12:00:00");
      var label = isNaN(d) ? key : d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
      var items = months[key].map(function (p) {
        return '<li><a href="' + esc(base + "posts/" + p.slug + ".html") + '">' + esc(p.title) + "</a><span class=\"meta\">" + esc(prettyDate(p.date)) + "</span></li>";
      }).join("");
      return '<section class="archive-month"><h2>' + esc(label) + '</h2><ul class="archive-list">' + items + "</ul></section>";
    }).join("");
  }

  function renderLikes() {
    var host = document.querySelector("[data-blogflame-likes]");
    if (!host) return;
    var likes = window.BLOGFLAME_LIKES || [];
    if (!likes.length) {
      host.innerHTML = '<div class="notice"><p>Nothing liked yet. When the blog owner finds a post worth keeping, it will live here.</p></div>';
      return;
    }
    host.innerHTML = '<div class="cards">' + likes.map(function (l) {
      return '<article class="card"><p class="meta">' + esc(prettyDate(l.date || "")) + "</p><h2>" + esc(l.title) + "</h2><p>" + esc(l.note || "") + '</p><p><a class="button" target="_blank" rel="noopener" href="' + esc(l.url) + '">Read</a></p></article>';
    }).join("") + "</div>";
  }

  function renderStore() {
    var host = document.querySelector("[data-blogflame-store]");
    if (!host) return;
    var store = config.store || {};
    if (!store.enabled || !store.url) {
      host.innerHTML = '<div class="notice"><p>No store here yet. The blog owner has not linked an external store.</p></div>';
      return;
    }
    var platform = store.platform ? " on " + esc(store.platform) : "";
    var html = '<div class="notice"><p><strong>' + esc(store.name || "Store") + "</strong>" + platform + "</p>" +
      (store.description ? "<p>" + esc(store.description) + "</p>" : "") +
      '<p>This store lives outside this blog. Buying, payment, delivery happen there, never on GitHub Pages.</p>' +
      '<p><a class="button" target="_blank" rel="noopener" href="' + esc(store.url) + '">Visit the external store</a></p></div>';
    var products = store.products || [];
    if (products.length) {
      html += '<div class="cards">' + products.map(function (p) {
        return '<article class="card store-product">' +
          (p.imageUrl ? '<img src="' + esc(p.imageUrl) + '" alt="' + esc(p.name || "Product") + '" loading="lazy">' : "") +
          "<h2>" + esc(p.name || "Product") + "</h2>" +
          (p.price ? '<p class="store-price">' + esc(p.price) + "</p>" : "") +
          '<p><a class="button" target="_blank" rel="noopener" href="' + esc(p.url || store.url) + '">View on the external store</a></p></article>';
      }).join("") + "</div>";
    }
    host.innerHTML = html;
  }

  function renderUpdates() {
    var host = document.querySelector("[data-blogflame-updates]");
    if (!host) return;
    var updates = (window.BLOGFLAME_UPDATES || []).slice().sort(function (a, b) {
      return String(b.sort || b.date).localeCompare(String(a.sort || a.date));
    });
    host.innerHTML = updates.map(function (u) {
      var when = u.display || (prettyDate(u.date) + (u.time ? " at " + u.time : ""));
      return '<article class="card" style="margin-bottom:20px"><p class="meta">' + esc(when) + "</p><h2>" + esc(u.title) + "</h2><p>" + esc(u.body) + "</p></article>";
    }).join("");
  }

  function themeSlug() {
    var slug = String(config.themeSlug || config.theme || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    if (!slug && config.themeName) slug = String(config.themeName).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    return slug || "ember";
  }
  function themeDownloadHref() {
    var override = String(config.themeDownload || "").trim();
    if (override) return /^(https?:)?\/\//.test(override) || override.charAt(0) === "/" ? override : base + override.replace(/^\/+/, "");
    /* Relative to the blog root, so the repository name carries itself:
       a blog repository gives blog/themes/<slug>/ with no hard coding. */
    return base + "themes/" + encodeURIComponent(themeSlug()) + "/";
  }
  function themeFooterLine() {
    var name = config.themeName || (config.theme || "ember").replace(/^./, function (c) { return c.toUpperCase(); });
    return "<p>Uses <a href=\"" + esc(themeDownloadHref()) + "\">" + esc(name) + "</a> Theme.</p>";
  }

  function renderFooter() {
    var footer = document.querySelector("footer");
    if (!footer) return;
    footer.innerHTML =
      "<p>" + esc(config.title || "BlogFlame") + " by " + esc(config.author || "") + ". Powered by BlogFlame, a blogging platform for GitHub Pages.</p>" +
      themeFooterLine() +
      '<p><a href="' + esc(base + "members/") + '">Members</a> \u00b7 <a href="' + esc(base + "rss/") + '">RSS</a> · <a href="' + esc(base + "archive/") + '">Archive</a> · <a href="' + esc(base + "admin/") + '">Admin</a></p>';
  }

  /* Comments: Disqus, one thread per post, keyed by slug */
  function renderComments() {
    var host = document.querySelector("[data-blogflame-comments]");
    if (!host || !config.disqusShortname) return;
    var slug = host.getAttribute("data-blogflame-comments") || location.pathname;
    host.className = "comments";
    host.innerHTML = "<h2>Comments</h2><div id=\"disqus_thread\"></div>";
    window.disqus_config = function () {
      this.page.url = (config.siteUrl || location.origin + "/") + "posts/" + slug + ".html";
      this.page.identifier = "blogflame:" + slug;
    };
    var s = document.createElement("script");
    s.src = "https://" + config.disqusShortname + ".disqus.com/embed.js";
    s.setAttribute("data-timestamp", String(Date.now()));
    document.body.appendChild(s);
  }

  function renderGuestbook() {
    var host = document.querySelector("[data-blogflame-guestbook]");
    if (!host || !config.disqusShortname) return;
    host.innerHTML = "<div id=\"disqus_thread\"></div>";
    window.disqus_config = function () {
      this.page.url = (config.siteUrl || location.origin + "/") + "guestbook/";
      this.page.identifier = "blogflame:guestbook";
    };
    var s = document.createElement("script");
    s.src = "https://" + config.disqusShortname + ".disqus.com/embed.js";
    s.setAttribute("data-timestamp", String(Date.now()));
    document.body.appendChild(s);
  }

  /* Plugins */
  function pluginEnabled(id) { return !!(config.plugins && config.plugins[id]); }
  function runPlugins() {
    var ctx = { config: config, posts: posts, base: base };
    (window.BLOGFLAME_PLUGINS || []).forEach(function (plugin) {
      if (!pluginEnabled(plugin.id)) return;
      try { plugin.init(ctx); } catch (e) { /* one broken plugin never breaks the blog */ }
    });
  }

  function renderPluginList() {
    var host = document.querySelector("[data-blogflame-plugin-list]");
    if (!host) return;
    host.innerHTML = (window.BLOGFLAME_PLUGINS || []).map(function (p) {
      var on = pluginEnabled(p.id);
      return '<article class="card"><h2>' + esc(p.name) + "</h2><p>" + esc(p.description) + "</p>" +
        '<p class="meta">Admin setting: ' + (config.plugins && config.plugins[p.id] ? "on" : "off") + "</p>" +
        '<p class="meta">Status set by the blog admin: ' + (on ? "active" : "inactive") + "</p></article>";
    }).join("");
  }

  function renderThemeList() {
    var host = document.querySelector("[data-blogflame-theme-list]");
    if (!host) return;
    var swatches = {
      ember: "linear-gradient(135deg,#2a1408,#ff8c42)",
      cirralis: "linear-gradient(135deg,#070b1a,#f2c14e)",
      parchment: "linear-gradient(135deg,#f6efe2,#a44a1f)",
      ocean: "linear-gradient(135deg,#04141f,#39c2d7)",
      forest: "linear-gradient(135deg,#0a140d,#7fc96b)",
      mono: "linear-gradient(135deg,#101010,#ffffff)"
    };
    host.innerHTML = THEMES.map(function (t) {
      return '<article class="card"><div class="swatch" style="background:' + swatches[t] + '"></div><h2>' +
        t.charAt(0).toUpperCase() + t.slice(1) + '</h2><p><button type="button" class="button" data-theme-pick="' + t + '">Preview this theme</button> <a class="button ghost" href="' + esc(base + "themes/" + t + "/") + '">Download page</a></p></article>';
    }).join("");
    host.querySelectorAll("[data-theme-pick]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var name = btn.getAttribute("data-theme-pick");
        applyTheme(name, {}); /* preview only, this page visit only */
      });
    });
  }


  /* Widgets: sidebar plus footer areas, Blogger-style */
  function renderWidgets() {
    var chosen = config.widgets || {};
    var ctx = { config: config, posts: posts, base: base, escape: esc };
    var byId = {};
    (window.BLOGFLAME_WIDGETS || []).forEach(function (w) { byId[w.id] = w; });
    function areaHtml(ids) {
      return (ids || []).map(function (id) {
        var w = byId[id];
        if (!w) return "";
        try {
          var html = w.render(ctx);
          if (!html) return "";
          return '<section class="card widget" data-widget="' + esc(id) + '">' + html + "</section>";
        }
        catch (e) { return ""; }
      }).join("");
    }
    var sidebar = document.querySelector("[data-blogflame-sidebar]");
    if (!sidebar && chosen.sidebar && chosen.sidebar.length) {
      var main = document.querySelector("main");
      if (main) {
        sidebar = document.createElement("aside");
        sidebar.setAttribute("data-blogflame-sidebar", "");
        main.appendChild(sidebar);
      }
    }
    if (sidebar) sidebar.innerHTML = areaHtml(chosen.sidebar);
    var footerHost = document.querySelector("[data-blogflame-footer-widgets]");
    if (!footerHost && chosen.footer && chosen.footer.length) {
      var footer = document.querySelector("footer");
      if (footer) {
        footerHost = document.createElement("div");
        footerHost.setAttribute("data-blogflame-footer-widgets", "");
        footer.parentNode.insertBefore(footerHost, footer);
      }
    }
    if (footerHost) footerHost.innerHTML = '<div class="footer-widgets">' + areaHtml(chosen.footer) + "</div>";
    (window.BLOGFLAME_WIDGETS || []).forEach(function (w) {
      var used = (chosen.sidebar || []).concat(chosen.footer || []).indexOf(w.id) !== -1;
      if (used && w.init) { try { w.init(ctx); } catch (e) {} }
    });
  }
  function renderWidgetList() {
    var host = document.querySelector("[data-blogflame-widget-list]");
    if (!host) return;
    var chosen = config.widgets || {};
    host.innerHTML = (window.BLOGFLAME_WIDGETS || []).map(function (w) {
      var area = (chosen.sidebar || []).indexOf(w.id) !== -1 ? "sidebar" : ((chosen.footer || []).indexOf(w.id) !== -1 ? "footer" : "off");
      return '<article class="card"><h2>' + esc(w.name) + "</h2><p>" + esc(w.description) + '</p><p class="meta">Area: ' + area + "</p></article>";
    }).join("");
  }

  buildHeader();
  renderHome();
  renderArchive();
  renderLikes();
  renderStore();
  renderUpdates();
  renderFooter();
  renderComments();
  renderGuestbook();
  renderPluginList();
  renderThemeList();
  renderWidgets();
  renderWidgetList();
  runPlugins();

  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    navigator.serviceWorker.register(base + "serviceworker.js").catch(function () {});
  }

  window.Blogflame = { config: config, posts: posts, base: base, applyTheme: applyTheme, themes: THEMES, themeSlug: themeSlug, themeDownloadHref: themeDownloadHref, prettyDate: prettyDate, escape: esc };
})();
