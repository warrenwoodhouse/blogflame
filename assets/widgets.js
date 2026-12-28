/* BlogFlame widgets. Familiar Blogger-style blocks for the sidebar
   plus footer. A widget is one object: id, name, description,
   area ("sidebar" or "footer"), render(context) returning HTML.
   Owners choose widgets in config.js. No ads by default. An
   optional ad space exists for owners who choose it, off until
   enabled in config.js. See README advertising guidance. */
window.BLOGFLAME_WIDGETS = [
  {
    id: "about",
    name: "About",
    description: "A short hello from the blog owner.",
    area: "sidebar",
    render: function (ctx) {
      return "<h3>About</h3><p>" + ctx.escape(ctx.config.description || "") + "</p><p class=\"meta\">By " + ctx.escape(ctx.config.author || "") + "</p>";
    }
  },
  {
    id: "search",
    name: "Search",
    description: "Search posts from the sidebar.",
    area: "sidebar",
    render: function () {
      return '<h3>Search</h3><div data-blogflame-search></div>';
    }
  },
  {
    id: "recent-posts",
    name: "Recent posts",
    description: "The five newest posts, always current.",
    area: "sidebar",
    render: function (ctx) {
      var items = ctx.posts.slice(0, 5).map(function (p) {
        return '<li><a href="' + ctx.base + "posts/" + p.slug + '.html">' + ctx.escape(p.title) + "</a></li>";
      }).join("");
      return "<h3>Recent posts</h3><ul class=\"widget-list\">" + items + "</ul>";
    }
  },
  {
    id: "archive",
    name: "Archive",
    description: "Months with post counts, linking to the archive page.",
    area: "sidebar",
    render: function (ctx) {
      var months = {};
      ctx.posts.forEach(function (p) {
        var key = String(p.date).slice(0, 7);
        months[key] = (months[key] || 0) + 1;
      });
      var items = Object.keys(months).sort().reverse().map(function (key) {
        var d = new Date(key + "-15T12:00:00");
        var label = isNaN(d) ? key : d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
        return '<li><a href="' + ctx.base + 'archive/">' + label + "</a> (" + months[key] + ")</li>";
      }).join("");
      return "<h3>Archive</h3><ul class=\"widget-list\">" + items + "</ul>";
    }
  },
  {
    id: "tags",
    name: "Tags",
    description: "Every tag on the blog, one tap from filtering.",
    area: "sidebar",
    render: function (ctx) {
      var seen = {};
      ctx.posts.forEach(function (p) { (p.tags || []).forEach(function (t) { seen[t] = true; }); });
      var tags = Object.keys(seen).sort().map(function (t) {
        return '<a class="tag" href="' + ctx.base + 'index.html">#' + ctx.escape(t) + "</a>";
      }).join("");
      return "<h3>Tags</h3><p>" + tags + "</p>";
    }
  },
  {
    id: "rss-subscribe",
    name: "RSS subscribe",
    description: "A friendly subscribe button pointing at the feed.",
    area: "sidebar",
    render: function (ctx) {
      return '<h3>Subscribe</h3><p>New posts, straight to your feed reader.</p><p><a class="button" href="' + ctx.base + 'rss/">RSS feed</a></p>';
    }
  },
  {
    id: "ad-space",
    name: "Ad space (optional)",
    description: "Optional sidebar advertising, off by default. Enable in config.js or admin only after reading the GitHub compliance guidance in the README.",
    area: "sidebar",
    render: function (ctx) {
      var ads = ctx.config.ads || {};
      if (!ads.enabled) return "";
      var inner = "";
      if (ads.html) {
        inner = ads.html;
      } else if (ads.imageUrl && ads.linkUrl) {
        inner = '<a href="' + ctx.escape(ads.linkUrl) + '" rel="sponsored noopener" target="_blank"><img src="' + ctx.escape(ads.imageUrl) + '" alt="' + ctx.escape(ads.altText || "Advertisement") + '" loading="lazy"></a>';
      }
      if (!inner) return "";
      return '<p class="ad-label">Advertisement</p><div class="ad-space">' + inner + "</div>";
    }
  },
  {
    id: "store",
    name: "Store (optional, external)",
    description: "Optional sidebar link to an external store owned by the blogger, such as Shopify or Etsy. Off by default. No checkout on GitHub Pages.",
    area: "sidebar",
    render: function (ctx) {
      var store = ctx.config.store || {};
      if (!store.enabled || !store.url) return "";
      var platform = store.platform ? " on " + ctx.escape(store.platform) : "";
      return "<h3>" + ctx.escape(store.name || "Store") + "</h3>" +
        (store.description ? "<p>" + ctx.escape(store.description) + "</p>" : "") +
        '<p class="meta">External store' + platform + '. Buying happens there.</p>' +
        '<p><a class="button" target="_blank" rel="noopener" href="' + ctx.escape(store.url) + '">Visit the store</a></p>' +
        '<p><a href="' + ctx.base + 'store/">Store page</a></p>';
    }
  },
  {
    id: "guestbook",
    name: "Guestbook",
    description: "An invitation to sign the guestbook.",
    area: "footer",
    render: function (ctx) {
      return '<h3>Guestbook</h3><p>Passing through? Leave a wave.</p><p><a class="button ghost" href="' + ctx.base + 'guestbook/">Sign the guestbook</a></p>';
    }
  },
  {
    id: "clock",
    name: "Clock",
    description: "A gentle clock in the footer, ticking once a second.",
    area: "footer",
    render: function () {
      return '<h3>Clock</h3><p class="widget-clock" data-widget-clock>--:--:--</p>';
    },
    init: function () {
      var el = document.querySelector("[data-widget-clock]");
      if (!el) return;
      function tick() { el.textContent = new Date().toLocaleTimeString("en-GB"); }
      tick();
      setInterval(tick, 1000);
    }
  }
];
