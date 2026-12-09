// Writers Market — a stock market for stories where the only currency is reading and writing.
// Everything is stored in this browser (localStorage). No server, no AI, no tracking.
{
"use strict";

// ---------- stories (public-domain passages) ----------
const STORIES = [
  { id: "errand", title: "The Errand", author: "Virginia Woolf", work: "Mrs Dalloway", year: 1925,
    text: "Mrs. Dalloway said she would buy the flowers herself.",
    why: "Woolf turns a small errand into a whole day of noticing. Nothing dramatic happens, and that is the point: ordinary attention is enough for literature.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Mrs+Dalloway" },
  { id: "feathers", title: "The Thing with Feathers", author: "Emily Dickinson", work: "Poems, Second Series", year: 1891,
    text: "“Hope” is the thing with feathers –\nThat perches in the soul –\nAnd sings the tune without the words –\nAnd never stops – at all –",
    why: "Dickinson published almost nothing in her lifetime. These lines survived because readers kept choosing to return to them after she was gone.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Emily+Dickinson+poems" },
  { id: "grass", title: "A Spear of Summer Grass", author: "Walt Whitman", work: "Song of Myself, Leaves of Grass", year: 1892,
    text: "I loafe and invite my soul,\nI lean and loafe at my ease observing a spear of summer grass.",
    why: "Whitman treats idle looking as a serious act. Before you write, look up from the screen for a moment.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Leaves+of+Grass" },
  { id: "where", title: "Where the Mind Is Without Fear", author: "Rabindranath Tagore", work: "Gitanjali, 35", year: 1912,
    text: "Where the mind is without fear and the head is held high;\nWhere knowledge is free;\nWhere the world has not been broken up into fragments by narrow domestic walls;",
    why: "Tagore wrote this as a prayer for his country, and it became one of the most quoted poems of the twentieth century. It asks what a free shared space would look like.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Gitanjali" },
  { id: "fatal", title: "Lo fatal", author: "Rubén Darío", work: "Cantos de vida y esperanza", year: 1905,
    text: "Dichoso el árbol, que es apenas sensitivo,\ny más la piedra dura porque esa ya no siente,",
    tr: "Lucky the tree, which can barely feel, / and luckier the hard stone, because it no longer feels. (Translation for this site.)",
    why: "Darío, from Nicaragua, changed how poetry sounds in Spanish. Here he envies things that cannot feel, which is another way of saying how much he does.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Ruben+Dario" },
  { id: "sincero", title: "Un hombre sincero", author: "José Martí", work: "Versos sencillos", year: 1891,
    text: "Yo soy un hombre sincero\nde donde crece la palma,\ny antes de morirme quiero\nechar mis versos del alma.",
    tr: "I am an honest man / from where the palm tree grows, / and before I die I want / to pour out the verses of my soul. (Translation for this site.)",
    why: "Martí's simple verses became a song sung far beyond Cuba. He chose plain words on purpose, so anyone could carry them.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Jose+Marti" },
  { id: "summer", title: "A Summer's Day", author: "William Shakespeare", work: "Sonnet 18", year: 1609,
    text: "Shall I compare thee to a summer’s day?\nThou art more lovely and more temperate:",
    why: "Shakespeare's sonnet ends by claiming that the poem itself will keep its subject alive. Four hundred years of readers have proved him right.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Shakespeare+sonnets" }
];

// Sample lines written for this project. Each has a key (k), a parent (p: null = continues the passage),
// an author, the text, days ago, and starting votes. Different parents make branches.
const SEEDS = {
  errand: [
    { k: "a", p: null, who: "M.L.", text: "I walked to the pharmacy for my mother and saw a boy teaching his sister to whistle.", ago: 0.6, votes: 9 },
    { k: "b", p: null, who: "A.R.", text: "Returning library books, I noticed someone had pressed a leaf inside one.", ago: 1.4, votes: 6 },
    { k: "c", p: "a", who: "D.F.", text: "She never got the note right, but he clapped every time anyway.", ago: 0.4, votes: 4 },
    { k: "d", p: "a", who: "K.S.", text: "I bought the medicine and forgot, for a whole block, why I was in a hurry.", ago: 0.2, votes: 2 },
    { k: "e", p: "b", who: "Y.T.", text: "I left it there, for the next reader to find.", ago: 0.9, votes: 3 }],
  feathers: [
    { k: "a", p: null, who: "T.K.", text: "That my grandfather remembers my name next summer.", ago: 0.9, votes: 11 },
    { k: "b", p: null, who: "J.P.", text: "A letter, handwritten, arriving for no reason.", ago: 2.1, votes: 5 },
    { k: "c", p: "a", who: "R.M.", text: "And that I remember to visit before he has to try.", ago: 0.5, votes: 6 }],
  grass: [
    { k: "a", p: null, who: "S.O.", text: "Rain on the window, uneven, like someone deciding whether to knock.", ago: 0.3, votes: 7 },
    { k: "b", p: null, who: "B.N.", text: "The fridge hums a note I only notice when it stops.", ago: 1.2, votes: 4 },
    { k: "c", p: "a", who: "I.W.", text: "I didn't answer. I wanted to hear how it would decide.", ago: 0.2, votes: 3 }],
  where: [
    { k: "a", p: null, who: "R.D.", text: "Where a sentence is read slowly before anyone replies to it.", ago: 1.1, votes: 8 },
    { k: "b", p: null, who: "L.M.", text: "Where the feed ends and you are allowed to be finished.", ago: 1.8, votes: 7 },
    { k: "c", p: "b", who: "O.A.", text: "Where finishing is not the same as falling behind.", ago: 0.7, votes: 2 }],
  fatal: [
    { k: "a", p: null, who: "C.V.", text: "La silla no siente la espera; por eso nunca se cansa.", ago: 3.5, votes: 3 }],
  sincero: [
    { k: "a", p: null, who: "E.H.", text: "From a kitchen where three languages argued over one pot.", ago: 6.2, votes: 2 }],
  summer: [
    { k: "a", p: null, who: "N.B.", text: "You are the second cup of coffee, the one I actually taste.", ago: 4.4, votes: 4 },
    { k: "b", p: "a", who: "G.H.", text: "Not the one that wakes me, the one I sit down for.", ago: 4.0, votes: 1 }]
};
const BUY = 5;              // tokens to buy (vote for) a continuation
const READ_MS = 10000;      // reading time that earns one token
const FONTS = { serif: ["Serif", '"Newsreader", Georgia, serif'], display: ["Display", '"Fraunces", Georgia, serif'], sans: ["Sans", '"Inter Tight", system-ui, sans-serif'], hand: ["Handwritten", '"Caveat", cursive'], type: ["Typewriter", '"Courier Prime", "Courier New", monospace'] };
const COLORS = { ink: "Ink", care: "Vermilion", pen: "Pen blue", moss: "Moss", plum: "Plum" };

// ---------- helpers ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const words = s => (s.trim().match(/\S+/g) || []).length;
const fmt = n => n.toFixed(2);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const DAY = 864e5;
function rng(seed) { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

// ---------- storage ----------
const KEY = "writers-market-v2";
const store = {
  load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
  save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
};
const FRESH = () => ({ lines: {}, votes: {}, owned: {}, path: {}, dwell: {}, tended: {}, tokens: 10, earn: 0, buys: [], dwellH: {} });
let S = Object.assign(FRESH(), store.load());

// ---------- writing process ----------
// A history is a list of [ms since start, text snapshot]. Stats come from it.
function stats(hist, flagged) {
  let active = 0, revisions = 0, pauses = 0, burst = 0;
  for (let i = 1; i < hist.length; i++) {
    const gap = hist[i][0] - hist[i - 1][0];
    if (gap < 5000) active += gap;
    if (gap > 1500) pauses++;
    const d = hist[i][1].length - hist[i - 1][1].length;
    if (d < 0) revisions++;
    if (d > burst) burst = d;
  }
  const noProcess = flagged || burst > 12 || hist.length < 4;
  let score = Math.min(active / 60000, 1) * 40 + Math.min(revisions / 6, 1) * 30 + Math.min(pauses / 4, 1) * 30;
  if (noProcess) score *= 0.1;
  return { sec: Math.round(active / 1000), revisions, pauses, noProcess, score: Math.round(score) };
}
const lineValue = st => 4 + st.score * 0.5;

function synth(text, r) { // a plausible human writing history for sample lines
  const h = [[0, ""]]; let t = 0, cur = "";
  const ws = text.split(" ");
  ws.forEach((w, wi) => {
    if (wi && r() < 0.25) t += 1600 + r() * 2600;
    if (r() < 0.18 && w.length > 3) { // a typo, then a fix
      for (const ch of w.slice(0, 2) + "x") { t += 90 + r() * 160; cur += ch; h.push([t, cur]); }
      t += 400 + r() * 500; cur = cur.slice(0, -1); h.push([t, cur]);
      for (const ch of w.slice(2)) { t += 90 + r() * 160; cur += ch; h.push([t, cur]); }
    } else for (const ch of w) { t += 80 + r() * 170; cur += ch; h.push([t, cur]); }
    if (wi < ws.length - 1) { t += 70 + r() * 120; cur += " "; h.push([t, cur]); }
  });
  return h;
}

// ---------- market data ----------
const NOW = Date.now();
function allLines(id) {
  const r = rng(id);
  const seeds = (SEEDS[id] || []).map(d => {
    const hist = synth(d.text, r);
    return { key: `${id}-${d.k}`, parent: d.p ? `${id}-${d.p}` : null, who: d.who, text: d.text, hist, ts: NOW - d.ago * DAY, sample: true, base: d.votes, st: stats(hist) };
  });
  const mine = (S.lines[id] || []).map(l => ({ ...l, base: 0, st: stats(l.hist, l.flag) }));
  return seeds.concat(mine).map(l => ({ ...l, votes: l.base + (S.votes[l.key] || 0) }));
}
// Price at any moment t, rebuilt from what actually happened up to t (no random movement).
const HOUR = 36e5;
function priceAt(id, t) {
  const ls = allLines(id).filter(l => l.ts <= t);
  const have = new Set(ls.map(l => l.key));
  let p = 100 + ls.reduce((a, l) => a + lineValue(l.st), 0);                          // value of each line, from how it was written
  p += ls.reduce((a, l) => a + l.base, 0) * 1.5;                                        // sample votes
  const buys = (S.buys || []).filter(b => b.ts <= t && have.has(b.key));
  p += buys.length * 1.5;                                                                // your votes
  const dh = S.dwellH[id] || {};
  const readMs = Object.entries(dh).filter(([h]) => +h * HOUR <= t).reduce((a, [, ms]) => a + ms, 0);
  p += readMs / 1000 * 0.05;                                                             // reading time: +3 per minute
  const last = Math.max(0, ...ls.map(l => l.ts), ...buys.map(b => b.ts), ...Object.keys(dh).map(h => +h * HOUR).filter(x => x <= t));
  p -= Math.min(Math.max((t - last) / DAY - 1, 0) * 3, 30);                             // quiet stories lose up to 30
  return p;
}
const price = id => priceAt(id, Date.now());
function lastTended(id) {
  const dh = Object.keys(S.dwellH[id] || {}).map(h => +h * HOUR);
  return Math.max(0, ...allLines(id).map(l => l.ts), ...(S.buys || []).filter(b => b.key.startsWith(id + "-")).map(b => b.ts), ...dh);
}
const fading = id => (Date.now() - lastTended(id)) / DAY > 3;
// the last 7 days, 25 points, each computed from the record
function history(id) { const now = Date.now(); return Array.from({ length: 25 }, (_, i) => priceAt(id, now - 7 * DAY + i * 7 * DAY / 24)); }
function spark(svg, pts, w = 300, h = 60) {
  const lo = Math.min(...pts), hi = Math.max(...pts), span = hi - lo || 1;
  const xy = pts.map((v, i) => [i / (pts.length - 1) * w, h - 4 - (v - lo) / span * (h - 8)]);
  const up = pts[pts.length - 1] >= pts[0];
  const col = up ? "var(--care)" : "var(--down)";
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.innerHTML = `<polyline points="${xy.map(p => p.map(n => n.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`;
}
function change(id) { const h = history(id); return h[h.length - 1] - h[0]; }

// ---------- views ----------
function renderTicker() {
  const items = STORIES.map(s => { const c = change(s.id); return `<span class="tk"><b>${esc(s.title.toUpperCase())}</b> ${fmt(price(s.id))} <span class="${c >= 0 ? "up" : "dn"}">${c >= 0 ? "▲" : "▼"} ${fmt(Math.abs(c))}</span></span>`; }).join("");
  $("#ticker").innerHTML = items + items;
}
function renderMarket() {
  $("#board").innerHTML = STORIES.map(s => {
    const c = change(s.id), ls = allLines(s.id);
    return `<a class="card${fading(s.id) ? " fading" : ""}" href="#s-${s.id}">
      <div class="row"><h3>${esc(s.title)}</h3><span class="price">${fmt(price(s.id))}</span></div>
      <div class="row"><span class="by">${esc(s.author)} · ${s.year}</span><span class="chg ${c >= 0 ? "up" : "dn"}">${c >= 0 ? "▲" : "▼"} ${fmt(Math.abs(c))}</span></div>
      <svg class="spark" data-id="${s.id}" preserveAspectRatio="none" aria-hidden="true"></svg>
      <blockquote>${esc(s.text.split("\n")[0])}</blockquote>
      <div class="meta"><span>${ls.length} line${ls.length === 1 ? "" : "s"} · ${ls.filter(l => !l.parent).length} branch${ls.filter(l => !l.parent).length === 1 ? "" : "es"}</span>${fading(s.id) ? '<span class="chip dn">Fading · quiet for days</span>' : '<span class="chip up">Active</span>'}</div>
    </a>`;
  }).join("");
  document.querySelectorAll("#board .spark").forEach(svg => spark(svg, history(svg.dataset.id), 300, 44));
  const all = STORIES.flatMap(s => allLines(s.id));
  const userLines = Object.values(S.lines).flat().length;
  $("#hero-count").textContent = all.length;
  const mins = Math.round(Object.values(S.dwell).reduce((a, b) => a + b, 0) / 60000);
  $("#hero-time").textContent = `${mins} min`;
  const idx = STORIES.map(s => history(s.id)).reduce((acc, h) => h.map((v, i) => (acc[i] || 0) + v), []);
  const iv = idx[idx.length - 1], ic = iv - idx[0];
  $("#index-val").textContent = fmt(iv);
  $("#index-chg").textContent = `${ic >= 0 ? "▲" : "▼"} ${fmt(Math.abs(ic))}`;
  $("#index-chg").className = ic >= 0 ? "up" : "dn";
  spark($("#index-spark"), idx, 300, 120);
  if (userLines) $("#hero-count").title = `${userLines} written in this browser`;
}

// ---------- story page: a tree of continuations ----------
let cur = null;      // current story id
let draft = null;    // { t0, hist, flag }
let replaying = null;

function pathOf(id) { // the lines you have bought, in order; drop anything that no longer fits
  const ls = allLines(id), byKey = Object.fromEntries(ls.map(l => [l.key, l]));
  const out = []; let parent = null;
  for (const k of S.path[id] || []) { const l = byKey[k]; if (!l || l.parent !== parent) break; out.push(l); parent = k; }
  return out;
}
const tipKey = id => { const p = pathOf(id); return p.length ? p[p.length - 1].key : null; };
const childrenOf = (id, parent) => allLines(id).filter(l => l.parent === parent).sort((a, b) => b.votes - a.votes || b.ts - a.ts);
const lineStyle = l => `font-family:${(FONTS[l.font] || FONTS.serif)[1]};color:var(--c-${COLORS[l.color] ? l.color : "ink"})`;

function renderStory(id) {
  const s = STORIES.find(x => x.id === id);
  if (!s) { location.hash = "market"; return; }
  if (cur !== id) draft = null;
  cur = id;
  const c = change(id), path = pathOf(id), tip = tipKey(id), kids = childrenOf(id, tip);
  const el = $("#story");
  el.className = "story" + (fading(id) ? " fading" : "");
  el.innerHTML = `
    <div class="story-main">
      <header class="story-head"><h1>${esc(s.title)}</h1><p class="by">Opens from ${esc(s.author)}, <em>${esc(s.work)}</em> (${s.year}) · public domain</p></header>
      <blockquote class="passage"><p>${esc(s.text)}</p>${s.tr ? `<p class="tr">${esc(s.tr)}</p>` : ""}<cite><a href="${s.src}" target="_blank" rel="noopener">Read the full work on Project Gutenberg ↗</a></cite></blockquote>
      <p class="why-note">${esc(s.why)}</p>

      <h2 class="chain-h">Your path</h2>
      ${path.length ? `<ol class="chain" id="chain">${path.map((l, i) => lineHTML(l, i)).join("")}</ol>`
        : `<p class="chain-sub">You haven't bought into this story yet. Pick a continuation below, or write the first line after the passage.</p>`}

      <h2 class="chain-h">${kids.length ? `Continuations from here <span class="count">${kids.length}</span>` : "No continuations here yet"}</h2>
      ${kids.length ? `<p class="chain-sub">Buy a continuation for ${BUY} tokens. It gets your vote and joins your path, and then you can write after it.</p>
      <div class="opts">${kids.map(optHTML).join("")}</div>` : `<p class="chain-sub">Nobody has continued from this point. Yours would be the first line.</p>`}

      <div id="desk-slot"></div>
    </div>
    <aside>
      <div class="panel"><h2>Price</h2><span class="price" id="sp-price">${fmt(price(id))}</span> <span class="chg ${c >= 0 ? "up" : "dn"}">${c >= 0 ? "▲" : "▼"} ${fmt(Math.abs(c))}</span><svg class="spark" id="sp-spark" preserveAspectRatio="none" aria-hidden="true"></svg>
        <p>${fading(id) ? "Fading: nobody has read or written here in days." : "Active recently."} ${allLines(id).length} lines across all branches.</p></div>
      <div class="panel"><h2>Earning by reading</h2><p id="sp-dwell"></p></div>
    </aside>`;
  spark($("#sp-spark"), history(id));
  updateDwell();
  renderDesk();
}
function info(st) { return st.noProcess ? "no visible writing process" : `${st.sec}s writing · ${st.revisions} revision${st.revisions === 1 ? "" : "s"} · ${st.pauses} pause${st.pauses === 1 ? "" : "s"}`; }
function lineHTML(l, i) {
  return `<li class="ln${l.st.noProcess ? " flag" : ""}${l.sample ? " sample" : ""}" data-key="${l.key}">
    <p class="ln-text" style='${lineStyle(l)}'>${esc(l.text)}</p>
    <div class="meta"><span class="who">${esc(l.who || "Anonymous")}</span><span>${info(l.st)}</span><span>${l.votes} vote${l.votes === 1 ? "" : "s"}</span>
    <button type="button" data-replay="${l.key}">▶ Replay writing</button><button type="button" data-cut="${i}">Branch from here</button></div></li>`;
}
function optHTML(l) {
  const owned = !!S.owned[l.key], n = childrenOf(cur, l.key).length;
  return `<div class="opt" data-key="${l.key}">
    <p class="ln-text" style='${lineStyle(l)}'>${esc(l.text)}</p>
    <div class="meta"><span class="who">${esc(l.who || "Anonymous")}</span><span>${l.votes} vote${l.votes === 1 ? "" : "s"}</span><span>${n} continuation${n === 1 ? "" : "s"} after it</span><button type="button" data-replay="${l.key}">▶ Replay</button></div>
    <button class="btn ${owned ? "ghost" : ""}" type="button" data-buy="${l.key}">${owned ? "Owned · follow this path" : `Buy · ${BUY} tokens`}</button></div>`;
}

function renderDesk() {
  const slot = $("#desk-slot"); if (!slot || !cur) return;
  if ($("#desk")) return;
  const tip = tipKey(cur), after = tip ? allLines(cur).find(l => l.key === tip) : null;
  slot.innerHTML = `<form class="desk" id="desk" autocomplete="off">
    <h2>Write what comes next</h2>
    <p class="ui cont-label">${after ? `Continuing after ${esc(after.who || "Anonymous")}'s line:` : "Continuing straight after the passage:"}</p>
    <blockquote class="cont" style='${after ? lineStyle(after) : ""}'>${esc(after ? after.text : STORIES.find(x => x.id === cur).text)}</blockquote>
    <div class="styler">
      <fieldset><legend>Font</legend>${Object.entries(FONTS).map(([k, [name, css]], i) => `<label class="pill"><input type="radio" name="w-font" value="${k}" ${i ? "" : "checked"}><span style='font-family:${css}'>${name}</span></label>`).join("")}</fieldset>
      <fieldset><legend>Color</legend>${Object.entries(COLORS).map(([k, name], i) => `<label class="swatch" title="${name}"><input type="radio" name="w-color" value="${k}" ${i ? "" : "checked"}><span style="background:var(--c-${k})"></span><em>${name}</em></label>`).join("")}</fieldset>
    </div>
    <label for="w-text">Write it here, by hand. Pasting is refused.</label>
    <textarea id="w-text" spellcheck="true"></textarea>
    <div class="live" aria-live="off"><div><b id="lv-sec">0s</b><span>writing time</span></div><div><b id="lv-rev">0</b><span>revisions</span></div><div><b id="lv-pau">0</b><span>pauses</span></div><div><b id="lv-tok">+0</b><span>tokens you'll earn</span></div></div>
    <ul class="checks" id="w-checks"></ul>
    <label for="w-who">Sign it (initials or a name)</label>
    <input id="w-who" maxlength="24" placeholder="Anonymous">
    <p><button class="btn" id="w-go" type="submit" disabled>Add my line</button></p>
  </form>`;
  const ta = $("#w-text");
  const applyStyle = () => { const f = document.querySelector("[name=w-font]:checked").value, c = document.querySelector("[name=w-color]:checked").value; ta.style.fontFamily = FONTS[f][1]; ta.style.color = `var(--c-${c})`; };
  $("#desk").addEventListener("change", e => { if (e.target.name === "w-font" || e.target.name === "w-color") applyStyle(); });
  applyStyle();
  ta.addEventListener("paste", e => { e.preventDefault(); if (draft) draft.flag = true; toast("Pasting is refused here. Write it yourself."); });
  ta.addEventListener("drop", e => { e.preventDefault(); toast("Dropping text is refused here."); });
  ta.addEventListener("input", () => {
    const t = Date.now();
    if (!draft) draft = { t0: t, hist: [[0, ""]], flag: false };
    draft.hist.push([t - draft.t0, ta.value]);
    liveUpdate();
  });
  $("#desk").addEventListener("submit", e => { e.preventDefault(); publish(); });
  liveUpdate();
}
const reward = st => Math.round(st.score / 10);
function checks(text) {
  const n = words(text);
  return [[`3–60 words (now ${n})`, n >= 3 && n <= 60], ["Written with a visible process (time, pauses or revisions)", !!draft && !stats(draft.hist, draft.flag).noProcess]];
}
function liveUpdate() {
  const ta = $("#w-text"); if (!ta) return;
  const st = draft ? stats(draft.hist.concat([[Date.now() - draft.t0, ta.value]]), draft.flag) : stats([[0, ""]]);
  $("#lv-sec").textContent = st.sec + "s";
  $("#lv-rev").textContent = st.revisions;
  $("#lv-pau").textContent = st.pauses;
  $("#lv-tok").textContent = "+" + reward(st);
  const cs = checks(ta.value);
  $("#w-checks").innerHTML = cs.map(([t, ok]) => `<li class="${ok ? "ok" : ""}">${esc(t)}</li>`).join("");
  $("#w-go").disabled = !cs.every(c => c[1]);
}
function publish() {
  const ta = $("#w-text"); if (!draft || !ta || !checks(ta.value).every(c => c[1])) return;
  const id = cur, n = (S.lines[id] || []).length;
  const line = { key: `${id}-u${n}`, parent: tipKey(id), who: $("#w-who").value.trim() || "Anonymous", text: ta.value.trim(), hist: draft.hist, flag: draft.flag, ts: Date.now(),
    font: document.querySelector("[name=w-font]:checked").value, color: document.querySelector("[name=w-color]:checked").value };
  (S.lines[id] = S.lines[id] || []).push(line);
  S.owned[line.key] = 1;
  S.path[id] = pathOf(id).map(l => l.key).concat([line.key]);
  S.tended[id] = Date.now();
  const got = reward(stats(line.hist, line.flag));
  addTokens(got);
  store.save(); draft = null;
  renderStory(id);
  toast(got ? `Your line is in. +${got} tokens for the work you put into it.` : "Your line is in.");
  const last = document.querySelector("#chain .ln:last-child"); if (last) last.scrollIntoView({ block: "center" });
}
function buy(key) {
  const id = cur;
  if (!S.owned[key]) {
    if (S.tokens < BUY) { toast(`You need ${BUY} tokens. Keep reading to earn more.`); bumpHud(true); return; }
    addTokens(-BUY);
    S.owned[key] = 1;
    S.votes[key] = (S.votes[key] || 0) + 1;
    S.buys.push({ key, ts: Date.now() });
    toast(`Bought. Your vote is in, and the line joins your path.`);
  }
  S.path[id] = pathOf(id).map(l => l.key).concat([key]);
  S.tended[id] = Date.now();
  store.save();
  renderStory(id);
  const last = document.querySelector("#chain .ln:last-child"); if (last) last.scrollIntoView({ block: "center", behavior: "smooth" });
}
function cut(i) { S.path[cur] = pathOf(cur).slice(0, i + 1).map(l => l.key); store.save(); renderStory(cur); toast("Path cut back. Choose a different continuation, or write your own here."); }

function replay(key) {
  const l = allLines(cur).find(x => x.key === key); if (!l) return;
  const p = document.querySelector(`[data-key="${key}"] .ln-text`); if (!p) return;
  if (replaying) { clearTimeout(replaying.t); replaying.done(); }
  const h = l.hist; let i = 0;
  const done = () => { p.classList.remove("typing"); p.textContent = l.text; replaying = null; };
  p.classList.add("typing");
  const step = () => {
    p.textContent = h[i][1]; i++;
    if (i < h.length) replaying = { t: setTimeout(step, Math.min(h[i][0] - h[i - 1][0], 1400) / 1.4), done };
    else done();
  };
  step();
}

// ---------- tokens ----------
function addTokens(n) { S.tokens = Math.max(0, S.tokens + n); renderHud(); if (n) bumpHud(n < 0, n); }
function renderHud() {
  $("#hud-n").textContent = S.tokens;
  $("#hud-bar").style.width = Math.min(S.earn / READ_MS, 1) * 100 + "%";
  $("#hud-sub").textContent = !cur ? "Open a story to earn by reading" : reading() ? "Reading · 1 token every 10s" : "Paused · scroll or keep reading to earn";
  $("#hud").classList.toggle("idle", !!cur && !reading());
}
function bumpHud(neg, n) {
  const h = $("#hud"); h.classList.remove("bump", "neg"); void h.offsetWidth; h.classList.add("bump"); if (neg) h.classList.add("neg");
  if (n) { const f = document.createElement("span"); f.className = "hud-float" + (n < 0 ? " neg" : ""); f.textContent = (n > 0 ? "+" : "") + n; h.appendChild(f); setTimeout(() => f.remove(), 1200); }
}
function updateDwell() {
  const el = $("#sp-dwell"); if (!el) return;
  const total = Math.round((S.dwell[cur] || 0) / 1000);
  el.textContent = `${Math.floor(total / 60)}m ${total % 60}s spent reading this story. Every 10 seconds of active reading (scrolling, moving or typing on the page) earns you a token and adds to the story's price. Leaving the tab open earns nothing.`;
}

document.addEventListener("click", e => {
  const r = e.target.closest("[data-replay]"); if (r) { replay(r.dataset.replay); return; }
  const b = e.target.closest("[data-buy]"); if (b) { buy(b.dataset.buy); return; }
  const c = e.target.closest("[data-cut]"); if (c) cut(+c.dataset.cut);
});

// ---------- clock: only active reading earns tokens ----------
// "Reading" means: a story is open, the tab is visible and focused, and you scrolled, moved,
// touched or typed within the last 8 seconds. Leaving the page open does not earn anything.
let lastAct = 0;
const IDLE = 8000;
for (const ev of ["scroll", "wheel", "pointermove", "pointerdown", "touchstart", "keydown"]) addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true });
const reading = () => !!cur && !document.hidden && document.hasFocus() && Date.now() - lastAct < IDLE;
let lastTick = Date.now(), saveAt = 0;
setInterval(() => {
  const now = Date.now(), dt = Math.min(now - lastTick, 2000); lastTick = now;
  if (reading()) {
    S.dwell[cur] = (S.dwell[cur] || 0) + dt;
    const hk = Math.floor(now / HOUR), dh = S.dwellH[cur] = S.dwellH[cur] || {}; dh[hk] = (dh[hk] || 0) + dt;
    S.earn += dt;
    if (S.earn >= READ_MS) { S.earn -= READ_MS; addTokens(1); }
    if (now - saveAt > 5000) { store.save(); saveAt = now; }
    updateDwell();
    const sp = $("#sp-price"); if (sp) sp.textContent = fmt(price(cur));
  }
  renderHud();
  if (draft) liveUpdate();
}, 1000);
setInterval(() => { // prices only change through reading, writing, buying, or a story going quiet
  renderTicker();
  if (!cur && !$("#view-market").hidden) renderMarket();
}, 30000);

// ---------- routing ----------
function route() {
  const h = location.hash.slice(1) || "market";
  const view = h.startsWith("s-") ? "story" : (["market", "rules", "why"].includes(h) ? h : "market");
  for (const v of ["market", "story", "rules", "why"]) $("#view-" + v).hidden = v !== view;
  document.querySelectorAll("[data-nav]").forEach(a => a.setAttribute("aria-current", a.dataset.nav === view ? "page" : "false"));
  if (view === "story") renderStory(h.slice(2)); else { cur = null; if (view === "market") renderMarket(); window.scrollTo(0, 0); }
}
window.addEventListener("hashchange", route);

function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 3200); }

$("#reset").addEventListener("click", () => {
  const b = $("#reset");
  if (b.dataset.armed) { S = FRESH(); store.save(); b.textContent = "Reset this browser's market"; delete b.dataset.armed; route(); renderTicker(); renderHud(); toast("Market reset in this browser."); }
  else { b.dataset.armed = 1; b.textContent = "Click again to erase your lines and reading time"; setTimeout(() => { delete b.dataset.armed; b.textContent = "Reset this browser's market"; }, 4000); }
});

renderTicker();
route();
renderHud();
}
