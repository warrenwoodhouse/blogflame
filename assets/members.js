/* BlogFlame member profiles.
   Self-hosting note: edit the member list between the two data
   markers below. Each member needs a username, a display name, a
   GitHub username, a short bio, an avatar address, links. The
   rendering code underneath reads that list. It builds the members
   index, each profile page, each post byline. Nothing secret
   belongs in this file. Never put a token here. */
/* BLOGFLAME_MEMBERS_DATA_START */
window.BLOGFLAME_MEMBERS = [
  {
    "username": "warrenwoodhouse",
    "name": "Warren Woodhouse",
    "githubUsername": "warrenwoodhouse",
    "bio": "Creator of BlogFlame. Blogger, builder of small useful things, believer in static files plus honest limits.",
    "avatar": "https://github.com/warrenwoodhouse.png",
    "location": "",
    "joined": "2026-12-28",
    "links": [
      { "label": "GitHub", "url": "https://github.com/warrenwoodhouse" },
      { "label": "BlogFlame", "url": "https://warrenwoodhouse.github.io/blogflame/" },
      { "label": "YouTube", "url": "https://youtube.com/user/warrenwoodhouse" }
    ]
  }
];
/* BLOGFLAME_MEMBERS_DATA_END */

window.BlogflameMembers = (function () {
  var script = typeof document !== "undefined" ? document.currentScript : null;
  var scriptSrc = script ? script.src : "";
  var base = scriptSrc.replace(/assets\/members\.js.*$/, "");
  var config = window.BLOGFLAME_CONFIG || {};

  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function safeUrl(url) {
    var value = String(url || "").trim();
    if (/^(https?:|mailto:)/i.test(value)) return value;
    return "";
  }
  function validUsername(username) {
    return /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(String(username || ""));
  }
  function defaultAuthor() {
    return String(config.defaultAuthor || "warrenwoodhouse").toLowerCase();
  }
  function members() {
    return (window.BLOGFLAME_MEMBERS || []).map(normaliseMember).filter(function (m) { return m.username; });
  }
  function normaliseMember(raw) {
    raw = raw || {};
    var githubUsername = String(raw.githubUsername || raw.github || raw.username || "").trim();
    var username = String(raw.username || githubUsername).trim().toLowerCase();
    var links = (raw.links || []).map(function (link) {
      if (typeof link === "string") return { label: link, url: safeUrl(link) };
      return { label: String((link && link.label) || (link && link.url) || "").trim(), url: safeUrl(link && link.url) };
    }).filter(function (link) { return link.label && link.url; });
    return {
      username: username,
      name: String(raw.name || username).trim() || username,
      githubUsername: githubUsername,
      bio: String(raw.bio || "").trim(),
      avatar: safeUrl(raw.avatar) || (githubUsername ? "https://github.com/" + encodeURIComponent(githubUsername) + ".png" : ""),
      location: String(raw.location || "").trim(),
      joined: String(raw.joined || "").trim(),
      links: links
    };
  }
  function find(username) {
    var wanted = String(username || "").trim().toLowerCase();
    var found = null;
    members().forEach(function (m) { if (m.username === wanted) found = m; });
    return found;
  }
  function postsByAuthor(username) {
    var wanted = String(username || "").trim().toLowerCase();
    return (window.BLOGFLAME_POSTS || []).filter(function (p) {
      return String(p.author || defaultAuthor()).toLowerCase() === wanted;
    }).slice().sort(function (a, b) {
      return String(b.date + "T" + (b.time || "00:00")).localeCompare(String(a.date + "T" + (a.time || "00:00")));
    });
  }
  function postTime(post) {
    return /^\d{2}:\d{2}$/.test(String((post && post.time) || "")) ? post.time : "00:00";
  }
  function prettyDateTime(date, time) {
    var d = new Date(String(date || "") + "T" + time + ":00Z");
    if (isNaN(d)) return String(date || "") + " at " + time + " UTC";
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }) + " at " + time + " UTC";
  }
  function bylineHtml(post, baseOverride) {
    post = post || {};
    var username = String(post.author || defaultAuthor()).toLowerCase();
    var member = find(username);
    var name = member ? member.name : username;
    var root = typeof baseOverride === "string" ? baseOverride : base;
    var time = postTime(post);
    var datetime = String(post.date || "") + "T" + time + ":00Z";
    return 'Posted By <a href="' + esc(root + "members/" + encodeURIComponent(username) + "/") + '">' + esc(name) + "</a> \u00b7 " +
      '<time datetime="' + esc(datetime) + '">' + esc(prettyDateTime(post.date, time)) + "</time>";
  }
  function linksHtml(member) {
    if (!member.links.length) return "";
    return '<ul class="member-links">' + member.links.map(function (link) {
      return '<li><a target="_blank" rel="noopener" href="' + esc(link.url) + '">' + esc(link.label) + "</a></li>";
    }).join("") + "</ul>";
  }
  function memberCardHtml(member, baseOverride) {
    var root = typeof baseOverride === "string" ? baseOverride : base;
    var count = postsByAuthor(member.username).length;
    return '<article class="card member-card">' +
      (member.avatar ? '<img class="member-avatar" src="' + esc(member.avatar) + '" alt="Avatar for ' + esc(member.name) + '" loading="lazy">' : "") +
      '<h2><a href="' + esc(root + "members/" + encodeURIComponent(member.username) + "/") + '">' + esc(member.name) + "</a></h2>" +
      '<p class="meta">@' + esc(member.username) + (member.githubUsername ? " \u00b7 GitHub: " + esc(member.githubUsername) : "") + "</p>" +
      (member.bio ? "<p>" + esc(member.bio) + "</p>" : "") +
      '<p class="meta">' + count + (count === 1 ? " post" : " posts") + " on this blog</p>" +
      '<p><a class="button" href="' + esc(root + "members/" + encodeURIComponent(member.username) + "/") + '">View profile</a></p></article>';
  }
  function membersIndexHtml(baseOverride) {
    var list = members();
    if (!list.length) return '<div class="notice"><p>No members yet. Add the first member in the admin page. Editing assets/members.js by hand works too.</p></div>';
    return '<div class="cards member-grid">' + list.map(function (m) { return memberCardHtml(m, baseOverride); }).join("") + "</div>";
  }
  function profileHtml(member, baseOverride) {
    member = normaliseMember(member);
    var root = typeof baseOverride === "string" ? baseOverride : base;
    var posts = postsByAuthor(member.username);
    var facts = [];
    if (member.githubUsername) facts.push("GitHub: " + member.githubUsername);
    if (member.location) facts.push(member.location);
    if (member.joined) facts.push("Member since " + prettyDateTime(member.joined, "00:00").replace(" at 00:00 UTC", ""));
    var postList = posts.length ? '<div class="cards">' + posts.map(function (p) {
      return '<article class="card"><p class="meta">' + bylineHtml(p, root) + "</p><h3>" + esc(p.title) + "</h3><p>" + esc(p.excerpt || "") + "</p>" +
        '<p><a class="button" href="' + esc(root + "posts/" + encodeURIComponent(p.slug) + ".html") + '">Read</a></p></article>';
    }).join("") + "</div>"
      : '<div class="notice"><p>No posts by this member yet.</p></div>';
    return '<section class="member-profile">' +
      (member.avatar ? '<img class="member-avatar member-avatar-large" src="' + esc(member.avatar) + '" alt="Avatar for ' + esc(member.name) + '">' : "") +
      '<p class="kicker">Member profile</p><h1>' + esc(member.name) + "</h1>" +
      '<p class="meta">@' + esc(member.username) + (facts.length ? " \u00b7 " + esc(facts.join(" \u00b7 ")) : "") + "</p>" +
      (member.bio ? '<p class="lede">' + esc(member.bio) + "</p>" : "") +
      linksHtml(member) +
      "<h2>Posts by " + esc(member.name) + "</h2>" + postList + "</section>";
  }
  function profilePageHtml(member) {
    member = normaliseMember(member);
    var blogTitle = config.title || "BlogFlame";
    var siteUrl = config.siteUrl || "";
    return "<!DOCTYPE html>\n<html lang=\"en-GB\">\n<head>\n<meta charset=\"utf-8\">\n" +
      "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n" +
      "<title>" + esc(member.name) + " - Members - " + esc(blogTitle) + "</title>\n" +
      "<meta name=\"description\" content=\"" + esc(member.bio || ("Member profile for " + member.name + ".")) + "\">\n" +
      (siteUrl ? "<link rel=\"alternate\" type=\"application/rss+xml\" title=\"" + esc(blogTitle) + " - RSS\" href=\"" + esc(siteUrl) + "rss/index.xml\">\n" : "") +
      "<link rel=\"icon\" href=\"../../assets/favicon.ico\">\n" +
      "<link rel=\"manifest\" href=\"../../manifest.webmanifest\">\n" +
      "<link rel=\"stylesheet\" href=\"../../assets/themes.css\">\n" +
      "<link rel=\"stylesheet\" href=\"../../assets/style.css\">\n</head>\n<body>\n" +
      "<header class=\"site\"><div class=\"header-inner\"><a class=\"brand\" href=\"../../index.html\"><img src=\"../../assets/logo.png\" alt=\"BlogFlame\"></a><nav class=\"pages\" aria-label=\"Pages\"><a href=\"../../index.html\">Home</a></nav></div></header>\n<main>\n" +
      "<div data-blogflame-member-profile=\"" + esc(member.username) + "\">\n" +
      profileHtml(member, "../../") + "\n</div>\n" +
      "<p><a href=\"../\">All members</a></p>\n</main>\n<footer></footer>\n" +
      "<script src=\"../../assets/config.js\"><\/script>\n" +
      "<script src=\"../../assets/data.js\"><\/script>\n" +
      "<script src=\"../../assets/members.js\"><\/script>\n" +
      "<script src=\"../../assets/plugins.js\"><\/script>\n" +
      "<script src=\"../../assets/widgets.js\"><\/script>\n" +
      "<script src=\"../../assets/blogflame.js\"><\/script>\n" +
      "</body>\n</html>\n";
  }
  function memberEntrySnippet(member) {
    return JSON.stringify(normaliseMember(member), null, 2);
  }
  function replaceMembersData(source, list) {
    var data = "window.BLOGFLAME_MEMBERS = " + JSON.stringify((list || []).map(normaliseMember), null, 2) + ";";
    var pattern = /\/\* BLOGFLAME_MEMBERS_DATA_START \*\/[\s\S]*?\/\* BLOGFLAME_MEMBERS_DATA_END \*\//;
    if (!pattern.test(source)) throw new Error("The members data markers were not found in assets/members.js. Nothing was changed.");
    return source.replace(pattern, "/* BLOGFLAME_MEMBERS_DATA_START */\n" + data + "\n/* BLOGFLAME_MEMBERS_DATA_END */");
  }
  function buildMembersFile(list) {
    if (!scriptSrc || typeof fetch !== "function") {
      return Promise.reject(new Error("This browser could not read assets/members.js. Edit that file by hand instead."));
    }
    return fetch(scriptSrc, { cache: "no-store" }).then(function (r) {
      if (!r.ok) throw new Error("Reading assets/members.js failed with " + r.status + ".");
      return r.text();
    }).then(function (source) { return replaceMembersData(source, list); });
  }
  function memberFromGitHub(profile) {
    var login = String((profile && profile.login) || "").trim();
    var links = [];
    if (login) links.push({ label: "GitHub", url: "https://github.com/" + login });
    var blog = String((profile && profile.blog) || "").trim();
    if (blog) {
      if (!/^https?:\/\//i.test(blog)) blog = "https://" + blog;
      if (safeUrl(blog)) links.push({ label: "Website", url: blog });
    }
    if (profile && profile.twitter_username) {
      links.push({ label: "X", url: "https://x.com/" + String(profile.twitter_username).replace(/^@/, "") });
    }
    return normaliseMember({
      username: login.toLowerCase(),
      name: (profile && profile.name) || login,
      githubUsername: login,
      bio: (profile && profile.bio) || "",
      avatar: (profile && profile.avatar_url) || ("https://github.com/" + login + ".png"),
      location: (profile && profile.location) || "",
      joined: profile && profile.created_at ? String(profile.created_at).slice(0, 10) : "",
      links: links
    });
  }
  function fetchGitHubProfile(username) {
    var wanted = String(username || "").trim().replace(/^@/, "");
    if (!validUsername(wanted)) {
      return Promise.reject(new Error("That GitHub username does not look right. Letters, numbers, hyphens only."));
    }
    return fetch("https://api.github.com/users/" + encodeURIComponent(wanted), {
      headers: { "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }
    }).then(function (r) {
      if (r.status === 404) throw new Error("GitHub has no public user with that username.");
      if (r.status === 403) throw new Error("GitHub rate limit reached for this browser. Wait a while, then try again.");
      if (!r.ok) throw new Error("GitHub said " + r.status + ". Try again shortly.");
      return r.json();
    }).then(memberFromGitHub);
  }
  function downloadText(text, filename, type) {
    var blob = new Blob([text], { type: type || "text/plain" });
    if (window.BlogflameZip && window.BlogflameZip.download) return window.BlogflameZip.download(blob, filename);
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 400);
  }

  /* Page rendering. Static seed content stays put when a member is
     missing from the data file, so a downloaded profile page still
     reads well before its data entry is published. */
  function renderMembersIndex() {
    document.querySelectorAll("[data-blogflame-members]").forEach(function (host) {
      host.innerHTML = membersIndexHtml();
    });
  }
  function profileUsernameFromPath() {
    var match = location.pathname.match(/\/members\/([^/]+)\/?(?:index\.html)?$/);
    return match ? decodeURIComponent(match[1]).toLowerCase() : "";
  }
  function renderProfile() {
    document.querySelectorAll("[data-blogflame-member-profile]").forEach(function (host) {
      var username = profileUsernameFromPath() || String(host.getAttribute("data-blogflame-member-profile") || "").toLowerCase();
      var member = find(username);
      if (member) host.innerHTML = profileHtml(member);
      else if (!host.textContent.trim()) {
        host.innerHTML = '<div class="notice"><p>This member profile has not been published yet. The blog owner adds members through the admin page. Editing assets/members.js by hand works too.</p><p><a href="' + esc(base + "members/") + '">All members</a></p></div>';
      }
    });
  }
  function renderBylines() {
    document.querySelectorAll("[data-blogflame-byline]").forEach(function (host) {
      host.innerHTML = bylineHtml({
        author: host.getAttribute("data-author") || defaultAuthor(),
        date: host.getAttribute("data-date") || "",
        time: host.getAttribute("data-time") || "00:00"
      });
    });
  }
  function renderJoin() {
    document.querySelectorAll("[data-blogflame-member-join]").forEach(function (host) {
      host.innerHTML =
        '<label class="field"><span>GitHub username</span><input type="text" data-member-github-username placeholder="your-github-username" autocomplete="username"></label>' +
        '<div class="row"><button type="button" class="button" data-member-fetch>Fetch my GitHub profile</button></div>' +
        '<p class="notice" data-member-join-status role="status">Your public GitHub name, bio, avatar, links fill a profile preview. Nothing is published from this page by itself.</p>' +
        '<div data-member-preview></div>' +
        '<label class="field"><span>Members data entry. Paste this into the member list in assets/members.js.</span>' +
        '<textarea data-member-snippet readonly placeholder="Fetch a GitHub profile first. The data entry appears here."></textarea></label>' +
        '<div class="row">' +
        '<button type="button" class="button ghost" data-member-copy disabled>Copy data entry</button>' +
        '<button type="button" class="button ghost" data-member-download-page disabled>Download profile page</button>' +
        '<button type="button" class="button" data-member-download-zip disabled>Download profile ZIP</button>' +
        "</div>";
      var current = null;
      var status = host.querySelector("[data-member-join-status]");
      var preview = host.querySelector("[data-member-preview]");
      var snippet = host.querySelector("[data-member-snippet]");
      var buttons = host.querySelectorAll("[data-member-copy], [data-member-download-page], [data-member-download-zip]");
      host.querySelector("[data-member-fetch]").addEventListener("click", function () {
        var username = host.querySelector("[data-member-github-username]").value;
        status.textContent = "Asking GitHub for that public profile...";
        fetchGitHubProfile(username).then(function (member) {
          current = member;
          preview.innerHTML = profileHtml(member);
          snippet.value = memberEntrySnippet(member);
          buttons.forEach(function (b) { b.disabled = false; });
          status.textContent = "Preview ready for @" + member.username + ". Download the ZIP, upload keeping paths, paste the data entry into assets/members.js. Publishing through the admin token route works too.";
        }).catch(function (err) { status.textContent = err.message; });
      });
      host.querySelector("[data-member-copy]").addEventListener("click", function () {
        snippet.select();
        var done = function () { status.textContent = "Data entry copied. Paste it into the member list in assets/members.js."; };
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(snippet.value).then(done, done);
        else { try { document.execCommand("copy"); } catch (e) {} done(); }
      });
      host.querySelector("[data-member-download-page]").addEventListener("click", function () {
        if (!current) return;
        downloadText(profilePageHtml(current), "index.html", "text/html");
        status.textContent = "Profile page downloaded as index.html. Place it at members/" + current.username + "/index.html in the repository.";
      });
      host.querySelector("[data-member-download-zip]").addEventListener("click", function () {
        if (!current) return;
        if (!window.BlogflameZip) { status.textContent = "ZIP export is unavailable on this page. Download the profile page instead."; return; }
        var zip = window.BlogflameZip.make([
          { name: "members/" + current.username + "/index.html", content: profilePageHtml(current) },
          { name: "MEMBER-ENTRY.txt", content: "Paste this entry into the member list in assets/members.js:\n\n" + memberEntrySnippet(current) + "\n" }
        ]);
        window.BlogflameZip.download(zip, "blogflame-member-" + current.username + ".zip");
        status.textContent = "ZIP downloaded. Upload keeping paths. Paste the data entry into assets/members.js.";
      });
    });
  }

  if (typeof document !== "undefined") {
    renderMembersIndex();
    renderProfile();
    renderBylines();
    renderJoin();
  }

  return {
    base: base,
    members: members,
    find: find,
    normaliseMember: normaliseMember,
    validUsername: validUsername,
    defaultAuthor: defaultAuthor,
    postsByAuthor: postsByAuthor,
    bylineHtml: bylineHtml,
    memberCardHtml: memberCardHtml,
    membersIndexHtml: membersIndexHtml,
    profileHtml: profileHtml,
    profilePageHtml: profilePageHtml,
    memberEntrySnippet: memberEntrySnippet,
    replaceMembersData: replaceMembersData,
    buildMembersFile: buildMembersFile,
    memberFromGitHub: memberFromGitHub,
    fetchGitHubProfile: fetchGitHubProfile,
    downloadText: downloadText,
    escape: esc
  };
})();
