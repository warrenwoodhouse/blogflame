/* BlogFlame plugin registry.
   A plugin is one object: id, name, description, init(context).
   Owners switch plugins in config.js. Visitors may preview a switch
   on the Plugins page; that preview lives in their own browser only. */
window.BLOGFLAME_PLUGINS = [
  {
    id: "search",
    name: "Search",
    description: "A search box on the homepage. It filters posts by title, excerpt, tag.",
    init: function (ctx) {
      var host = document.querySelector("[data-blogflame-search]");
      if (!host) return;
      var input = document.createElement("input");
      input.type = "text";
      input.className = "search-box";
      input.placeholder = "Search posts...";
      input.setAttribute("aria-label", "Search posts");
      host.appendChild(input);
      input.addEventListener("input", function () {
        var q = input.value.trim().toLowerCase();
        document.querySelectorAll("[data-post-card]").forEach(function (card) {
          card.style.display = !q || card.textContent.toLowerCase().indexOf(q) !== -1 ? "" : "none";
        });
      });
    }
  },
  {
    id: "tags",
    name: "Tags",
    description: "A tag cloud above the post list. Tap a tag to filter. Tap again to clear.",
    init: function (ctx) {
      var host = document.querySelector("[data-blogflame-tags]");
      if (!host) return;
      var seen = {};
      ctx.posts.forEach(function (p) { (p.tags || []).forEach(function (t) { seen[t] = true; }); });
      var active = "";
      Object.keys(seen).sort().forEach(function (tag) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "tag";
        b.textContent = "#" + tag;
        b.addEventListener("click", function () {
          active = active === tag ? "" : tag;
          document.querySelectorAll("[data-post-card]").forEach(function (card) {
            var tags = (card.getAttribute("data-tags") || "").split(",");
            card.style.display = !active || tags.indexOf(active) !== -1 ? "" : "none";
          });
        });
        host.appendChild(b);
      });
    }
  },
  {
    id: "reading-time",
    name: "Reading time",
    description: "Shows a gentle reading estimate on every post card. Two hundred words a minute.",
    init: function () {
      document.querySelectorAll("[data-words]").forEach(function (el) {
        var mins = Math.max(1, Math.round(Number(el.getAttribute("data-words") || 0) / 200));
        var span = document.createElement("span");
        span.textContent = " · " + mins + " min read";
        el.appendChild(span);
      });
    }
  },
  {
    id: "share-buttons",
    name: "Share buttons",
    description: "Copy link, email, X, Facebook, WhatsApp. Plain links, no trackers.",
    init: function () {
      var host = document.querySelector("[data-blogflame-share]");
      if (!host) return;
      var url = encodeURIComponent(location.href);
      var title = encodeURIComponent(document.title);
      host.className = "share-row";
      host.innerHTML =
        '<button type="button" data-copy>Copy link</button>' +
        '<a href="mailto:?subject=' + title + "&body=" + url + '">Email</a>' +
        '<a target="_blank" rel="noopener" href="https://twitter.com/intent/tweet?text=' + title + "&url=" + url + '">X</a>' +
        '<a target="_blank" rel="noopener" href="https://www.facebook.com/sharer/sharer.php?u=' + url + '">Facebook</a>' +
        '<a target="_blank" rel="noopener" href="https://wa.me/?text=' + title + "%20" + url + '">WhatsApp</a>';
      host.querySelector("[data-copy]").addEventListener("click", function () {
        if (navigator.clipboard) navigator.clipboard.writeText(location.href);
        this.textContent = "Copied";
      });
    }
  },
  {
    id: "snowfall",
    name: "Snowfall",
    description: "Gentle snow over the whole blog. Lovely in December. Easy to switch off in January.",
    init: function () {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      var canvas = document.createElement("canvas");
      canvas.className = "snow";
      document.body.appendChild(canvas);
      var g = canvas.getContext("2d");
      var flakes = [];
      function size() { canvas.width = innerWidth; canvas.height = innerHeight; }
      size();
      addEventListener("resize", size);
      for (var i = 0; i < 110; i++) flakes.push({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2.4, s: .0006 + Math.random() * .0016, drift: Math.random() * 6.28 });
      (function tick(t) {
        g.clearRect(0, 0, canvas.width, canvas.height);
        g.fillStyle = "rgba(255,255,255,.85)";
        flakes.forEach(function (f) {
          f.y += f.s;
          if (f.y > 1) { f.y = -0.02; f.x = Math.random(); }
          var x = (f.x + Math.sin(t / 1600 + f.drift) * .008) * canvas.width;
          g.beginPath(); g.arc(x, f.y * canvas.height, f.r, 0, 6.29); g.fill();
        });
        requestAnimationFrame(tick);
      })(0);
    }
  },
  {
    id: "audio-player",
    name: "Audio player",
    description: "A small player fixed to the foot of the page, playing tracks listed in config.js.",
    init: function (ctx) {
      var tracks = ctx.config.audioTracks || [];
      if (!tracks.length) return;
      var bar = document.createElement("div");
      bar.className = "audio-bar";
      var label = document.createElement("span");
      label.textContent = tracks[0].title;
      var audio = document.createElement("audio");
      audio.controls = true;
      audio.preload = "none";
      audio.src = ctx.base + tracks[0].src;
      bar.appendChild(label);
      bar.appendChild(audio);
      document.body.appendChild(bar);
    }
  }
];
