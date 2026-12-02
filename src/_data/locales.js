// Agrega todas las fichas de src/content/locales/*.json en un solo array global `locales`.
// Decap CMS escribe un archivo por local ahí (ver src/admin/config.yml); esto los junta.
const fs = require("fs");
const path = require("path");

module.exports = () => {
  const dir = path.join(__dirname, "../content/locales");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), "utf8")));
};
