"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { isLocalResource } = require("./policy.cjs");
const root = path.resolve("fixture-dist");

test("desktop loads only its packaged files and local download blobs", () => {
  assert.equal(isLocalResource(pathToFileURL(path.join(root, "index.html")).href, root), true);
  assert.equal(isLocalResource(pathToFileURL(path.join(root, "main-123.js")).href, root), true);
  assert.equal(isLocalResource("blob:file:///inspection-export", root), true);
  assert.equal(isLocalResource("blob:null/inspection-export", root), true);
  assert.equal(isLocalResource("data:image/svg+xml,test", root), true);
});
test("desktop rejects external network requests and files outside the application", () => {
  for (const url of ["https://example.com", "http://127.0.0.1:4173", "wss://example.com", "javascript:alert(1)", "blob:https://example.com/uuid", "data:text/html,test", "not a URL",
    pathToFileURL(path.resolve(root, "../private.json")).href, pathToFileURL(root + "-other/private.json").href])
    assert.equal(isLocalResource(url, root), false, url);
});
