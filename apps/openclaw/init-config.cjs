const fs = require("node:fs");
const path = require("node:path");

function privateDir(dir) {
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  fs.chmodSync(dir, 0o700);
}

function replace(file, contents) {
  const temp = fs.mkdtempSync(path.join(path.dirname(file), ".init-"));
  const staged = path.join(temp, "new");
  fs.writeFileSync(staged, contents, { mode: 0o600 });
  fs.renameSync(staged, file);
  fs.rmdirSync(temp);
}

function initialize(home, tmp, source) {
  // Keep private children under the group-writable Kubernetes volume roots.
  privateDir(home);
  privateDir(tmp);
  const file = path.join(home, "openclaw.json");
  const config = JSON.parse(fs.readFileSync(path.join(source, "openclaw.json"), "utf8"));

  // Git owns all settings, including deletions. OpenClaw owns migration metadata.
  if (fs.existsSync(file)) {
    const previous = JSON.parse(fs.readFileSync(file, "utf8"));
    if (previous.meta) config.meta = previous.meta;
  }
  replace(file, JSON.stringify(config, null, 2) + "\n");
}

if (require.main === module) {
  initialize("/data/home", "/tmp-volume/gateway-tmp", "/config");
}
module.exports = initialize;
