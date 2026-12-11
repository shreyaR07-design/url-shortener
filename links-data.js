const fs = require("fs");
const path = require("path");

const DB = path.join(__dirname, "links.json");

let links = [];

try {
  if (fs.existsSync(DB)) {
    links = JSON.parse(fs.readFileSync(DB, "utf8"));
  }
} catch (error) {
  console.error("Error loading links:", error.message);
  links = [];
}

function saveLinks() {
  fs.writeFileSync(DB, JSON.stringify(links, null, 2));
}

module.exports = { links, saveLinks };
