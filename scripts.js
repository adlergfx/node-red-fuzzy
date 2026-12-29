// Build helpers, called from package.json. Written in node to be platform independent.
const fs = require("node:fs");
const path = require("node:path");

const DIST = path.join(__dirname, "dist");

function clean()
{
    fs.rmSync(DIST, {recursive: true, force: true});
}

// Node-RED expects the .html file and the icons folder next to the compiled .js of a node
function copyAssets()
{
    fs.cpSync(path.join(__dirname, "nodes"), path.join(DIST, "nodes"), {
        recursive: true,
        filter: (f) => !f.endsWith(".ts")
    });
}

module.exports = {clean, copyAssets};
