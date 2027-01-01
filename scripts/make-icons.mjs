// Renders mobile/icon.svg into the iOS icon and launch image. Only needed when
// the artwork changes. Requires Playwright with Chromium.
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const svg = readFileSync("mobile/icon.svg", "utf8");
const dir = "ios/App/App/Assets.xcassets/";
const browser = await chromium.launch();
async function shot(size, art, files) {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<body style="margin:0;background:#1d1430;display:grid;place-items:center;height:100vh"><div style="width:${art}px;height:${art}px;overflow:hidden;border-radius:${art < size ? art * 0.22 : 0}px">${svg}</div>`);
  for (const f of files) await page.screenshot({ path: dir + f });
  await page.close();
}
await shot(1024, 1024, ["AppIcon.appiconset/AppIcon-512@2x.png"]);
await shot(2732, 520, ["", "-1", "-2"].map((s) => `Splash.imageset/splash-2732x2732${s}.png`));
await browser.close();
