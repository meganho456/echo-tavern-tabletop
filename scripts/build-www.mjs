// Assembles www/ (the web assets inside the iOS app) from the same pages the
// website serves, so there is only one copy of the game to maintain.
//   mobile/home.html       -> www/index.html   (app start screen)
//   app/index.html         -> www/gm.html      (single-phone game)
//   app/multiplayer.html   -> www/multiplayer.html
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const www = join(root, "www");
const read = (p) => readFileSync(join(root, p), "utf8");

// Adds the app's Home button and safe-area styles to a game page.
function withShell(html, name) {
  const out = html
    .replace("</head>", '<link rel="stylesheet" href="shell.css">\n</head>')
    .replace("</body>", '<script src="shell.js"></script>\n</body>');
  if (!out.includes("shell.css") || !out.includes("shell.js"))
    throw new Error(`${name}: could not add the app shell`);
  if (/(src|href)=\\?["']https?:/.test(out))
    throw new Error(`${name}: loads something from the network; bundle it instead`);
  return out;
}

rmSync(www, { recursive: true, force: true });
mkdirSync(www, { recursive: true });
writeFileSync(join(www, "index.html"), read("mobile/home.html"));
writeFileSync(join(www, "gm.html"), withShell(read("app/index.html"), "app/index.html"));
writeFileSync(
  join(www, "multiplayer.html"),
  withShell(read("app/multiplayer.html"), "app/multiplayer.html").replaceAll("index.html", "gm.html")
);
cpSync(join(root, "mobile/shell.css"), join(www, "shell.css"));
cpSync(join(root, "mobile/shell.js"), join(www, "shell.js"));
cpSync(join(root, "app/vendor"), join(www, "vendor"), { recursive: true });
console.log("Built www/");
