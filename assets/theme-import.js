/* Blogflame theme importer.
   Converts visual theme variables from WordPress, Blogger, TypePad,
   Tumblr, GitHub Pages themes, Jekyll themes into Blogflame theme
   JSON. Colours, fonts, layout variables travel. Template logic
   stays behind, honestly: PHP, Liquid, Blogger XML widgets, Tumblr
   blocks cannot run on Blogflame. Respect the original theme licence
   before sharing a converted theme. */
(function (root) {
  "use strict";

  var NAMED = { black:"#000000", white:"#ffffff", red:"#ff0000", green:"#008000",
    blue:"#0000ff", yellow:"#ffff00", orange:"#ffa500", purple:"#800080",
    pink:"#ffc0cb", brown:"#a52a2a", gray:"#808080", grey:"#808080",
    silver:"#c0c0c0", gold:"#ffd700", teal:"#008080", navy:"#000080",
    maroon:"#800000", olive:"#808000", lime:"#00ff00", aqua:"#00ffff",
    fuchsia:"#ff00ff", coral:"#ff7f50", crimson:"#dc143c", indigo:"#4b0082",
    ivory:"#fffff0", beige:"#f5f5dc", salmon:"#fa8072", khaki:"#f0e68c",
    lavender:"#e6e6fa", turquoise:"#40e0d0", violet:"#ee82ee", tan:"#d2b48c",
    skyblue:"#87ceeb", seagreen:"#2e8b57", slategray:"#708090", slategrey:"#708090",
    darkslategray:"#2f4f4f", darkslategrey:"#2f4f4f", rebeccapurple:"#663399",
    transparent:null };

  function clamp(n, lo, hi) { return Math.max(lo, Math.min(hi, n)); }

  function parseColour(value) {
    if (!value) return null;
    var v = String(value).trim().toLowerCase().replace(/!important$/, "").trim();
    if (Object.prototype.hasOwnProperty.call(NAMED, v)) return NAMED[v];
    var m = v.match(/#([0-9a-f]{3,8})\b/);
    if (m) {
      var h = m[1];
      if (h.length === 3 || h.length === 4) h = h.split("").map(function (c) { return c + c; }).join("");
      if (h.length === 8) h = h.slice(0, 6);
      if (h.length === 6) return "#" + h;
      return null;
    }
    m = v.match(/rgba?\(\s*(\d{1,3})[\s,]+(\d{1,3})[\s,]+(\d{1,3})/);
    if (m) return rgbToHex(+m[1], +m[2], +m[3]);
    m = v.match(/hsla?\(\s*([\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%/);
    if (m) return hslToHex(+m[1], +m[2] / 100, +m[3] / 100);
    var words = v.split(/[\s,]+/);
    for (var i = 0; i < words.length; i++) {
      if (Object.prototype.hasOwnProperty.call(NAMED, words[i]) && NAMED[words[i]]) return NAMED[words[i]];
    }
    return null;
  }
  function rgbToHex(r, g, b) {
    return "#" + [r, g, b].map(function (n) {
      return clamp(Math.round(n), 0, 255).toString(16).padStart(2, "0");
    }).join("");
  }
  function hslToHex(h, s, l) {
    h = ((h % 360) + 360) % 360 / 360;
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s;
    var p = 2 * l - q;
    function f(t) {
      if (t < 0) t += 1;
      if (t > 1) t -= 1;
      if (t < 1 / 6) return p + (q - p) * 6 * t;
      if (t < 1 / 2) return q;
      if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
      return p;
    }
    return rgbToHex(f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255);
  }
  function hexRgb(hex) {
    return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
  }
  function mix(a, b, t) {
    var x = hexRgb(a), y = hexRgb(b);
    return rgbToHex(x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + (y[2] - x[2]) * t);
  }
  function luminance(hex) {
    var c = hexRgb(hex).map(function (n) {
      n = n / 255;
      return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function contrast(a, b) {
    var x = luminance(a), y = luminance(b);
    return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
  }
  function rgba(hex, alpha) {
    var c = hexRgb(hex);
    return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + alpha + ")";
  }
  function normKey(k) { return String(k || "").toLowerCase().replace(/[^a-z0-9]/g, ""); }
  function cleanFont(value) {
    if (!value) return null;
    var v = String(value).replace(/\{[^}]*\}/g, "").replace(/\$[\w-]+/g, "")
      .replace(/!default|!important/g, "").trim().replace(/;$/, "");
    v = v.split("\n")[0].trim();
    if (!v || v.length > 140) return null;
    if (!/^[\w\s,'"-]+$/.test(v)) return null;
    if (/^(inherit|initial|unset|normal)$/i.test(v)) return null;
    return v;
  }
  function slugify(s) {
    return String(s || "imported-theme").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "imported-theme";
  }

  var PLATFORMS = {
    wordpress: { label: "WordPress", logic: "PHP templates, widget areas, Customizer settings cannot run here." },
    blogger: { label: "Blogger", logic: "Blogger XML widgets, section layout, data tags cannot run here." },
    typepad: { label: "TypePad", logic: "TypePad template tags, module layout cannot run here." },
    tumblr: { label: "Tumblr", logic: "Tumblr blocks, post-type templates cannot run here." },
    "github-pages": { label: "GitHub Pages theme", logic: "Theme layouts, includes, Sass build steps cannot run here." },
    jekyll: { label: "Jekyll theme", logic: "Liquid layouts, includes, Sass build steps cannot run here." },
    generic: { label: "Generic CSS", logic: "Only visual variables were read. Template logic was not imported." }
  };

  function detectPlatform(text, filename) {
    var t = text || "";
    var f = String(filename || "").toLowerCase();
    if (/theme\s*name\s*:/i.test(t) && /(template\s*:|wordpress|wp-)/i.test(t)) return "wordpress";
    if (/"\$schema"\s*:\s*"[^"]*wordpress/i.test(t) || /wp--preset/i.test(t)) return "wordpress";
    if (f === "theme.json" && /"settings"\s*:/.test(t)) return "wordpress";
    if (/<b:skin|<b:template|<Variable\s|blogger\.com|www\.blogger/i.test(t)) return "blogger";
    if (/\{block:(Posts|Text|Photo|Link|Quote|Chat|Audio|Video|Answer)\}|\{color:|\{font:|\{Title\}|tumblr\.com/i.test(t)) return "tumblr";
    if (/typepad|<\$(MT|TypePad)[A-Za-z]+|mt-(entry|archive|module)/i.test(t)) return "typepad";
    if (f === "_config.yml" || f === "_config.yaml" || /^\s*(theme|remote_theme|minima|jekyll)\s*:/im.test(t)) return "jekyll";
    if (/\{%\s*(include|layout|for post in site\.posts)|\{\{\s*site\./.test(t)) return "jekyll";
    if (/github pages|pages-themes|jekyll-theme-(cayman|slate|architect|merlot|minimal|modernist|tactile|time-machine|hacker|leap-day|midnight|dinky)|\.page-header/i.test(t)) return "github-pages";
    if (/\.scss$/.test(f) || /\$[\w-]+\s*:/.test(t)) return "jekyll";
    if (/style\.css$/.test(f)) return "wordpress";
    return "generic";
  }

  function headerField(text, names) {
    for (var i = 0; i < names.length; i++) {
      var re = new RegExp("^\\s*\\*?\\s*" + names[i] + "\\s*:\\s*(.+)$", "im");
      var m = text.match(re);
      if (m) return m[1].trim().replace(/\*\/$/, "").trim();
    }
    return "";
  }

  function collect(text, filename) {
    var named = {};      /* normalised name -> hex */
    var namedFont = {};  /* normalised name -> font stack */
    var selector = {};   /* role -> {bg, text, font, width, radius} */
    var meta = { name: "", author: "", licence: "", version: "" };
    var notes = [];

    meta.name = headerField(text, ["Theme Name", "Name", "Title"]);
    meta.author = headerField(text, ["Author"]);
    meta.licence = headerField(text, ["License", "Licence", "SPDX-License-Identifier"]);
    meta.version = headerField(text, ["Version"]);

    var titleTag = text.match(/<title>([^<{]+)<\/title>/i);
    if (!meta.name && titleTag && !/^\{/.test(titleTag[1].trim())) meta.name = titleTag[1].trim();
    var yamlTitle = text.match(/^\s*title\s*:\s*["']?([^"'\n#]+)/im);
    if (!meta.name && yamlTitle) meta.name = yamlTitle[1].trim();
    var yamlTheme = text.match(/^\s*(?:theme|remote_theme)\s*:\s*["']?([^"'\n#]+)/im);
    if (yamlTheme) { notes.push("Theme named in config: " + yamlTheme[1].trim() + "."); if (!meta.name) meta.name = yamlTheme[1].trim(); }
    var skin = text.match(/skin\s*:\s*["']?([\w-]+)/i);
    if (skin) notes.push("Minima skin named in config: " + skin[1] + ". Skin colours need the theme Sass file for exact values.");
    if (!meta.licence) {
      var lic = text.match(/\b(GPL(?:v?\d(?:\.\d)?)?(?:\s*or later)?|MIT License|Apache(?: License)? 2\.0|BSD[-\w ]*|CC BY[-\w ]*)\b/i);
      if (lic) meta.licence = lic[1].trim();
    }

    function putNamed(key, value) {
      var hex = parseColour(value);
      if (hex && !named[normKey(key)]) named[normKey(key)] = hex;
    }
    function putFont(key, value) {
      var font = cleanFont(value);
      if (font && !namedFont[normKey(key)]) namedFont[normKey(key)] = font;
    }

    var m;
    /* CSS custom properties */
    var reVar = /--([\w-]+)\s*:\s*([^;{}]+);/g;
    while ((m = reVar.exec(text))) {
      if (/font/i.test(m[1])) putFont(m[1], m[2]); else putNamed(m[1], m[2]);
    }
    /* SCSS variables */
    var reScss = /\$([\w-]+)\s*:\s*([^;{}]+);/g;
    while ((m = reScss.exec(text))) {
      if (/font/i.test(m[1])) putFont(m[1], m[2]); else putNamed(m[1], m[2]);
    }
    /* Blogger variables */
    var reBlogger = /<Variable\s+([^>]+)>/gi;
    while ((m = reBlogger.exec(text))) {
      var attrs = m[1];
      var nm = (attrs.match(/name\s*=\s*"([^"]+)"/i) || [])[1];
      var def = (attrs.match(/(?:default|value)\s*=\s*"([^"]+)"/i) || [])[1];
      var type = (attrs.match(/type\s*=\s*"([^"]+)"/i) || [])[1] || "";
      if (!nm || !def) continue;
      if (/font/i.test(type) || /font/i.test(nm)) putFont(nm, def);
      else putNamed(nm, def);
    }
    /* Tumblr appearance options */
    var reTumblr = /<meta\s+name\s*=\s*"(color|font|text|image):([^"]+)"\s+content\s*=\s*"([^"]*)"/gi;
    while ((m = reTumblr.exec(text))) {
      if (m[1].toLowerCase() === "color") putNamed(m[2], m[3]);
      if (m[1].toLowerCase() === "font") putFont(m[2], m[3]);
    }
    /* theme-color meta */
    var themeColour = text.match(/<meta\s+name\s*=\s*"theme-color"\s+content\s*=\s*"([^"]+)"/i);
    if (themeColour) putNamed("accent", themeColour[1]);

    /* WordPress theme.json */
    var trimmed = text.trim();
    if (trimmed.charAt(0) === "{" ) {
      try {
        var json = JSON.parse(trimmed);
        var palette = (((json.settings || {}).color || {}).palette) || [];
        palette.forEach(function (entry) { if (entry && entry.slug) putNamed(entry.slug, entry.color); });
        var families = (((json.settings || {}).typography || {}).fontFamilies) || [];
        families.forEach(function (entry) { if (entry && entry.slug) putFont(entry.slug, entry.fontFamily); });
        var styles = json.styles || {};
        if (styles.color) { putNamed("background", styles.color.background); putNamed("text", styles.color.text); }
        if (styles.typography) putFont("body", styles.typography.fontFamily);
        var elements = styles.elements || {};
        if (elements.link && elements.link.color) putNamed("link", elements.link.color.text);
        if (elements.button && elements.button.color) {
          putNamed("buttonbackground", elements.button.color.background);
          putNamed("buttontext", elements.button.color.text);
        }
        if (elements.heading && elements.heading.color) putNamed("heading", elements.heading.color.text);
        var layout = (json.settings || {}).layout || {};
        if (layout.contentSize) selector.width = layout.contentSize;
        if (json.title && !meta.name) meta.name = json.title;
        notes.push("Read as WordPress theme.json settings.");
      } catch (e) { /* not JSON after all */ }
    }

    /* YAML colour keys */
    var reYaml = /^\s*([\w-]*?(?:colou?r|background|accent|primary|text|link)[\w-]*)\s*:\s*["']?(#[0-9a-f]{3,8}|[a-z]+)["']?\s*$/gim;
    while ((m = reYaml.exec(text))) putNamed(m[1], m[2]);

    /* Selector rules from CSS, SCSS, style blocks */
    var css = text.replace(/\/\*[\s\S]*?\*\//g, " ");
    var styleBlocks = [];
    var reStyle = /<style[^>]*>([\s\S]*?)<\/style>/gi;
    while ((m = reStyle.exec(css))) styleBlocks.push(m[1]);
    var cssText = styleBlocks.length ? styleBlocks.join("\n") : css;
    cssText = cssText.replace(/\{[a-z]+:[^}]*\}/gi, " "); /* Tumblr placeholders */
    var reRule = /([^{}]+)\{([^{}]*)\}/g;
    function decls(body) {
      var out = {};
      body.split(";").forEach(function (part) {
        var bits = part.split(":");
        if (bits.length >= 2) out[bits[0].trim().toLowerCase()] = bits.slice(1).join(":").trim();
      });
      return out;
    }
    function roleFor(sel) {
      var s = sel.toLowerCase();
      if (/(^|,|\s)(body|html)([\s,:.#\[]|$)/.test(s) || /#wrapper|\.wrapper|#container|\.site\b/.test(s)) return "body";
      if (/\.page-header|header|#header|\.site-header|\.masthead/.test(s)) return "header";
      if (/\.button|button|input\[type=.?submit|btn/.test(s)) return "button";
      if (/\.card|\.post\b|\.entry\b|article|\.module\b|#content|\.content\b|main\b/.test(s)) return "panel";
      if (/(^|,|\s)a([\s,:.#\[]|$)/.test(s)) return "link";
      if (/(^|,|\s)h[12]([\s,:.#\[]|$)/.test(s)) return "heading";
      return "";
    }
    while ((m = reRule.exec(cssText))) {
      var role = roleFor(m[1]);
      if (!role) continue;
      var d = decls(m[2]);
      var slot = selector[role] || (selector[role] = {});
      var bg = parseColour(d["background-color"] || d.background);
      var fg = parseColour(d.color);
      if (bg && !slot.bg) slot.bg = bg;
      if (fg && !slot.text) slot.text = fg;
      var font = cleanFont(d["font-family"]);
      if (font && !slot.font) slot.font = font;
      if (d["max-width"] && !slot.width) slot.width = d["max-width"];
      if (d["border-radius"] && !slot.radius) slot.radius = d["border-radius"];
      if (d["font-size"] && !slot.fontSize) slot.fontSize = d["font-size"];
    }
    /* Google Fonts family names */
    var gf = text.match(/fonts\.googleapis\.com\/css2?\?family=([^"'&]+)/i);
    if (gf && !Object.keys(namedFont).length) {
      putFont("body", decodeURIComponent(gf[1]).replace(/\+/g, " ").split(":")[0] + ", sans-serif");
      notes.push("Font name read from a Google Fonts link. The font file itself was not imported.");
    }
    return { named: named, namedFont: namedFont, selector: selector, meta: meta, notes: notes };
  }

  function pick(named, keys) {
    for (var i = 0; i < keys.length; i++) {
      if (named[normKey(keys[i])]) return named[normKey(keys[i])];
    }
    return null;
  }
  function pickFont(namedFont, keys) {
    for (var i = 0; i < keys.length; i++) {
      if (namedFont[normKey(keys[i])]) return namedFont[normKey(keys[i])];
    }
    var all = Object.keys(namedFont);
    return all.length ? namedFont[all[0]] : null;
  }
  function pxValue(value, lo, hi) {
    if (!value) return null;
    var m = String(value).match(/([\d.]+)\s*(px|rem|em)/);
    if (!m) return null;
    var n = parseFloat(m[1]);
    if (m[2] !== "px") n = n * 16;
    return Math.round(clamp(n, lo, hi)) + "px";
  }

  function convert(text, options) {
    options = options || {};
    var filename = options.filename || "";
    var platform = options.platform && options.platform !== "auto"
      ? options.platform : detectPlatform(text, filename);
    var found = collect(String(text || ""), filename);
    var named = found.named, sel = found.selector;
    var body = sel.body || {}, panel = sel.panel || {}, header = sel.header || {};
    var button = sel.button || {}, link = sel.link || {}, heading = sel.heading || {};
    var notes = found.notes.slice();
    var warnings = [];

    var bg = pick(named, ["background", "bodybackground", "bg", "base", "canvas", "pagebackground", "backgroundcolor", "colorbackground", "bodybg"]) || body.bg || null;
    var text = pick(named, ["text", "bodytext", "foreground", "textcolor", "bodycolor", "maintext", "color"]) || body.text || null;
    var panelBg = pick(named, ["panel", "card", "surface", "postbackground", "contentbackground", "containerbackground", "sidebarbackground", "wrapperbackground"]) || panel.bg || header.bg || null;
    var accent = pick(named, ["accent", "primary", "link", "linkcolor", "brand", "highlight", "themecolor", "accentcolor", "primarycolor"]) || link.text || button.bg || null;
    var accent2 = pick(named, ["accent2", "secondary", "heading", "headings", "titlecolor", "secondarycolor"]) || heading.text || null;
    var muted = pick(named, ["muted", "secondarytext", "meta", "subtle", "gray", "grey", "descriptioncolor"]) || null;
    var buttonBg = pick(named, ["buttonbackground", "button", "btn", "buttonbg"]) || button.bg || null;
    var buttonText = pick(named, ["buttontext", "buttoncolor", "btntext"]) || button.text || null;
    var font = pickFont(found.namedFont, ["body", "bodyfont", "font", "basefont", "mainfont", "textfont", "fontfamily"]) || body.font || null;

    if (!bg && !text && !accent) {
      warnings.push("No colours were found in that file. Paste a stylesheet, theme.json, Blogger XML, Tumblr theme HTML, Jekyll config plus Sass, TypePad CSS export.");
    }
    if (!bg) { bg = text && luminance(text) > 0.5 ? "#14100c" : "#f7f2e9"; notes.push("Background was not stated, so a neutral ground was chosen."); }
    if (!text) { text = luminance(bg) > 0.35 ? "#26201a" : "#f4efe6"; notes.push("Text colour was not stated, so a readable partner was chosen."); }
    if (!accent) { accent = mix(bg, text, 0.55); notes.push("Accent was not stated, so a mid tone was derived."); }
    if (!panelBg) panelBg = mix(bg, text, 0.08);
    if (!accent2) accent2 = mix(accent, text, 0.35);
    if (!muted) muted = mix(text, bg, 0.38);
    if (!buttonBg) buttonBg = accent;
    if (!buttonText) buttonText = contrast(buttonBg, "#ffffff") >= contrast(buttonBg, "#14100c") ? "#ffffff" : "#14100c";
    if (contrast(text, bg) < 3) warnings.push("Text against background looks low contrast in the source. Check readability after preview, then tweak custom colours in admin.");
    if (!font) notes.push("No font stack was found, so the Blogflame serif stays.");

    var custom = {
      "--bg": bg,
      "--bg2": mix(bg, accent, 0.2),
      "--panel": panelBg,
      "--text": text,
      "--muted": muted,
      "--accent": accent,
      "--accent2": accent2,
      "--line": rgba(accent, 0.32),
      "--button": buttonBg,
      "--button-text": buttonText
    };
    if (font) custom["--font"] = font;
    var width = pxValue(sel.width || body.width || panel.width, 560, 1400);
    if (width) { custom["--content-width"] = width; notes.push("Content width mapped to " + width + "."); }
    var radius = pxValue(button.radius || panel.radius, 0, 40);
    if (radius) { custom["--radius"] = radius; notes.push("Corner radius mapped to " + radius + "."); }

    var info = PLATFORMS[platform] || PLATFORMS.generic;
    warnings.push(info.logic);
    warnings.push("Visual variables only: colours, fonts, layout variables. Manual tweaks may be needed.");
    warnings.push("Respect the original theme licence before sharing the converted theme" +
      (found.meta.licence ? " (" + found.meta.licence + ")." : "."));

    return {
      name: "ember",
      label: found.meta.name || ("Imported " + info.label + (/theme$/i.test(info.label) ? "" : " theme")),
      custom: custom,
      importedFrom: {
        platform: platform,
        platformLabel: info.label,
        sourceName: found.meta.name || "",
        author: found.meta.author || "",
        licence: found.meta.licence || "",
        version: found.meta.version || "",
        filename: filename || ""
      },
      notes: notes,
      warnings: warnings
    };
  }

  function toJson(theme) {
    return JSON.stringify({
      name: theme.name,
      label: theme.label,
      custom: theme.custom,
      importedFrom: theme.importedFrom
    }, null, 2) + "\n";
  }
  function toCss(theme) {
    var lines = Object.keys(theme.custom).map(function (k) {
      return "  " + k + ": " + theme.custom[k] + ";";
    });
    return "/* " + theme.label + ", converted for Blogflame from " +
      theme.importedFrom.platformLabel + ".\n" +
      "   Visual variables only. Template logic was not imported.\n" +
      "   Respect the original theme licence" +
      (theme.importedFrom.licence ? " (" + theme.importedFrom.licence + ")" : "") + ". */\n" +
      ":root {\n" + lines.join("\n") + "\n}\n";
  }

  /* Browser UI. Pages drop in <section data-theme-importer></section>. */
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function download(blob, name) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
  }
  function buildUi(host) {
    var options = ['<option value="auto">Detect automatically</option>']
      .concat(Object.keys(PLATFORMS).map(function (key) {
        return '<option value="' + key + '">' + PLATFORMS[key].label + "</option>";
      })).join("");
    host.innerHTML =
      "<h2>Import a theme from elsewhere</h2>" +
      '<div class="notice"><p><strong>Honest conversion.</strong> Blogflame reads colours, fonts, layout variables from WordPress <code>style.css</code> or <code>theme.json</code>, Blogger XML, TypePad CSS, Tumblr theme HTML, GitHub Pages theme CSS, Jekyll <code>_config.yml</code> plus Sass. Full template logic cannot run here: PHP, Liquid, Blogger widgets, Tumblr blocks stay behind. Manual tweaks may be needed. Respect the original theme licence.</p></div>' +
      '<label class="field"><span>Source platform</span><select data-ti-platform>' + options + "</select></label>" +
      '<label class="field"><span>Theme files, one or several together</span><input type="file" data-ti-files multiple accept=".css,.scss,.json,.xml,.html,.htm,.yml,.yaml,.txt,text/*"></label>' +
      '<label class="field"><span>Or paste theme code here</span><textarea data-ti-paste placeholder="Paste style.css, theme.json, Blogger XML, Tumblr HTML, Jekyll Sass, TypePad CSS."></textarea></label>' +
      '<div class="row"><button type="button" class="button" data-ti-convert>Convert theme</button></div>' +
      '<p class="notice" data-ti-status role="status">Nothing converted yet. Your files stay in this browser.</p>' +
      '<div data-ti-preview></div>' +
      '<div class="row">' +
      '<button type="button" class="button ghost" data-ti-apply disabled>Preview on this page</button>' +
      '<button type="button" class="button ghost" data-ti-json disabled>Download Blogflame theme JSON</button>' +
      '<button type="button" class="button ghost" data-ti-css disabled>Download converted theme CSS</button>' +
      '<button type="button" class="button ghost" data-ti-copy disabled>Copy theme JSON</button>' +
      "</div>" +
      '<p class="meta">Preview on this page lasts in this browser. For every visitor, save the values through the admin theme settings into config.js.</p>';

    var current = null;
    var status = host.querySelector("[data-ti-status]");
    var preview = host.querySelector("[data-ti-preview]");
    var buttons = ["apply", "json", "css", "copy"].map(function (name) {
      return host.querySelector("[data-ti-" + name + "]");
    });
    function setStatus(msg) { status.textContent = msg; }
    function show(theme) {
      current = theme;
      buttons.forEach(function (b) { b.disabled = false; });
      var c = theme.custom;
      var swatches = Object.keys(c).filter(function (k) { return /^#/.test(c[k]); }).map(function (k) {
        return '<span class="ti-swatch" title="' + esc(k + " " + c[k]) + '" style="background:' + esc(c[k]) + '"></span>';
      }).join("");
      var style = Object.keys(c).map(function (k) { return k + ":" + c[k]; }).join(";");
      preview.innerHTML =
        '<article class="card ti-preview" style="' + esc(style) + '">' +
        '<p class="meta">' + esc(theme.importedFrom.platformLabel) + " conversion</p>" +
        "<h2>" + esc(theme.label) + "</h2>" +
        "<p>A sample post card wearing the converted colours, font, corners. Links look <a href=\"#\" onclick=\"return false\">like this</a>. Quiet text sits below.</p>" +
        '<p><span class="button">Read</span></p>' +
        '<p class="ti-swatches">' + swatches + "</p>" +
        "</article>" +
        (theme.notes.length ? '<div class="notice"><p><strong>Conversion notes.</strong></p><ul>' +
          theme.notes.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul></div>" : "") +
        '<div class="notice"><p><strong>Limits, plainly.</strong></p><ul>' +
        theme.warnings.map(function (n) { return "<li>" + esc(n) + "</li>"; }).join("") + "</ul></div>";
      setStatus("Converted from " + theme.importedFrom.platformLabel + ". Preview below, then download JSON or CSS.");
      host.dispatchEvent(new CustomEvent("blogflame-theme-imported", { detail: theme, bubbles: true }));
    }
    host.querySelector("[data-ti-convert]").addEventListener("click", function () {
      var platform = host.querySelector("[data-ti-platform]").value;
      var files = host.querySelector("[data-ti-files]").files;
      var paste = host.querySelector("[data-ti-paste]").value.trim();
      if (files && files.length) {
        var names = [];
        Promise.all(Array.prototype.map.call(files, function (file) {
          names.push(file.name);
          return file.text();
        })).then(function (texts) {
          show(convert(texts.join("\n\n"), { platform: platform, filename: names.join(", ") }));
        }).catch(function () { setStatus("Those files could not be read in this browser."); });
      } else if (paste) {
        show(convert(paste, { platform: platform, filename: "" }));
      } else {
        setStatus("Choose theme files first. Or paste theme code into the box.");
      }
    });
    host.querySelector("[data-ti-apply]").addEventListener("click", function () {
      if (!current) return;
      if (root.Blogflame && root.Blogflame.applyTheme) root.Blogflame.applyTheme("ember", current.custom);
      try { localStorage.setItem("blogflame-theme", JSON.stringify({ name: "ember", custom: current.custom })); } catch (e) {}
      setStatus("Previewing " + current.label + " on this page. Save through admin settings for every visitor.");
    });
    host.querySelector("[data-ti-json]").addEventListener("click", function () {
      if (current) download(new Blob([toJson(current)], { type: "application/json" }),
        "blogflame-theme-" + slugify(current.label) + ".json");
    });
    host.querySelector("[data-ti-css]").addEventListener("click", function () {
      if (current) download(new Blob([toCss(current)], { type: "text/css" }),
        "blogflame-theme-" + slugify(current.label) + ".css");
    });
    host.querySelector("[data-ti-copy]").addEventListener("click", function () {
      if (!current) return;
      var text = toJson(current);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () { setStatus("Theme JSON copied."); },
          function () { setStatus("Copy was blocked by the browser. Download the JSON instead."); });
      } else setStatus("Copy is unavailable here. Download the JSON instead.");
    });
  }
  function initUi() {
    if (typeof document === "undefined") return;
    document.querySelectorAll("[data-theme-importer]").forEach(buildUi);
  }
  if (typeof document !== "undefined") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initUi);
    else initUi();
  }

  var api = { convert: convert, detectPlatform: detectPlatform, parseColour: parseColour,
    toJson: toJson, toCss: toCss, platforms: PLATFORMS };
  root.BlogflameThemeImport = api;
  if (typeof module !== "undefined" && module.exports) module.exports = api;
})(typeof window !== "undefined" ? window : globalThis);
