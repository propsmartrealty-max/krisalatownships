/* Submit all sitemap.xml URLs to IndexNow (Bing, Copilot, DuckDuckGo, Yandex, Seznam, Naver) */
import fs from "fs";
const HOST = "krisalatownships.com";
const KEY = "39c10d0a4c9b824047bdfe9749e4dc48";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const xml = fs.readFileSync("sitemap.xml", "utf8");
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const resp = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }),
});
console.log(`IndexNow submitted ${urls.length} URLs -> HTTP ${resp.status} ${resp.statusText}`);
if (!resp.ok) console.log(await resp.text());
