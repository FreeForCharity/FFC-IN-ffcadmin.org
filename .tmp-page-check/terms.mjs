import { chromium } from 'playwright';
import fs from 'node:fs';
const [shard, total] = process.argv.slice(2).map(Number);
const only = fs.readFileSync(new URL('./only.txt', import.meta.url), 'utf8').split(/\s+/).filter(Boolean);
const T = JSON.parse(fs.readFileSync(new URL('./live.json', import.meta.url))).filter((t) => only.includes(t.site)).filter((_, i) => i % total === shard);
fs.mkdirSync('out', { recursive: true });
const b = await chromium.launch(); const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
process.on('unhandledRejection', (e) => console.log('late', String(e).slice(0, 120)));
const read = () => {
  const x = document.body.innerText.replace(/\s+/g, ' '); const m = (re) => (x.match(re) || []).map((y) => y.slice(0, 200)); const foot = document.querySelector('footer')?.innerText.replace(/\s+/g, ' ') || '';
  return { url: location.href, title: document.title, len: x.length, law: m(/laws of the United States.{0,110}/g), nc: (x.match(/North Carolina/g) || []).length, bad: m(/.{30}(leave comments|Comments Cookies|Gravatar|Login Cookies|Registered Users|Spam Detection|upload images).{20}/gi), none: m(/no visitor comments.{0,40}/g).length, ffc: m(/.{45}Free For Charity.{30}/gi).filter((y) => !foot.includes(y.slice(20, 60))).slice(0, 4), man: [...document.querySelectorAll('a[href*="#manage-this-site"]')].map((a) => a.href).pop() || '', wide: document.documentElement.scrollWidth - innerWidth, css: document.styleSheets.length };
};
const open = async (p, u) => { let o = await open1(p, u); if (o.status === 404 && /[a-z]\/$/.test(u) && /(service|policy)\/$/.test(u)) { for (const v of [u.slice(0, -1), u.slice(0, -1) + '.html']) { o = await open1(p, v); if (o.status === 200) break; } } return o; };
const open1 = async (p, u) => { const r = await p.goto(u, { waitUntil: 'domcontentloaded', timeout: 35000 }); await p.waitForLoadState('load', { timeout: 10000 }).catch(() => {}); await sleep(900); return { status: r.status(), mod: r.headers()['last-modified'] || '', ...(await p.evaluate(read)) }; };
const res = [];
for (const t of T) {
  const o = { site: t.site, pages: {} }; res.push(o);
  const dom = t.site === 'americanlegionpost64.org' || t.site === 'centralpa4thfest.org' ? t.base : `https://${t.site.toLowerCase()}/`; const gh = `https://freeforcharity.github.io/${t.repo}/`;
  let base = null; const tried = [];
  { const c = await b.newContext();
    for (const u of [dom, gh]) { const p = await c.newPage(); try { const d = await open(p, u + 'terms-of-service/'); const ours = d.man.toLowerCase().includes(t.repo.toLowerCase()); tried.push([u, d.status, ours, d.url]); if (ours || (u === gh && d.status === 200 && d.url.startsWith(gh))) { base = u; break; } } catch (e) { tried.push([u, String(e.message).split('\n')[0].slice(0, 90)]); } }
    await c.close(); }
  o.base = base; o.tried = tried; o.real = base === dom;
  if (!base) { console.log(t.site, 'NOT OURS', JSON.stringify(tried)); continue; }
  for (const w of [1280, 390]) {
    const c = await b.newContext({ viewport: { width: w, height: w === 390 ? 750 : 800 } }); const p = await c.newPage();
    for (const u of t.terms ? ['terms-of-service/', 'privacy-policy/'] : []) {
      const k = u[0] + w;
      try {
        o.pages[k] = await open(p, base + u);
        await p.evaluate((terms) => { document.querySelectorAll('[role=dialog],[role=region][aria-label*=ookie],#ffc-cookie-notice').forEach((e) => e.remove()); document.querySelectorAll('body *').forEach((e) => { if (/fixed|sticky/.test(getComputedStyle(e).position)) e.style.setProperty('display', 'none', 'important'); }); const h = [...document.querySelectorAll('p,li')].filter((e) => (terms ? /laws of the United/ : /no visitor comments|has no accounts/).test(e.textContent)); h[0]?.scrollIntoView({ block: 'center' }); }, u[0] === 't'); await sleep(300);
        await p.screenshot({ path: `out/${t.site}-${k}.jpg`, type: 'jpeg', quality: 55 });
      } catch (e) { o.pages[k] = { error: String(e.message).split('\n')[0].slice(0, 140) }; }
    }
    await c.close();
    // The cookie choices, opened as a first-time visitor would.
    const c2 = await b.newContext({ viewport: { width: w, height: 800 } }); const q = await c2.newPage(); const f = {};
    try {
      await open(q, base); await sleep(2500);
      const btn = q.getByRole('button', { name: /^(customi[sz]e|manage preferences|preferences|cookie preferences|settings)/i }).first();
      f.notice = await btn.isVisible().catch(() => false);
      if (f.notice) { await btn.click(); await sleep(900);
        f.dialog = await q.evaluate(() => !!document.querySelector('[role=dialog]'));
        f.shade = await q.evaluate(() => { const e = document.elementFromPoint(3, 400); return e ? getComputedStyle(e).backgroundColor : null; });
        await q.screenshot({ path: `out/${t.site}-c${w}.jpg`, type: 'jpeg', quality: 50 }); }
    } catch (e) { f.error = String(e.message).split('\n')[0].slice(0, 140); }
    o['cookie' + w] = f; await c2.close();
  }
  const k = o.pages.t1280 || {}; console.log(t.site, base, k.status, JSON.stringify(k.law), 'nc', k.nc, 'bad', o.pages.p1280?.bad?.length, 'none', o.pages.p1280?.none, 'cookie', JSON.stringify(o.cookie1280), JSON.stringify(o.cookie390));
}
fs.writeFileSync(`out/terms-${shard}.json`, JSON.stringify(res)); await b.close(); process.exit(0);
