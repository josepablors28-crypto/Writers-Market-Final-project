// Writers Market — a stock market for stories where the only currency is care.
// Everything is stored in this browser (localStorage). No server, no AI, no tracking.
{
"use strict";

// ---------- stories (public-domain passages) ----------
const STORIES = [
  { id: "errand", title: "The Errand", author: "Virginia Woolf", work: "Mrs Dalloway", year: 1925,
    text: "Mrs. Dalloway said she would buy the flowers herself.",
    why: "Woolf turns a small errand into a whole day of noticing. Nothing dramatic happens, and that is the point: ordinary attention is enough for literature.",
    rule: { prompt: "One sentence about a small errand you did this week, and one thing you noticed on the way.", min: 8, max: 30, oneSentence: true },
    src: "https://www.gutenberg.org/ebooks/search/?query=Mrs+Dalloway" },
  { id: "feathers", title: "The Thing with Feathers", author: "Emily Dickinson", work: "Poems, Second Series", year: 1891,
    text: "“Hope” is the thing with feathers –\nThat perches in the soul –\nAnd sings the tune without the words –\nAnd never stops – at all –",
    why: "Dickinson published almost nothing in her lifetime. These lines survived because readers kept choosing to care for them after she was gone.",
    rule: { prompt: "Name something you hope for without using the word “hope.”", min: 4, max: 12, banned: ["hope", "hoping", "hoped"], show: ["hope"] },
    src: "https://www.gutenberg.org/ebooks/search/?query=Emily+Dickinson+poems" },
  { id: "grass", title: "A Spear of Summer Grass", author: "Walt Whitman", work: "Song of Myself, Leaves of Grass", year: 1892,
    text: "I loafe and invite my soul,\nI lean and loafe at my ease observing a spear of summer grass.",
    why: "Whitman treats idle looking as a serious act. Before you write, look up from the screen for a moment.",
    rule: { prompt: "Look away from the screen. Describe one thing you can observe right now, through one sense.", min: 6, max: 25 },
    src: "https://www.gutenberg.org/ebooks/search/?query=Leaves+of+Grass" },
  { id: "where", title: "Where the Mind Is Without Fear", author: "Rabindranath Tagore", work: "Gitanjali, 35", year: 1912,
    text: "Where the mind is without fear and the head is held high;\nWhere knowledge is free;\nWhere the world has not been broken up into fragments by narrow domestic walls;",
    why: "Tagore wrote this as a prayer for his country, and it became one of the most quoted poems of the twentieth century. It asks what a free shared space would look like.",
    rule: { prompt: "Begin with “Where” and describe the world, or the internet, you want.", min: 6, max: 30, startsWith: "where" },
    src: "https://www.gutenberg.org/ebooks/search/?query=Gitanjali" },
  { id: "fatal", title: "Lo fatal", author: "Rubén Darío", work: "Cantos de vida y esperanza", year: 1905,
    text: "Dichoso el árbol, que es apenas sensitivo,\ny más la piedra dura porque esa ya no siente,",
    tr: "Lucky the tree, which can barely feel, / and luckier the hard stone, because it no longer feels. (Translation for this site.)",
    why: "Darío, from Nicaragua, changed how poetry sounds in Spanish. Here he envies things that cannot feel, which is another way of saying how much he does.",
    rule: { prompt: "In any language, write about something that cannot feel, and what it is spared.", min: 5, max: 25 },
    src: "https://www.gutenberg.org/ebooks/search/?query=Ruben+Dario" },
  { id: "sincero", title: "Un hombre sincero", author: "José Martí", work: "Versos sencillos", year: 1891,
    text: "Yo soy un hombre sincero\nde donde crece la palma,\ny antes de morirme quiero\nechar mis versos del alma.",
    tr: "I am an honest man / from where the palm tree grows, / and before I die I want / to pour out the verses of my soul. (Translation for this site.)",
    why: "Martí's simple verses became a song sung far beyond Cuba. He chose plain words on purpose, so anyone could carry them.",
    rule: { prompt: "Say where you come from in one honest line.", min: 4, max: 20 },
    src: "https://www.gutenberg.org/ebooks/search/?query=Jose+Marti" },
  { id: "summer", title: "A Summer's Day", author: "William Shakespeare", work: "Sonnet 18", year: 1609,
    text: "Shall I compare thee to a summer’s day?\nThou art more lovely and more temperate:",
    why: "Shakespeare's sonnet ends by claiming that the poem itself will keep its subject alive. Four hundred years of readers have proved him right.",
    rule: { prompt: "Compare someone you love to something that is not a season.", min: 5, max: 20, banned: ["summer", "spring", "winter", "autumn"] },
    src: "https://www.gutenberg.org/ebooks/search/?query=Shakespeare+sonnets" }
];

// Sample lines written for this project, with simulated writing histories. [author, text, days ago]
const SEEDS = {
  errand: [["M.L.", "I walked to the pharmacy for my mother and saw a boy teaching his sister to whistle.", 0.6], ["A.R.", "Returning library books, I noticed someone had pressed a leaf inside one.", 1.4]],
  feathers: [["T.K.", "That my grandfather remembers my name next summer.", 0.9], ["J.P.", "A letter, handwritten, arriving for no reason.", 2.1]],
  grass: [["S.O.", "Rain on the window, uneven, like someone deciding whether to knock.", 0.3]],
  where: [["R.D.", "Where a sentence is read slowly before anyone replies to it.", 1.1], ["L.M.", "Where the feed ends and you are allowed to be finished.", 1.8]],
  fatal: [["C.V.", "La silla no siente la espera; por eso nunca se cansa.", 3.5]],
  sincero: [["E.H.", "From a kitchen where three languages argued over one pot.", 6.2]],
  summer: [["N.B.", "You are the second cup of coffee, the one I actually taste.", 4.4]]
};

// ---------- helpers ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const words = s => (s.trim().match(/\S+/g) || []).length;
const fmt = n => n.toFixed(2);
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
const DAY = 864e5;
function rng(seed) { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

// ---------- storage ----------
const KEY = "writers-market-v1";
const store = {
  load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
  save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
};
let S = Object.assign({ lines: {}, under: {}, dwell: {}, wrote: {}, tended: {} }, store.load());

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
  const seeds = (SEEDS[id] || []).map(([who, text, ago], i) => {
    const hist = synth(text, r);
    return { who, text, hist, ts: NOW - ago * DAY, sample: true, key: `${id}-s${i}`, st: stats(hist) };
  });
  return seeds.concat((S.lines[id] || []).map((l, i) => ({ ...l, key: `${id}-u${i}`, st: stats(l.hist, l.flag) })));
}
function lastTended(id) { return Math.max(0, ...allLines(id).map(l => l.ts), S.tended[id] || 0); }
function price(id) {
  const ls = allLines(id);
  let p = 100 + ls.reduce((a, l) => a + lineValue(l.st), 0);
  p += (S.dwell[id] || 0) / 1000 * 0.05;
  p += ls.filter(l => S.under[l.key]).length * 4;
  const idle = (Date.now() - lastTended(id)) / DAY;
  p -= Math.min(Math.max(idle - 1, 0) * 3, 30);
  return p;
}
const fading = id => (Date.now() - lastTended(id)) / DAY > 3;

// history for sparklines: 24 seeded points ending at the live price
const HIST = {};
function history(id) {
  if (!HIST[id]) {
    const r = rng(id + "h"), end = price(id), pts = [];
    let v = end - 6 + r() * 4;
    for (let i = 0; i < 23; i++) { pts.push(v); v += (r() - 0.45) * 2.2; }
    HIST[id] = pts;
  }
  return HIST[id].concat([price(id)]);
}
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
      <div class="meta"><span>${ls.length} line${ls.length === 1 ? "" : "s"}</span>${fading(s.id) ? '<span class="chip dn">Fading · untended</span>' : '<span class="chip up">Tended</span>'}</div>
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

// ---------- story page ----------
let cur = null;          // current story id
let readMs = 0;          // reading time this visit
let reachedEnd = false;  // scrolled to the end of the chain
let need = 20000;        // reading time needed to unlock
let draft = null;        // { hist, t0, flag }
let replaying = null;

function renderStory(id) {
  const s = STORIES.find(x => x.id === id);
  if (!s) { location.hash = "market"; return; }
  cur = id; readMs = 0; reachedEnd = false; draft = null;
  const ls = allLines(id);
  const textWords = words(s.text) + ls.reduce((a, l) => a + words(l.text), 0);
  need = Math.min(Math.max(10000 + textWords * 220, 15000), 45000);
  const c = change(id);
  const el = $("#story");
  el.className = "story" + (fading(id) ? " fading" : "");
  el.innerHTML = `
    <div class="story-main">
      <header class="story-head"><h1>${esc(s.title)}</h1><p class="by">Opens from ${esc(s.author)}, <em>${esc(s.work)}</em> (${s.year}) · public domain</p></header>
      <blockquote class="passage"><p>${esc(s.text)}</p>${s.tr ? `<p class="tr">${esc(s.tr)}</p>` : ""}<cite><a href="${s.src}" target="_blank" rel="noopener">Read the full work on Project Gutenberg ↗</a></cite></blockquote>
      <p class="why-note">${esc(s.why)}</p>
      <h2 class="chain-h">The chain</h2>
      <p class="chain-sub">Tap a line to underline it. Underlined lines raise the story's price. Press replay to watch how a line was written.</p>
      <ol class="chain" id="chain">${ls.map(lineHTML).join("")}</ol>
      <div id="end-sentinel" aria-hidden="true"></div>
      <div id="desk-slot"></div>
    </div>
    <aside>
      <div class="panel"><h2>Care price</h2><span class="price" id="sp-price">${fmt(price(id))}</span> <span class="chg ${c >= 0 ? "up" : "dn"}">${c >= 0 ? "▲" : "▼"} ${fmt(Math.abs(c))}</span><svg class="spark" id="sp-spark" preserveAspectRatio="none" aria-hidden="true"></svg>
        <p>${fading(id) ? "Fading: nobody has tended this story in days. A slow reading or a new line will lift it." : "Tended recently."}</p></div>
      <div class="panel"><h2>Your attention here</h2><p id="sp-dwell"></p></div>
    </aside>`;
  spark($("#sp-spark"), history(id));
  updateDwell();
  renderDesk();
  new IntersectionObserver((en, obs) => { if (en[0].isIntersecting) { reachedEnd = true; obs.disconnect(); renderDesk(); } }).observe($("#end-sentinel"));
  window.scrollTo(0, 0);
}
function lineHTML(l) {
  const st = l.st;
  const info = st.noProcess ? "no visible writing process" : `${st.sec}s writing · ${st.revisions} revision${st.revisions === 1 ? "" : "s"} · ${st.pauses} pause${st.pauses === 1 ? "" : "s"}`;
  return `<li class="ln${st.noProcess ? " flag" : ""}${l.sample ? " sample" : ""}" data-key="${l.key}">
    <p class="ln-text${S.under[l.key] ? " under" : ""}" tabindex="0" role="button" aria-pressed="${!!S.under[l.key]}">${esc(l.text)}</p>
    <div class="meta"><span class="who">${esc(l.who || "Anonymous")}</span><span>${info}</span><span>+${fmt(lineValue(st))}</span><button type="button" data-replay="${l.key}">▶ Replay writing</button></div></li>`;
}

function renderDesk() {
  const slot = $("#desk-slot"); if (!slot || !cur) return;
  const s = STORIES.find(x => x.id === cur);
  if (S.wrote[cur] === today()) {
    slot.innerHTML = `<div class="done"><h2>You've added your line today.</h2><p>One line per story per day. Scarcity is the point. Come back tomorrow, or go tend a story that is fading.</p></div>`;
    return;
  }
  if (!(readMs >= need && reachedEnd)) {
    const pct = Math.min(readMs / need, 1) * 100;
    slot.innerHTML = `<div class="gate"><h2>Read first. The desk unlocks after.</h2>
      <div class="bar"><i style="width:${pct}%"></i></div>
      <p class="ui">${Math.floor(readMs / 1000)}s of ${Math.round(need / 1000)}s read${reachedEnd ? "" : " · scroll to the end of the chain"}. Time only counts while this tab is open and in view.</p></div>`;
    return;
  }
  if ($("#desk")) return;
  slot.innerHTML = `<form class="desk" id="desk" autocomplete="off">
    <h2>Your line</h2>
    <p class="constraint">${esc(s.rule.prompt)}</p>
    <label for="w-text">Write it here, by hand. Pasting is refused.</label>
    <textarea id="w-text" spellcheck="true" aria-describedby="w-checks"></textarea>
    <div class="live" aria-live="off"><div><b id="lv-sec">0s</b><span>writing time</span></div><div><b id="lv-rev">0</b><span>revisions</span></div><div><b id="lv-pau">0</b><span>pauses</span></div><div><b id="lv-val">0.00</b><span>line value</span></div></div>
    <ul class="checks" id="w-checks"></ul>
    <label for="w-who">Sign it (initials or a name)</label>
    <input id="w-who" maxlength="24" placeholder="Anonymous">
    <p><button class="btn" id="w-go" type="submit" disabled>Add my line to the chain</button></p>
  </form>`;
  const ta = $("#w-text");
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
function checks(text) {
  const r = STORIES.find(x => x.id === cur).rule, n = words(text), lo = text.toLowerCase();
  const out = [[`${r.min}–${r.max} words (now ${n})`, n >= r.min && n <= r.max]];
  if (r.banned) { const sh = r.show || r.banned; out.push([`Without the word${sh.length > 1 ? "s" : ""} “${sh.join("”, “")}”`, !r.banned.some(b => new RegExp(`\\b${b}\\b`).test(lo))]); }
  if (r.startsWith) out.push([`Begins with “Where”`, lo.trim().startsWith(r.startsWith)]);
  if (r.oneSentence) out.push(["One sentence", (text.trim().match(/[.!?](\s|$)/g) || []).length <= 1]);
  out.push(["Written with a visible process (time, pauses or revisions)", !!draft && !stats(draft.hist, draft.flag).noProcess]);
  return out;
}
function liveUpdate() {
  const ta = $("#w-text"); if (!ta) return;
  const st = draft ? stats(draft.hist.concat([[Date.now() - draft.t0, ta.value]]), draft.flag) : stats([[0, ""]]);
  $("#lv-sec").textContent = st.sec + "s";
  $("#lv-rev").textContent = st.revisions;
  $("#lv-pau").textContent = st.pauses;
  $("#lv-val").textContent = fmt(lineValue(st));
  const cs = checks(ta.value);
  $("#w-checks").innerHTML = cs.map(([t, ok]) => `<li class="${ok ? "ok" : ""}">${esc(t)}</li>`).join("");
  $("#w-go").disabled = !cs.every(c => c[1]);
}
function publish() {
  const ta = $("#w-text"); if (!draft || !ta) return;
  if (!checks(ta.value).every(c => c[1])) return;
  const line = { who: $("#w-who").value.trim() || "Anonymous", text: ta.value.trim(), hist: draft.hist, flag: draft.flag, ts: Date.now() };
  (S.lines[cur] = S.lines[cur] || []).push(line);
  S.wrote[cur] = today();
  S.tended[cur] = Date.now();
  store.save();
  const v = lineValue(stats(line.hist, line.flag));
  const id = cur; renderStory(id);
  toast(`Your line is on the chain. +${fmt(v)} care.`);
  const last = document.querySelector("#chain .ln:last-child"); if (last) last.scrollIntoView({ block: "center" });
}

function replay(key) {
  const l = allLines(cur).find(x => x.key === key); if (!l) return;
  const p = document.querySelector(`[data-key="${key}"] .ln-text`); if (!p) return;
  if (replaying) clearTimeout(replaying.t);
  const h = l.hist; let i = 0;
  p.classList.add("typing");
  const step = () => {
    p.textContent = h[i][1];
    i++;
    if (i < h.length) { const gap = Math.min(h[i][0] - h[i - 1][0], 1400) / 1.4; replaying = { t: setTimeout(step, gap) }; }
    else { p.classList.remove("typing"); p.textContent = l.text; replaying = null; }
  };
  step();
}

function toggleUnder(key) {
  if (S.under[key]) delete S.under[key]; else S.under[key] = 1;
  S.tended[cur] = Date.now(); store.save();
  const p = document.querySelector(`[data-key="${key}"] .ln-text`);
  p.classList.toggle("under", !!S.under[key]); p.setAttribute("aria-pressed", !!S.under[key]);
  $("#sp-price").textContent = fmt(price(cur));
}

function updateDwell() {
  const el = $("#sp-dwell"); if (!el) return;
  const total = Math.round((S.dwell[cur] || 0) / 1000);
  el.textContent = `${Math.floor(total / 60)}m ${total % 60}s of reading recorded here. Every minute of slow reading adds to this story's price.`;
}

document.addEventListener("click", e => {
  const r = e.target.closest("[data-replay]"); if (r) { replay(r.dataset.replay); return; }
  const t = e.target.closest(".ln-text"); if (t) toggleUnder(t.closest(".ln").dataset.key);
});
document.addEventListener("keydown", e => {
  if ((e.key === "Enter" || e.key === " ") && e.target.classList && e.target.classList.contains("ln-text")) { e.preventDefault(); toggleUnder(e.target.closest(".ln").dataset.key); }
});

// ---------- clock: reading time, drift, fading ----------
let lastTick = Date.now(), saveAt = 0;
setInterval(() => {
  const now = Date.now(), dt = Math.min(now - lastTick, 2000); lastTick = now;
  if (cur && !document.hidden && document.hasFocus()) {
    readMs += dt;
    S.dwell[cur] = (S.dwell[cur] || 0) + dt;
    if (S.dwell[cur] > 30000) S.tended[cur] = Math.max(S.tended[cur] || 0, now - 1);
    if (now - saveAt > 5000) { store.save(); saveAt = now; }
    updateDwell();
    if (!$("#desk")) renderDesk();
    const sp = $("#sp-price"); if (sp) sp.textContent = fmt(price(cur));
  }
  if (draft) liveUpdate();
}, 1000);
// prices drift slowly so the market feels alive even when nobody is writing
setInterval(() => {
  for (const s of STORIES) { const h = history(s.id); HIST[s.id] = h.slice(1, -1).concat([h[h.length - 1] + (Math.random() - 0.5) * 0.6]); }
  renderTicker();
  if (!cur) renderMarket();
}, 6000);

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
  if (b.dataset.armed) { S = { lines: {}, under: {}, dwell: {}, wrote: {}, tended: {} }; store.save(); Object.keys(HIST).forEach(k => delete HIST[k]); b.textContent = "Reset this browser's market"; delete b.dataset.armed; route(); renderTicker(); toast("Market reset in this browser."); }
  else { b.dataset.armed = 1; b.textContent = "Click again to erase your lines and reading time"; setTimeout(() => { delete b.dataset.armed; b.textContent = "Reset this browser's market"; }, 4000); }
});

renderTicker();
route();
}
