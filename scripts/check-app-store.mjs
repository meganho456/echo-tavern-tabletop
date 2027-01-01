// Checks the App Store Connect key and app record before a long build, because
// xcodebuild only says "Error Downloading App Information" when either is wrong.
// Logs are public on a public repo, so this prints no account details.
import { createPrivateKey, sign } from "node:crypto";
import { readFileSync } from "node:fs";

const { ASC_API_KEY_ID: kid, ASC_API_ISSUER_ID: iss, ASC_API_KEY_P8: p8 } = process.env;
const bundleId = JSON.parse(readFileSync("capacitor.config.json", "utf8")).appId;
const fail = (m) => { console.log(`::error::${m}`); process.exit(1); };

let key;
try { key = createPrivateKey(Buffer.from(p8, "base64")); }
catch { fail("ASC_API_KEY_P8 is not a valid key. It must be the base64 of the whole AuthKey_XXXX.p8 file."); }

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const now = Math.floor(Date.now() / 1000);
const body = `${b64({ alg: "ES256", kid: kid.trim(), typ: "JWT" })}.${b64({ iss: iss.trim(), iat: now, exp: now + 600, aud: "appstoreconnect-v1" })}`;
const token = `${body}.${sign("sha256", Buffer.from(body), { key, dsaEncoding: "ieee-p1363" }).toString("base64url")}`;

async function find(path, match) {
  const res = await fetch(`https://api.appstoreconnect.apple.com/v1/${path}`, { headers: { authorization: `Bearer ${token}` } });
  if (res.status === 401) fail("Apple rejected the API key (401). Check that ASC_API_KEY_ID, ASC_API_ISSUER_ID and ASC_API_KEY_P8 all belong to the same active team key.");
  if (!res.ok) {
    const e = (await res.json().catch(() => ({}))).errors?.[0];
    fail(`Apple returned ${res.status} for ${path.split("?")[0]}: ${e?.code || "unknown"} ${e?.title || ""}`);
  }
  return (await res.json()).data.some(match); // Apple's filters can match prefixes
}

const registered = await find(`bundleIds?filter[identifier]=${bundleId}&limit=200`, (d) => d.attributes.identifier === bundleId);
const app = await find(`apps?filter[bundleId]=${bundleId}&limit=200`, (d) => d.attributes.bundleId === bundleId);
console.log(`API key accepted. Bundle ID registered: ${registered}. App record found: ${app}.`);
if (!app) fail(registered
  ? `Bundle ID ${bundleId} is registered, but there is no app using it. Create it in App Store Connect > Apps > + > New App.`
  : `Bundle ID ${bundleId} is not registered. Register it at developer.apple.com, then create the app in App Store Connect.`);
