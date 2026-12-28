/* BlogFlame admin: settings, post editor, file generation,
   ZIP export, theme export plus import, GitHub publishing. */
(function () {
  var config = window.BLOGFLAME_CONFIG || {};
  var $ = function (id) { return document.getElementById(id); };
  var esc = window.BlogflameMarkdown.escape;

  function slugify(s) {
    return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "untitled-post";
  }
  function today() { return new Date().toISOString().slice(0, 10); }

  /* Settings form */
  $("set-title").value = config.title || "";
  $("set-tagline").value = config.tagline || "";
  $("set-author").value = config.author || "";
  $("set-description").value = config.description || "";
  $("set-siteurl").value = config.siteUrl || "";
  $("set-theme").value = config.theme || "ember";
  $("set-theme-name").value = config.themeName || "";
  $("set-theme-slug").value = config.themeSlug || config.theme || "";
  $("set-theme-download").value = config.themeDownload || "";
  $("set-disqus").value = config.disqusShortname || "";
  var ads = config.ads || {};
  $("set-ads-enabled").checked = !!ads.enabled;
  $("set-ads-html").value = ads.html || "";
  $("set-ads-image").value = ads.imageUrl || "";
  $("set-ads-link").value = ads.linkUrl || "";
  $("set-ads-alt").value = ads.altText || "Advertisement";
  var store = config.store || {};
  $("set-store-enabled").checked = !!store.enabled;
  $("set-store-name").value = store.name || "";
  $("set-store-url").value = store.url || "";
  $("set-store-platform").value = store.platform || "";
  $("set-store-description").value = store.description || "";
  $("set-store-products").value = (store.products || []).map(function (p) {
    return [p.name || "", p.price || "", p.imageUrl || "", p.url || ""].join(" | ");
  }).join("\n");
  $("gh-owner").value = (config.github || {}).owner || "";
  $("gh-repo").value = (config.github || {}).repo || "";
  $("gh-branch").value = (config.github || {}).branch || "main";
  $("gh-prefix").value = (config.github || {}).pathPrefix || "";
  $("gh-clientid").value = (config.github || {}).oauthClientId || "";
  $("gh-proxy").value = (config.github || {}).oauthProxyUrl || "";

  var pluginHost = $("set-plugins");
  (window.BLOGFLAME_PLUGINS || []).forEach(function (p) {
    var label = document.createElement("label");
    label.className = "field";
    var checked = config.plugins && config.plugins[p.id] ? " checked" : "";
    label.innerHTML = '<span><input type="checkbox" data-plugin-setting="' + esc(p.id) + '"' + checked + "> " + esc(p.name) + "</span>";
    pluginHost.appendChild(label);
  });

  var widgetHost = $("set-widgets");
  if (widgetHost) {
    var chosenWidgets = config.widgets || {};
    (window.BLOGFLAME_WIDGETS || []).forEach(function (w) {
      var area = (chosenWidgets.sidebar || []).indexOf(w.id) !== -1 ? "sidebar" : ((chosenWidgets.footer || []).indexOf(w.id) !== -1 ? "footer" : "off");
      var label = document.createElement("label");
      label.className = "field";
      label.innerHTML = "<span>" + esc(w.name) + '</span><select data-widget-setting="' + esc(w.id) + '">' +
        ["sidebar", "footer", "off"].map(function (a) { return '<option value="' + a + '"' + (a === area ? " selected" : "") + ">" + a + "</option>"; }).join("") + "</select>";
      widgetHost.appendChild(label);
    });
  }
  function readWidgets() {
    var out = { sidebar: [], footer: [] };
    document.querySelectorAll("[data-widget-setting]").forEach(function (sel) {
      var area = sel.value;
      if (area === "sidebar" || area === "footer") out[area].push(sel.getAttribute("data-widget-setting"));
    });
    return out;
  }

  function readSettings() {
    var plugins = {};
    document.querySelectorAll("[data-plugin-setting]").forEach(function (box) {
      plugins[box.getAttribute("data-plugin-setting")] = box.checked;
    });
    return {
      title: $("set-title").value.trim(),
      tagline: $("set-tagline").value.trim(),
      author: $("set-author").value.trim(),
      defaultAuthor: config.defaultAuthor || "warrenwoodhouse",
      description: $("set-description").value.trim(),
      siteUrl: $("set-siteurl").value.trim(),
      theme: $("set-theme").value,
      themeName: $("set-theme-name").value.trim() || $("set-theme").value.replace(/^./, function (c) { return c.toUpperCase(); }),
      themeSlug: slugify($("set-theme-slug").value.trim() || $("set-theme").value),
      themeDownload: $("set-theme-download").value.trim(),
      themeAuthor: config.themeAuthor || "BlogFlame",
      themeSource: config.themeSource || "",
      customCss: readCustomCss(),
      disqusShortname: $("set-disqus").value.trim(),
      github: {
        owner: $("gh-owner").value.trim(),
        repo: $("gh-repo").value.trim(),
        branch: $("gh-branch").value.trim() || "main",
        pathPrefix: $("gh-prefix").value.trim(),
        oauthClientId: $("gh-clientid").value.trim(),
        oauthProxyUrl: $("gh-proxy").value.trim()
      },
      plugins: plugins,
      widgets: readWidgets(),
      ads: {
        enabled: $("set-ads-enabled").checked,
        html: $("set-ads-html").value.trim(),
        imageUrl: $("set-ads-image").value.trim(),
        linkUrl: $("set-ads-link").value.trim(),
        altText: $("set-ads-alt").value.trim() || "Advertisement"
      },
      store: {
        enabled: $("set-store-enabled").checked,
        name: $("set-store-name").value.trim(),
        url: $("set-store-url").value.trim(),
        platform: $("set-store-platform").value.trim(),
        description: $("set-store-description").value.trim(),
        products: $("set-store-products").value.split("\n").map(function (line) {
          var parts = line.split("|").map(function (x) { return x.trim(); });
          return { name: parts[0] || "", price: parts[1] || "", imageUrl: parts[2] || "", url: parts[3] || "" };
        }).filter(function (p) { return p.name || p.url; })
      },
      audioTracks: config.audioTracks || []
    };
  }
  function configFileText() {
    return "/* BlogFlame settings. Edit this one file to make the blog yours.\n" +
      "   Nothing secret belongs here. Never put a token in this file. */\n" +
      "window.BLOGFLAME_CONFIG = " + JSON.stringify(readSettings(), null, 2) + ";\n";
  }

  /* Custom theme colours */
  var cssVars = ["--bg", "--bg2", "--panel", "--text", "--muted", "--accent", "--accent2", "--line", "--button", "--button-text", "--font", "--content-width", "--radius"];
  var cssHost = $("custom-css");
  cssVars.forEach(function (v) {
    var label = document.createElement("label");
    label.className = "field";
    var value = (config.customCss || {})[v] || "";
    label.innerHTML = "<span>" + v + '</span><input type="text" data-css-var="' + v + '" value="' + esc(value) + '" placeholder="#ff8c42">';
    cssHost.appendChild(label);
  });
  function readCustomCss() {
    var out = {};
    document.querySelectorAll("[data-css-var]").forEach(function (input) {
      if (input.value.trim()) out[input.getAttribute("data-css-var")] = input.value.trim();
    });
    return out;
  }
  $("theme-preview").addEventListener("click", function () {
    window.Blogflame.applyTheme($("set-theme").value, readCustomCss());
  });
  $("theme-export").addEventListener("click", function () {
    var theme = { name: $("set-theme").value, custom: readCustomCss() };
    window.BlogflameZip.download(new Blob([JSON.stringify(theme, null, 2)], { type: "application/json" }), "blogflame-theme.json");
  });
  $("theme-import").addEventListener("change", function () {
    var file = this.files[0];
    if (!file) return;
    file.text().then(function (text) {
      var theme = JSON.parse(text);
      $("set-theme").value = theme.name || "ember";
      document.querySelectorAll("[data-css-var]").forEach(function (input) {
        input.value = (theme.custom || {})[input.getAttribute("data-css-var")] || "";
      });
      window.Blogflame.applyTheme($("set-theme").value, readCustomCss());
      status("Theme imported. Preview it, then save settings into config.js.");
    }).catch(function () { status("That theme file could not be read."); });
  });

  /* Converted themes from other platforms fill the fields above. */
  document.addEventListener("blogflame-theme-imported", function (event) {
    var theme = event.detail || {};
    document.querySelectorAll("[data-css-var]").forEach(function (input) {
      input.value = (theme.custom || {})[input.getAttribute("data-css-var")] || "";
    });
    status("Converted " + (theme.label || "theme") + ". Fields above hold the values. Preview, then download config.js or save settings to GitHub.");
  });

  /* Post editor */
  $("post-date").value = today();
  $("post-title").addEventListener("input", function () {
    if (!$("post-slug").dataset.touched) $("post-slug").value = slugify(this.value);
  });
  $("post-slug").addEventListener("input", function () { this.dataset.touched = "1"; });
  function readPost() {
    var md = $("post-body").value;
    return {
      title: $("post-title").value.trim() || "Untitled post",
      slug: slugify($("post-slug").value || $("post-title").value),
      date: $("post-date").value || today(),
      time: /^\d{2}:\d{2}$/.test($("post-time").value) ? $("post-time").value : "00:00",
      author: ($("post-author").value.trim() || "warrenwoodhouse").toLowerCase(),
      excerpt: $("post-excerpt").value.trim(),
      tags: $("post-tags").value.split(",").map(function (t) { return t.trim(); }).filter(Boolean),
      words: md.split(/\s+/).filter(Boolean).length,
      markdown: md
    };
  }
  function postHtml(post) {
    var settings = readSettings();
    var body = window.BlogflameMarkdown.render(post.markdown);
    return "<!DOCTYPE html>\n<html lang=\"en-GB\">\n<head>\n<meta charset=\"utf-8\">\n" +
      "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n" +
      "<title>" + esc(post.title) + " - " + esc(settings.title) + "</title>\n" +
      "<meta name=\"description\" content=\"" + esc(post.excerpt) + "\">\n" +
      "<link rel=\"alternate\" type=\"application/rss+xml\" title=\"" + esc(settings.title) + " - RSS\" href=\"" + esc(settings.siteUrl) + "rss/index.xml\">\n" +
      "<link rel=\"icon\" href=\"../assets/favicon.ico\">\n" +
      "<link rel=\"stylesheet\" href=\"../assets/themes.css\">\n" +
      "<link rel=\"stylesheet\" href=\"../assets/style.css\">\n</head>\n<body>\n" +
      "<header class=\"site\"><div class=\"header-inner\"><a class=\"brand\" href=\"../index.html\"><img src=\"../assets/logo.png\" alt=\"BlogFlame\"></a><nav class=\"pages\" aria-label=\"Pages\"><a href=\"../index.html\">Home</a></nav></div></header>\n<main>\n<article>\n" +
      "<p class=\"meta\" data-blogflame-byline data-author=\"" + esc(post.author) + "\" data-date=\"" + esc(post.date) + "\" data-time=\"" + esc(post.time) + "\">" +
      (window.BlogflameMembers ? window.BlogflameMembers.bylineHtml(post, "../") : esc(post.date)) + "</p>\n<h1>" + esc(post.title) + "</h1>\n" + body + "\n" +
      "<div data-blogflame-share></div>\n<div data-blogflame-comments=\"" + esc(post.slug) + "\"></div>\n" +
      "</article>\n</main>\n<footer></footer>\n" +
      "<script src=\"../assets/config.js\"><\/script>\n" +
      "<script src=\"../assets/data.js\"><\/script>\n" +
      "<script src=\"../assets/members.js\"><\/script>\n" +
      "<script src=\"../assets/plugins.js\"><\/script>\n" +
      "<script src=\"../assets/widgets.js\"><\/script>\n" +
      "<script src=\"../assets/blogflame.js\"><\/script>\n" +
      "</body>\n</html>\n";
  }
  function dataEntry(post) {
    return JSON.stringify({
      title: post.title, slug: post.slug, date: post.date, time: post.time, author: post.author,
      excerpt: post.excerpt, tags: post.tags, words: post.words
    });
  }
  function rssXml(extraPost) {
    var settings = readSettings();
    var all = (window.BLOGFLAME_POSTS || []).slice();
    if (extraPost && !all.some(function (p) { return p.slug === extraPost.slug; })) all.unshift(extraPost);
    all.sort(function (a, b) { return String(b.date).localeCompare(String(a.date)); });
    var items = all.map(function (p) {
      var link = settings.siteUrl + "posts/" + p.slug + ".html";
      return "    <item>\n      <title>" + esc(p.title) + "</title>\n      <link>" + esc(link) + "</link>\n" +
        "      <guid>" + esc(link) + "</guid>\n      <pubDate>" + new Date(p.date + "T" + (/^\d{2}:\d{2}$/.test(p.time || "") ? p.time : "00:00") + ":00Z").toUTCString() + "</pubDate>\n" +
        "      <description>" + esc(p.excerpt || "") + "</description>\n    </item>";
    }).join("\n");
    return "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<rss version=\"2.0\">\n  <channel>\n" +
      "    <title>" + esc(settings.title) + "</title>\n    <link>" + esc(settings.siteUrl) + "</link>\n" +
      "    <description>" + esc(settings.description) + "</description>\n" + items + "\n  </channel>\n</rss>\n";
  }
  $("post-preview-btn").addEventListener("click", function () {
    $("post-preview").innerHTML = window.BlogflameMarkdown.render($("post-body").value);
  });

  function status(msg) { $("admin-status").textContent = msg; }

  $("download-post").addEventListener("click", function () {
    var post = readPost();
    window.BlogflameZip.download(new Blob([postHtml(post)], { type: "text/html" }), post.slug + ".html");
    status("Post file downloaded. Add this entry at the top of BLOGFLAME_POSTS in assets/data.js: " + dataEntry(post));
  });
  $("download-config").addEventListener("click", function () {
    window.BlogflameZip.download(new Blob([configFileText()], { type: "text/javascript" }), "config.js");
    status("config.js downloaded. Replace assets/config.js in the repository with it.");
  });
  $("export-zip").addEventListener("click", function () {
    var post = readPost();
    var zip = window.BlogflameZip.make([
      { name: "posts/" + post.slug + ".html", content: postHtml(post) },
      { name: "posts/" + post.slug + ".md", content: post.markdown },
      { name: "assets/config.js", content: configFileText() },
      { name: "rss/index.xml", content: rssXml(post) },
      { name: "feed.xml", content: rssXml(post) },
      { name: "DATA-ENTRY.txt", content: "Add this entry at the top of BLOGFLAME_POSTS in assets/data.js:\n\n" + dataEntry(post) + "\n" }
    ]);
    window.BlogflameZip.download(zip, "blogflame-" + post.slug + ".zip");
    status("ZIP exported with the post, its Markdown, settings, RSS. Upload keeping paths.");
  });

  /* GitHub login plus publishing */
  var token = "";
  try { token = sessionStorage.getItem("blogflame-token") || ""; } catch (e) { token = ""; }
  if (token) $("gh-token").value = token;
  function currentToken() {
    token = $("gh-token").value.trim();
    try { sessionStorage.setItem("blogflame-token", token); } catch (e) {}
    return token;
  }
  $("gh-check").addEventListener("click", function () {
    var t = currentToken();
    if (!t) return status("Paste a token first. Or use device login below.");
    status("Checking token with GitHub...");
    window.BlogflameGitHub.whoAmI(t).then(function (me) {
      status("Signed in to GitHub as " + me.login + ". Token stays in this browser session only.");
    }).catch(function (err) { status(err.message); });
  });
  $("gh-device").addEventListener("click", function () {
    var clientId = $("gh-clientid").value.trim();
    if (!clientId) return status("Device login needs an OAuth app client id in settings first. The token route needs nothing extra.");
    status("Asking GitHub for a device code...");
    window.BlogflameGitHub.deviceFlow(clientId, $("gh-proxy").value.trim(), function (start) {
      status("Open " + start.verification_uri + " then enter code " + start.user_code + ". Waiting for approval...");
    }).then(function (accessToken) {
      $("gh-token").value = accessToken;
      currentToken();
      status("Device login complete. Token held in this browser session only.");
    }).catch(function (err) {
      status("Device login did not complete: " + err.message + " Browsers often block this through CORS. Use the token route. Or add a proxy address in settings.");
    });
  });
  $("gh-publish").addEventListener("click", function () {
    var t = currentToken();
    if (!t) return status("Sign in first: paste a token. Or finish device login.");
    var settings = readSettings();
    var post = readPost();
    status("Publishing " + post.title + " to " + settings.github.owner + "/" + settings.github.repo + "...");
    window.BlogflameGitHub.publishPost(t, settings.github, post, postHtml(post), dataEntry(post), rssXml(post))
      .then(function () {
        status("Published. GitHub Pages will rebuild shortly. Post, data entry, RSS all committed.");
      })
      .catch(function (err) { status("Publishing stopped: " + err.message); });
  });
  $("gh-save-config").addEventListener("click", function () {
    var t = currentToken();
    if (!t) return status("Sign in first: paste a token. Or finish device login.");
    var settings = readSettings();
    var prefix = settings.github.pathPrefix ? settings.github.pathPrefix.replace(/\/?$/, "/") : "";
    status("Saving settings to the repository...");
    window.BlogflameGitHub.putFile(t, settings.github.owner, settings.github.repo, settings.github.branch,
      prefix + "assets/config.js", configFileText(), "BlogFlame: update settings")
      .then(function () { status("Settings saved into assets/config.js in the repository."); })
      .catch(function (err) { status("Saving stopped: " + err.message); });
  });

  /* Member editor: local list first, downloads next, GitHub last.
     GitHub Pages cannot create files on a server. Publishing uses
     the token route through the Contents API in github.js. Manual
     upload of the downloaded files works too. */
  var memberList = window.BlogflameMembers ? window.BlogflameMembers.members() : [];
  function refreshMemberSelect(selected) {
    var select = $("member-select");
    select.innerHTML = '<option value="">New member</option>' + memberList.map(function (m) {
      return '<option value="' + esc(m.username) + '"' + (m.username === selected ? " selected" : "") + ">" + esc(m.name) + " (@" + esc(m.username) + ")</option>";
    }).join("");
    $("member-usernames").innerHTML = memberList.map(function (m) {
      return '<option value="' + esc(m.username) + '"></option>';
    }).join("");
  }
  function fillMemberForm(member) {
    member = window.BlogflameMembers.normaliseMember(member || {});
    $("member-username").value = member.username;
    $("member-name").value = member.name === member.username ? "" : member.name;
    $("member-github").value = member.githubUsername;
    $("member-bio").value = member.bio;
    $("member-avatar").value = member.avatar;
    $("member-location").value = member.location;
    $("member-joined").value = member.joined;
    $("member-links").value = member.links.map(function (l) { return l.label + " | " + l.url; }).join("\n");
    previewMember();
  }
  function readMemberForm() {
    return window.BlogflameMembers.normaliseMember({
      username: $("member-username").value.trim().toLowerCase(),
      name: $("member-name").value.trim(),
      githubUsername: $("member-github").value.trim(),
      bio: $("member-bio").value.trim(),
      avatar: $("member-avatar").value.trim(),
      location: $("member-location").value.trim(),
      joined: $("member-joined").value,
      links: $("member-links").value.split("\n").map(function (line) {
        var parts = line.split("|").map(function (x) { return x.trim(); });
        return { label: parts[0] || "", url: parts[1] || "" };
      }).filter(function (l) { return l.label && l.url; })
    });
  }
  function previewMember() {
    var member = readMemberForm();
    $("member-preview").innerHTML = member.username
      ? window.BlogflameMembers.profileHtml(member, "../")
      : "<p>Fill the member fields. The profile preview appears here.</p>";
    $("member-snippet").value = member.username ? window.BlogflameMembers.memberEntrySnippet(member) : "";
    $("member-save").textContent = memberList.some(function (m) { return m.username === member.username; })
      ? "Update member in list" : "Add member to list";
    return member;
  }
  function saveMemberToList() {
    var member = previewMember();
    if (!window.BlogflameMembers.validUsername(member.username)) {
      status("Member username needs letters, numbers, hyphens only. Nothing was saved.");
      return null;
    }
    var index = -1;
    memberList.forEach(function (m, i) { if (m.username === member.username) index = i; });
    if (index === -1) memberList.push(member); else memberList[index] = member;
    refreshMemberSelect(member.username);
    previewMember();
    return member;
  }
  if (window.BlogflameMembers) {
    refreshMemberSelect(memberList.length ? memberList[0].username : "");
    if (memberList.length) fillMemberForm(memberList[0]); else previewMember();
    $("member-select").addEventListener("change", function () {
      var found = null;
      memberList.forEach(function (m) { if (m.username === this.value) found = m; }.bind(this));
      fillMemberForm(found || {});
    });
    ["member-username", "member-name", "member-github", "member-bio", "member-avatar", "member-location", "member-joined", "member-links"].forEach(function (id) {
      $(id).addEventListener("input", previewMember);
    });
    $("member-fetch-github").addEventListener("click", function () {
      var username = $("member-github").value.trim() || $("member-username").value.trim();
      status("Asking GitHub for that public profile...");
      window.BlogflameMembers.fetchGitHubProfile(username).then(function (member) {
        fillMemberForm(member);
        status("GitHub profile loaded for @" + member.username + ". Check the fields, then add the member to the list.");
      }).catch(function (err) { status(err.message); });
    });
    $("member-save").addEventListener("click", function () {
      var member = saveMemberToList();
      if (member) status("Member @" + member.username + " is in the local list. Download members.js next. Publish to GitHub instead when the token is ready.");
    });
    $("member-remove").addEventListener("click", function () {
      var username = $("member-username").value.trim().toLowerCase();
      var before = memberList.length;
      memberList = memberList.filter(function (m) { return m.username !== username; });
      refreshMemberSelect("");
      fillMemberForm({});
      status(memberList.length < before
        ? "Member @" + username + " removed from the local list. Download members.js to make it stick. Delete members/" + username + "/ in the repository too."
        : "No member with that username sits in the local list.");
    });
    $("member-download-data").addEventListener("click", function () {
      if (!saveMemberToList()) return;
      window.BlogflameMembers.buildMembersFile(memberList).then(function (text) {
        window.BlogflameMembers.downloadText(text, "members.js", "text/javascript");
        status("members.js downloaded with " + memberList.length + " member" + (memberList.length === 1 ? "" : "s") + ". Replace assets/members.js in the repository with it.");
      }).catch(function (err) { status(err.message); });
    });
    $("member-download-page").addEventListener("click", function () {
      var member = saveMemberToList();
      if (!member) return;
      window.BlogflameMembers.downloadText(window.BlogflameMembers.profilePageHtml(member), "index.html", "text/html");
      status("Profile page downloaded as index.html. Place it at members/" + member.username + "/index.html in the repository.");
    });
    $("member-download-zip").addEventListener("click", function () {
      var member = saveMemberToList();
      if (!member) return;
      window.BlogflameMembers.buildMembersFile(memberList).then(function (text) {
        var zip = window.BlogflameZip.make([
          { name: "members/" + member.username + "/index.html", content: window.BlogflameMembers.profilePageHtml(member) },
          { name: "assets/members.js", content: text },
          { name: "MEMBER-ENTRY.txt", content: "This entry already sits inside assets/members.js in this ZIP:\n\n" + window.BlogflameMembers.memberEntrySnippet(member) + "\n" }
        ]);
        window.BlogflameZip.download(zip, "blogflame-member-" + member.username + ".zip");
        status("Member ZIP downloaded. Upload keeping paths. The profile page plus updated members data travel together.");
      }).catch(function (err) { status(err.message); });
    });
    $("member-publish-github").addEventListener("click", function () {
      var member = saveMemberToList();
      if (!member) return;
      var t = currentToken();
      if (!t) return status("Sign in first: paste a token below. Download the member ZIP instead when manual upload suits better.");
      var settings = readSettings();
      var prefix = settings.github.pathPrefix ? settings.github.pathPrefix.replace(/\/?$/, "/") : "";
      status("Publishing member @" + member.username + " to " + settings.github.owner + "/" + settings.github.repo + "...");
      window.BlogflameMembers.buildMembersFile(memberList).then(function (text) {
        return window.BlogflameGitHub.putFile(t, settings.github.owner, settings.github.repo, settings.github.branch,
          prefix + "members/" + member.username + "/index.html",
          window.BlogflameMembers.profilePageHtml(member), "BlogFlame: member profile " + member.username)
          .then(function () {
            return window.BlogflameGitHub.putFile(t, settings.github.owner, settings.github.repo, settings.github.branch,
              prefix + "assets/members.js", text, "BlogFlame: update members");
          });
      }).then(function () {
        status("Member published. GitHub Pages will rebuild shortly. Profile page plus members data both committed.");
      }).catch(function (err) { status("Publishing stopped: " + err.message); });
    });
  }
})();
