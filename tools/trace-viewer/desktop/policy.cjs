"use strict";
const path = require("node:path");
const { fileURLToPath } = require("node:url");

function isLocalResource(url, root) {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === "blob:") return url.startsWith("blob:file:///") || url.startsWith("blob:null/");
    if (parsed.protocol === "data:") return url.startsWith("data:image/");
    if (parsed.protocol !== "file:") return false;
    const relative = path.relative(root, fileURLToPath(parsed));
    return relative !== ".." && !relative.startsWith(".." + path.sep) && !path.isAbsolute(relative);
  } catch { return false; }
}
module.exports = { isLocalResource };
