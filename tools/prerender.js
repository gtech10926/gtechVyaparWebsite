#!/usr/bin/env node
/* Writes the package cards, comparison table, maintenance lists and homepage teaser into the HTML,
 * from assets/packages-data.js, so they are readable without JavaScript (Google, link previews).
 * Run after every edit to packages-data.js:   node tools/prerender.js
 * Each block lives between <!--pkg:NAME--> and <!--/pkg:NAME--> markers in the HTML. */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(root, "assets/packages-data.js"), "utf8"), sandbox);
const D = sandbox.window.GTECH_PACKAGES;
const { build } = require(path.join(root, "assets/packages.js"));
const B = build(D);

const blocks = {
  "packages/index.html": {
    cards: B.cards,
    table: B.table,
    maint: B.maint,
    "maint-included": B.maintList("included"),
    "maint-notIncluded": B.maintList("notIncluded"),
    "maint-chargedSeparately": B.maintList("chargedSeparately")
  },
  // index.html links to the packages page instead of showing a teaser
};

let failed = false;
for (const [file, parts] of Object.entries(blocks)) {
  const full = path.join(root, file);
  let html = fs.readFileSync(full, "utf8");
  for (const [name, content] of Object.entries(parts)) {
    const re = new RegExp(`(<!--pkg:${name}-->)[\\s\\S]*?(<!--/pkg:${name}-->)`);
    if (!re.test(html)) { console.error(`Missing <!--pkg:${name}--> markers in ${file}`); failed = true; continue; }
    html = html.replace(re, (_, a, b) => `${a}${content}\n${b}`);
  }
  fs.writeFileSync(full, html);
  console.log(`Updated ${file}`);
}
process.exit(failed ? 1 : 0);
