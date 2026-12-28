/* Sample conversion tests. Run: node tests/theme-import.test.js */
"use strict";
const assert = require("assert");
const importer = require("../assets/theme-import.js");

const fixtures = {
  wordpress: {
    filename: "style.css",
    text: `/*
Theme Name: Harbour Light
Author: Example Studio
Version: 1.2
License: GPLv2 or later
*/
body { background: #10222e; color: #eef6f8; font-family: "Source Serif", Georgia, serif; }
a { color: #ffb454; }
.site-header { background: #0a1821; }
.button { background: #ffb454; color: #201304; border-radius: 8px; }
.entry { background: #17303f; max-width: 780px; }`,
    expect: { "--bg": "#10222e", "--text": "#eef6f8", "--accent": "#ffb454", "--panel": "#17303f", "--radius": "8px", "--content-width": "780px" },
    label: "Harbour Light"
  },
  wordpressJson: {
    filename: "theme.json",
    text: JSON.stringify({
      $schema: "https://schemas.wp.org/trunk/theme.json",
      version: 2,
      settings: {
        color: { palette: [
          { slug: "background", color: "#faf3e3" },
          { slug: "text", color: "#2b2118" },
          { slug: "primary", color: "#9c3d1e" }
        ] },
        typography: { fontFamilies: [{ slug: "body", fontFamily: "Literata, Georgia, serif" }] },
        layout: { contentSize: "720px" }
      },
      styles: { elements: { link: { color: { text: "#9c3d1e" } } } }
    }),
    platform: "wordpress",
    expect: { "--bg": "#faf3e3", "--text": "#2b2118", "--accent": "#9c3d1e", "--content-width": "720px" }
  },
  blogger: {
    filename: "theme.xml",
    text: `<?xml version="1.0" encoding="UTF-8" ?>
<html xmlns:b="http://www.google.com/2005/gml/b">
<head><b:skin><![CDATA[
<Variable name="body.background" description="Body background" type="color" default="#f6efe4"/>
<Variable name="body.text" description="Body text" type="color" default="#33261a"/>
<Variable name="link.color" description="Link" type="color" default="#a44a1f"/>
<Variable name="body.font" description="Body font" type="font" default="Georgia, serif"/>
body { background: $(body.background); }
]]></b:skin></head></html>`,
    expect: { "--bg": "#f6efe4", "--text": "#33261a", "--accent": "#a44a1f" }
  },
  typepad: {
    filename: "typepad.css",
    text: `/* TypePad export */
body { background: #ffffff; color: #222222; font-family: Verdana, sans-serif; }
#banner { background: #335577; }
.module { background: #eef2f7; }
.mt-entry a { color: #335577; }
button { background: #335577; color: #ffffff; }`,
    expect: { "--bg": "#ffffff", "--text": "#222222", "--panel": "#eef2f7" }
  },
  tumblr: {
    filename: "tumblr-theme.html",
    text: `<html><head><title>Night Garden</title>
<meta name="color:Background" content="#0d1f16">
<meta name="color:Text" content="#e9f5ec">
<meta name="color:Accent" content="#7fc96b">
<meta name="font:Body" content="Avenir, Helvetica, sans-serif">
<style>body { background: {color:Background}; color: {color:Text}; }</style>
</head><body>{block:Posts}<article>{Body}</article>{/block:Posts}</body></html>`,
    expect: { "--bg": "#0d1f16", "--text": "#e9f5ec", "--accent": "#7fc96b" },
    label: "Night Garden"
  },
  "github-pages": {
    filename: "style.scss",
    text: `/* GitHub Pages theme: Cayman style */
.page-header { background: #159957; color: #ffffff; }
body { background: #ffffff; color: #606c71; font-family: "Open Sans", sans-serif; }
a { color: #1e6bb8; }
.btn { background: #159957; color: #ffffff; border-radius: 4px; }
.main-content { max-width: 1024px; }`,
    expect: { "--bg": "#ffffff", "--text": "#606c71", "--accent": "#1e6bb8", "--content-width": "1024px" }
  },
  jekyll: {
    filename: "_config.yml",
    text: `title: Field Notes
theme: minima
minima:
  skin: classic
brand-color: "#2f6f5e"
text-color: "#242424"
background-color: "#fdfdfd"
$base-font-family: "Iowan Old Style", Georgia, serif;
body { background: #fdfdfd; color: #242424; }
a { color: #2f6f5e; }
.wrapper { max-width: 800px; }`,
    expect: { "--bg": "#fdfdfd", "--text": "#242424", "--accent": "#2f6f5e", "--content-width": "800px" },
    label: "Field Notes"
  }
};

let passed = 0;
for (const [key, fixture] of Object.entries(fixtures)) {
  const theme = importer.convert(fixture.text, { filename: fixture.filename });
  const expectedPlatform = fixture.platform || key;
  assert.strictEqual(theme.importedFrom.platform, expectedPlatform, key + " platform");
  for (const [variable, value] of Object.entries(fixture.expect)) {
    assert.strictEqual(theme.custom[variable], value, key + " " + variable);
  }
  if (fixture.label) assert.strictEqual(theme.label, fixture.label, key + " label");
  assert.ok(theme.custom["--font"], key + " font");
  assert.ok(theme.warnings.some((w) => /licence/i.test(w)), key + " licence warning");
  assert.ok(theme.warnings.some((w) => /template logic|PHP|Liquid|widgets|blocks|cannot run/i.test(w)), key + " limits warning");
  const json = JSON.parse(importer.toJson(theme));
  assert.strictEqual(json.custom["--bg"], theme.custom["--bg"], key + " json round trip");
  assert.ok(importer.toCss(theme).includes("--accent: " + theme.custom["--accent"]), key + " css export");
  passed += 1;
  console.log("ok -", key, "->", theme.label, theme.custom["--bg"], theme.custom["--accent"]);
}

/* Empty input stays honest, never crashes. */
const empty = importer.convert("", {});
assert.ok(empty.warnings.some((w) => /No colours were found/.test(w)), "empty warning");
console.log("ok - empty input warning");

console.log(passed + " platform fixtures passed.");
