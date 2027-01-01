// Plays multiplayer between separate browsers over real WebRTC, using a local
// PeerJS broker instead of the public one. Run with: npm test
// Requires Playwright with Chromium (not a project dependency).
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { createRequire } from "node:module";
import { existsSync, readFileSync } from "node:fs";
import { extname, join } from "node:path";
import { PeerServer } from "peer";
const { chromium, devices } = createRequire(import.meta.url)("playwright");

const types = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css" };
const web = createServer((req, res) => {
  const f = join("www", new URL(req.url, "http://x").pathname.replace(/\/$/, "/index.html"));
  if (!existsSync(f)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { "content-type": types[extname(f)] || "text/plain" });
  res.end(readFileSync(f));
}).listen(8123, "127.0.0.1");
const broker = PeerServer({ host: "127.0.0.1", port: 9123, path: "/" });
const browser = await chromium.launch({
  args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", "--disable-features=WebRtcHideLocalIpsWithMdns"],
});
const errors = [];
async function phone() {
  const ctx = await browser.newContext({ ...devices["iPhone 13"], defaultBrowserType: undefined });
  await ctx.addInitScript(() => {
    let real;
    Object.defineProperty(window, "Peer", { configurable: true, get: () => real, set(P) {
      const local = { host: "127.0.0.1", port: 9123, path: "/", secure: false, config: { iceServers: [] } };
      real = function (id) { return typeof id === "string" ? new P(id, local) : new P(local); };
    } });
  });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("dialog", (d) => d.accept());
  await page.goto("http://localhost:8123/");
  await page.click("a.main");
  return page;
}
const shots = process.env.SHOTS;
const snap = (p, n) => shots && p.screenshot({ path: join(shots, n + ".png") });
const visible = (p, sel) => p.waitForSelector(`${sel}:not(.hidden)`, { state: "visible", timeout: 15000 });
const names = (p) => p.evaluate(() => G.players.map((x) => `${x.name}:${x.score}:${x.connected}`));
async function join_(p, name, code) {
  await p.fill("#nickInput", name);
  await p.fill("#codeInput", code);
  await p.click("#joinBtn");
  await visible(p, "#scrLobby");
}
// Whoever's turn it is performs the exact tone asked for, in manual mode.
async function perform(players) {
  const host = players[0];
  const turn = await host.evaluate(() => ({ id: G.actorId, tone: (G.phase === "event" ? G.card : G.spell).tone, n: G.phase === "event" ? 2 : G.spell.intensity }));
  for (const p of players) {
    if ((await p.evaluate(() => me.id)) !== turn.id) continue;
    await visible(p, "#scrAct");
    await p.click("#listenBtn");
    if (await p.isVisible("#toManual")) await p.click("#toManual");
    const i = await p.evaluate((t) => Object.keys(TONES).indexOf(t), turn.tone);
    await p.locator("#toneGrid button").nth(i).click();
    await p.locator("#intenRow button").nth(turn.n - 1).click();
    await p.click("#judgeBtn");
  }
  for (const p of players) await visible(p, "#scrResult");
}

try {
  const host = await phone();
  await snap(host, "multiplayer-entry");
  await host.fill("#nickInput", "Ada");
  await host.click("#createBtn");
  await visible(host, "#scrLobby");
  const code = await host.textContent("#roomCode");
  const b = await phone(), c = await phone();
  await join_(b, "Ben", code);
  await join_(c, "Cy", code);
  await host.waitForFunction(() => G.players.length === 3);
  await snap(host, "lobby");
  console.log("ok   three phones join one room");

  await host.click("#startBtn");
  await perform([host, b, c]);
  await host.click("#nextBtn");
  await perform([host, b, c]); // Ben casts the spell
  await snap(b, "result");
  assert.deepEqual(await names(c), await names(host));
  const benScore = await host.evaluate(() => G.players[1].score);
  assert.equal(benScore, 10);
  console.log("ok   a full round plays and scores match on every phone");

  // Ben reloads mid-game; nickname and room code are already filled in.
  await host.click("#nextBtn"); // Ben is now GM
  await b.reload();
  assert.equal(await b.inputValue("#codeInput"), code);
  assert.equal(await b.inputValue("#nickInput"), "Ben");
  await b.click("#joinBtn");
  await visible(b, "#scrAct");
  assert.deepEqual(await names(host), ["Ada:10:true", "Ben:10:true", "Cy:0:true"]);
  await perform([host, b, c]);
  console.log("ok   a dropped player rejoins with score and turn intact");

  // Same, but the host has not noticed the old connection dying (locked phone).
  const ghost = await b.evaluate(() => localStorage.getItem("echoTavernDevice"));
  const b2 = await phone();
  await b2.evaluate((k) => localStorage.setItem("echoTavernDevice", k), ghost);
  await b2.fill("#nickInput", "Ben");
  await b2.fill("#codeInput", code);
  await b2.click("#joinBtn");
  await visible(b2, "#scrResult");
  await host.waitForTimeout(1500);
  const after = await names(host);
  assert.equal(after.length, 3);
  assert.match(after[1], /^Ben:\d+:true$/);
  assert.ok(!JSON.stringify(await c.evaluate(() => G)).includes(ghost), "device key must stay private");
  console.log("ok   rejoining over a stale connection does not duplicate the player");

  await b2.click("#homeBtn");
  await b2.waitForSelector("a.main");
  await snap(b2, "home");
  await b2.click("#lang"); await snap(b2, "home-zh"); await b2.click("#lang");
  await b2.click('a[href="gm.html"]');
  await visible(b2, "#scrSetup");
  await snap(b2, "gm");
  console.log("ok   Home button and single-phone game open");
  assert.deepEqual(errors, []);
  console.log("All passed");
} finally {
  await browser.close(); web.close(); broker.close?.();
}
process.exit(0);
