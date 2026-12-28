/* Blogflame GitHub publishing.
   Honest static-site rules:
   - GitHub Pages serves files only. It cannot keep a client secret.
   - A classic OAuth web flow needs a secret, so it needs a tiny proxy.
   - The token route works today with no server at all. The token is
     typed by the owner, kept in session storage, sent only to
     api.github.com, never written into the repository.
   - Device flow is attempted when an OAuth client id is configured.
     Browsers may block it through CORS. The proxy route fixes that. */
window.BlogflameGitHub = (function () {
  var API = "https://api.github.com";
  function headers(token) {
    return {
      "Authorization": "Bearer " + token,
      "Accept": "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28"
    };
  }
  function b64encode(text) {
    var bytes = new TextEncoder().encode(text);
    var bin = "";
    bytes.forEach(function (b) { bin += String.fromCharCode(b); });
    return btoa(bin);
  }
  function b64decode(b64) {
    var bin = atob(String(b64 || "").replace(/\n/g, ""));
    var bytes = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }
  function whoAmI(token) {
    return fetch(API + "/user", { headers: headers(token) }).then(function (r) {
      if (!r.ok) throw new Error("GitHub said " + r.status + ". Check the token.");
      return r.json();
    });
  }
  function getFile(token, owner, repo, branch, path) {
    var url = API + "/repos/" + owner + "/" + repo + "/contents/" + path + "?ref=" + encodeURIComponent(branch);
    return fetch(url, { headers: headers(token) }).then(function (r) {
      if (r.status === 404) return null;
      if (!r.ok) throw new Error("Reading " + path + " failed with " + r.status + ".");
      return r.json();
    });
  }
  function putFile(token, owner, repo, branch, path, content, message) {
    return getFile(token, owner, repo, branch, path).then(function (existing) {
      var body = { message: message, content: b64encode(content), branch: branch };
      if (existing && existing.sha) body.sha = existing.sha;
      return fetch(API + "/repos/" + owner + "/" + repo + "/contents/" + path, {
        method: "PUT",
        headers: Object.assign({ "Content-Type": "application/json" }, headers(token)),
        body: JSON.stringify(body)
      }).then(function (r) {
        if (!r.ok) return r.text().then(function (t) { throw new Error("Writing " + path + " failed with " + r.status + ". " + t.slice(0, 200)); });
        return r.json();
      });
    });
  }
  /* Publish one post: the post file first, then its data entry,
     then a regenerated RSS feed. Each step is its own commit. */
  function publishPost(token, gh, post, postHtml, dataEntry, rssXml) {
    var prefix = gh.pathPrefix ? gh.pathPrefix.replace(/\/?$/, "/") : "";
    var steps = [
      putFile(token, gh.owner, gh.repo, gh.branch, prefix + "posts/" + post.slug + ".html", postHtml, "Blogflame: publish " + post.title)
    ];
    return steps[0].then(function () {
      return getFile(token, gh.owner, gh.repo, gh.branch, prefix + "assets/data.js");
    }).then(function (file) {
      if (!file) throw new Error("assets/data.js was not found in the repository.");
      var text = b64decode(file.content);
      if (text.indexOf('slug: "' + post.slug + '"') === -1) {
        text = text.replace("window.BLOGFLAME_POSTS = [", "window.BLOGFLAME_POSTS = [\n  " + dataEntry + ",");
      }
      return putFile(token, gh.owner, gh.repo, gh.branch, prefix + "assets/data.js", text, "Blogflame: list " + post.title);
    }).then(function () {
      return putFile(token, gh.owner, gh.repo, gh.branch, prefix + "rss/index.xml", rssXml, "Blogflame: refresh RSS");
    }).then(function () {
      return putFile(token, gh.owner, gh.repo, gh.branch, prefix + "feed.xml", rssXml, "Blogflame: refresh feed.xml");
    });
  }
  /* OAuth device flow attempt. Needs a registered OAuth app client id.
     GitHub may refuse browser calls here through CORS. When that
     happens, use the token route. Or point oauthProxyUrl at a tiny
     serverless proxy that forwards the two device endpoints. */
  function deviceFlow(clientId, proxyUrl, onCode) {
    var base = proxyUrl ? proxyUrl.replace(/\/?$/, "/") : "https://github.com/login/";
    return fetch(base + "device/code", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({ client_id: clientId, scope: "public_repo" })
    }).then(function (r) {
      if (!r.ok) throw new Error("Device code request failed with " + r.status + ".");
      return r.json();
    }).then(function (start) {
      onCode(start);
      var interval = (start.interval || 5) * 1000;
      return new Promise(function (resolve, reject) {
        var deadline = Date.now() + (start.expires_in || 900) * 1000;
        (function poll() {
          if (Date.now() > deadline) return reject(new Error("The device code expired. Try again."));
          fetch(base + "oauth/access_token", {
            method: "POST",
            headers: { "Content-Type": "application/json", "Accept": "application/json" },
            body: JSON.stringify({
              client_id: clientId,
              device_code: start.device_code,
              grant_type: "urn:ietf:params:oauth:grant-type:device_code"
            })
          }).then(function (r) { return r.json(); }).then(function (res) {
            if (res.access_token) return resolve(res.access_token);
            if (res.error === "slow_down") interval += 5000;
            setTimeout(poll, interval);
          }).catch(reject);
        })();
      });
    });
  }
  return { whoAmI: whoAmI, getFile: getFile, putFile: putFile, publishPost: publishPost, deviceFlow: deviceFlow };
})();
