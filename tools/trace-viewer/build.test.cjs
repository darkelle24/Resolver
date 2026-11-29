"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "dist/browser");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("production build loads scripts and styles under the offline desktop CSP", () => {
  const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/giu)];
  assert.ok(scripts.length > 0);
  for (const [, attributes, body] of scripts) {
    assert.equal(body.trim(), "", "Inline scripts are blocked by the application CSP");
    const source = attributes.match(/\bsrc="([^"]+)"/u)?.[1];
    assert.ok(source && !/^(?:\/|[a-z]+:)/iu.test(source), "Script paths must work from packaged local files");
    assert.ok(fs.existsSync(path.join(root, source)));
  }
  const styles = [...html.matchAll(/<link\b[^>]*rel="stylesheet"[^>]*>/giu)];
  assert.ok(styles.length > 0);
  for (const [tag] of styles) {
    assert.doesNotMatch(tag, /media="print"/u, "Styles cannot depend on an inline script to become active");
    const source = tag.match(/\bhref="([^"]+)"/u)?.[1];
    assert.ok(source && !/^(?:\/|[a-z]+:)/iu.test(source));
    assert.ok(fs.existsSync(path.join(root, source)));
  }
});

test("production entry point is English and keeps external connections disabled", () => {
  assert.match(html, /<html lang="en">/u);
  assert.match(html, /<title>Resolver Atelier<\/title>/u);
  assert.match(html, /<base href="\.\/">/u);
  assert.match(html, /connect-src 'none'/u);
  assert.doesNotMatch(html.match(/script-src ([^;]*)/u)?.[1] ?? "", /unsafe-inline|unsafe-eval/u);
});
