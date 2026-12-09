// Writers Market — an exchange where the only currency is reading and writing.
// Everything is stored in this browser (localStorage). No server, no AI, no tracking.
{
"use strict";

// ---------- public-domain openings ----------
const STORIES = [
  { id: "errand", genre: "Fiction", title: "The Errand", author: "Virginia Woolf", work: "Mrs Dalloway", year: 1925,
    text: "Mrs. Dalloway said she would buy the flowers herself.",
    why: "Woolf turns a small errand into a whole day of noticing. Nothing dramatic happens, and that is the point: ordinary attention is enough for literature.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Mrs+Dalloway" },
  { id: "holmes", genre: "Mystery", title: "The Woman", author: "Arthur Conan Doyle", work: "A Scandal in Bohemia", year: 1891,
    text: "To Sherlock Holmes she is always the woman.",
    why: "Doyle's stories taught millions of readers to read like detectives: slowly, for the detail that matters. Holmes loses this case, and never forgets who beat him.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Adventures+of+Sherlock+Holmes" },
  { id: "worlds", genre: "Sci-fi", title: "Intelligences Greater", author: "H. G. Wells", work: "The War of the Worlds", year: 1898,
    text: "No one would have believed in the last years of the nineteenth century that this world was being watched keenly and closely by intelligences greater than man’s and yet as mortal as his own;",
    why: "Wells helped invent science fiction by asking what it would feel like to be the ones being watched. The question has only grown more relevant.",
    src: "https://www.gutenberg.org/ebooks/search/?query=War+of+the+Worlds" },
  { id: "heart", genre: "Horror", title: "The Tell-Tale Heart", author: "Edgar Allan Poe", work: "The Tell-Tale Heart", year: 1843,
    text: "True!—nervous—very, very dreadfully nervous I had been and am; but why will you say that I am mad?",
    why: "Poe lets an unreliable narrator talk directly to you. The horror is in the voice, and in how much you are made to trust it.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Edgar+Allan+Poe" },
  { id: "alice", genre: "Fantasy", title: "Down the Bank", author: "Lewis Carroll", work: "Alice’s Adventures in Wonderland", year: 1865,
    text: "Alice was beginning to get very tired of sitting by her sister on the bank, and of having nothing to do:",
    why: "Wonderland begins with boredom. Carroll knew that a mind with nothing to do will invent a whole world.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Alice+in+Wonderland" },
  { id: "ishmael", genre: "Adventure", title: "Call Me Ishmael", author: "Herman Melville", work: "Moby-Dick", year: 1851,
    text: "Call me Ishmael.",
    why: "Three words, and a narrator invites you aboard. Moby-Dick sold poorly in Melville's lifetime; readers made it a classic later.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Moby+Dick" },
  { id: "truth", genre: "Romance", title: "A Truth Universally Acknowledged", author: "Jane Austen", work: "Pride and Prejudice", year: 1813,
    text: "It is a truth universally acknowledged, that a single man in possession of a good fortune, must be in want of a wife.",
    why: "Austen's first line is a joke told with a straight face. Two centuries later, people still argue about who is really in want of what.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Pride+and+Prejudice" },
  { id: "feathers", genre: "Poetry", title: "The Thing with Feathers", author: "Emily Dickinson", work: "Poems, Second Series", year: 1891,
    text: "“Hope” is the thing with feathers –\nThat perches in the soul –\nAnd sings the tune without the words –\nAnd never stops – at all –",
    why: "Dickinson published almost nothing in her lifetime. These lines survived because readers kept choosing to return to them after she was gone.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Emily+Dickinson+poems" },
  { id: "grass", genre: "Poetry", title: "A Spear of Summer Grass", author: "Walt Whitman", work: "Song of Myself, Leaves of Grass", year: 1892,
    text: "I loafe and invite my soul,\nI lean and loafe at my ease observing a spear of summer grass.",
    why: "Whitman treats idle looking as a serious act. Before you write, look up from the screen for a moment.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Leaves+of+Grass" },
  { id: "where", genre: "Poetry", title: "Where the Mind Is Without Fear", author: "Rabindranath Tagore", work: "Gitanjali, 35", year: 1912,
    text: "Where the mind is without fear and the head is held high;\nWhere knowledge is free;\nWhere the world has not been broken up into fragments by narrow domestic walls;",
    why: "Tagore wrote this as a prayer for his country, and it became one of the most quoted poems of the twentieth century. It asks what a free shared space would look like.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Gitanjali" },
  { id: "fatal", genre: "Poetry", title: "Lo fatal", author: "Rubén Darío", work: "Cantos de vida y esperanza", year: 1905,
    text: "Dichoso el árbol, que es apenas sensitivo,\ny más la piedra dura porque esa ya no siente,",
    tr: "Lucky the tree, which can barely feel, / and luckier the hard stone, because it no longer feels. (Translation for this site.)",
    why: "Darío, from Nicaragua, changed how poetry sounds in Spanish. Here he envies things that cannot feel, which is another way of saying how much he does.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Ruben+Dario" },
  { id: "sincero", genre: "Poetry", title: "Un hombre sincero", author: "José Martí", work: "Versos sencillos", year: 1891,
    text: "Yo soy un hombre sincero\nde donde crece la palma,\ny antes de morirme quiero\nechar mis versos del alma.",
    tr: "I am an honest man / from where the palm tree grows, / and before I die I want / to pour out the verses of my soul. (Translation for this site.)",
    why: "Martí's simple verses became a song sung far beyond Cuba. He chose plain words on purpose, so anyone could carry them.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Jose+Marti" },
  { id: "summer", genre: "Poetry", title: "A Summer's Day", author: "William Shakespeare", work: "Sonnet 18", year: 1609,
    text: "Shall I compare thee to a summer’s day?\nThou art more lovely and more temperate:",
    why: "Shakespeare's sonnet ends by claiming that the poem itself will keep its subject alive. Four hundred years of readers have proved him right.",
    src: "https://www.gutenberg.org/ebooks/search/?query=Shakespeare+sonnets" }
];
const GENRES = ["Fiction", "Mystery", "Sci-fi", "Horror", "Fantasy", "Adventure", "Romance", "Poetry"];

// Sample lines written for this project. k = key, p = parent (null = continues the opening), votes to start with.
const SEEDS = {
  errand: [
    { k: "a", p: null, who: "M.L.", text: "I walked to the pharmacy for my mother and saw a boy teaching his sister to whistle.", ago: 0.6, votes: 9 },
    { k: "b", p: null, who: "A.R.", text: "Returning library books, I noticed someone had pressed a leaf inside one.", ago: 1.4, votes: 6 },
    { k: "c", p: "a", who: "D.F.", text: "She never got the note right, but he clapped every time anyway.", ago: 0.4, votes: 4 },
    { k: "d", p: "a", who: "K.S.", text: "I bought the medicine and forgot, for a whole block, why I was in a hurry.", ago: 0.2, votes: 2 },
    { k: "e", p: "b", who: "Y.T.", text: "I left it there, for the next reader to find.", ago: 0.9, votes: 3 }],
  holmes: [
    { k: "a", p: null, who: "W.H.", text: "Watson kept her photograph in a drawer he never admitted to opening.", ago: 0.7, votes: 6 },
    { k: "b", p: "a", who: "C.E.", text: "One rainy evening the drawer was empty, and the lock had not been forced.", ago: 0.3, votes: 4 },
    { k: "c", p: null, who: "P.Q.", text: "Even Holmes, who forgot nothing useless, could not forget her voice.", ago: 1.6, votes: 3 }],
  worlds: [
    { k: "a", p: null, who: "V.K.", text: "Tonight the watchers had grown impatient, and the sky over Woking began to hum.", ago: 0.5, votes: 5 },
    { k: "b", p: "a", who: "F.N.", text: "Only the dogs seemed to understand, and they would not stop looking up.", ago: 0.2, votes: 3 }],
  heart: [
    { k: "a", p: null, who: "H.G.", text: "Listen how calmly I can tell you the whole story, and then decide.", ago: 1.2, votes: 4 }],
  alice: [
    { k: "a", p: null, who: "Z.M.", text: "so she counted the clouds until one of them counted back.", ago: 0.8, votes: 7 },
    { k: "b", p: "a", who: "L.B.", text: "It said she was number forty-one, and that forty was missing.", ago: 0.3, votes: 2 }],
  ishmael: [
    { k: "a", p: null, who: "S.D.", text: "Or don't; the sea has never needed my name to find me.", ago: 2.2, votes: 5 }],
  truth: [
    { k: "a", p: null, who: "E.B.", text: "It is a truth less often acknowledged that the wife may want something else entirely.", ago: 1.0, votes: 8 }],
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

const BUY = 5;             // tokens to buy a continuation (paid to its writer)
const PUBLISH = 100;       // tokens to publish your own story
const READ_MS = 10000;     // active reading that earns the reader 1 token
const AUTHOR_RATE = 0.10;  // tokens per minute paid to each writer whose words are being read
const IDLE = 8000;         // no scroll / move / touch / key for this long = not reading
const FONTS = { garamond: ["Garamond", '"EB Garamond", Georgia, serif'], cormorant: ["Cormorant", '"Cormorant Garamond", Georgia, serif'], sans: ["Sans", '"Jost", system-ui, sans-serif'], hand: ["Handwritten", '"Caveat", cursive'], type: ["Typewriter", '"Courier Prime", "Courier New", monospace'] };
const COLORS = { ink: "Ink", care: "Vermilion", pen: "Ink blue", moss: "Moss", plum: "Plum" };
const ME = "you";

// ---------- helpers ----------
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const words = s => (s.trim().match(/\S+/g) || []).length;
const fmt = n => n.toFixed(2);
const tok = n => (Math.round(n * 10) / 10).toFixed(1).replace(/\.0$/, "");
const DAY = 864e5, HOUR = 36e5;
function rng(seed) { let s = 0; for (const c of seed) s = (s * 31 + c.charCodeAt(0)) >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const ago = ts => { const m = (Date.now() - ts) / 6e4; return m < 1 ? "just now" : m < 60 ? `${Math.round(m)} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`; };

// ---------- storage ----------
const KEY = "writers-market-v2";
const FRESH = () => ({ lines: {}, votes: {}, owned: {}, path: {}, dwell: {}, tokens: 10, earn: 0, passes: 0, game: null, buys: [], dwellH: {}, mine: [], drafts: [], paid: {}, earnedAsAuthor: 0 });
const store = {
  load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } },
  save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
};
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
const reward = st => Math.round(st.score / 10);
function synth(text, r) { // a plausible human writing history for the sample lines
  const h = [[0, ""]]; let t = 0, cur = "";
  const ws = text.split(" ");
  ws.forEach((w, wi) => {
    if (wi && r() < 0.25) t += 1600 + r() * 2600;
    if (r() < 0.18 && w.length > 3) {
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
const allStories = () => STORIES.concat(S.mine.map(m => ({ ...m, work: "an original story", year: new Date(m.ts).getFullYear(), own: true })));
const storyOf = id => allStories().find(s => s.id === id);
const mineStory = id => S.mine.find(m => m.id === id);
const created = id => { const m = mineStory(id); return m ? m.ts : 0; };
const writerOf = l => (l.mine ? ME : l.who);
function allLines(id) {
  const r = rng(id);
  const seeds = (SEEDS[id] || []).map(d => {
    const hist = synth(d.text, r);
    return { key: `${id}-${d.k}`, parent: d.p ? `${id}-${d.p}` : null, who: d.who, text: d.text, hist, ts: NOW - d.ago * DAY, sample: true, base: d.votes, st: stats(hist) };
  });
  const mine = (S.lines[id] || []).map(l => ({ ...l, base: 0, st: stats(l.hist, l.flag) }));
  return seeds.concat(mine).map(l => ({ ...l, votes: l.base + (S.votes[l.key] || 0) }));
}
// Price at moment t, rebuilt from what actually happened up to t. Nothing moves at random.
function priceAt(id, t) {
  const c = created(id); if (c && t < c) return 0;
  const ls = allLines(id).filter(l => l.ts <= t), have = new Set(ls.map(l => l.key));
  let p = 100 + ls.reduce((a, l) => a + lineValue(l.st), 0);
  const own = mineStory(id); if (own) p += lineValue(stats(own.hist, own.flag));
  p += ls.reduce((a, l) => a + l.base, 0) * 1.5;
  const buys = S.buys.filter(b => b.ts <= t && have.has(b.key));
  p += buys.length * 1.5;
  const dh = S.dwellH[id] || {};
  p += Object.entries(dh).filter(([h]) => +h * HOUR <= t).reduce((a, [, ms]) => a + ms, 0) / 1000 * 0.05;
  const last = Math.max(c, ...ls.map(l => l.ts), ...buys.map(b => b.ts), ...Object.keys(dh).map(h => +h * HOUR).filter(x => x <= t));
  p -= Math.min(Math.max((t - last) / DAY - 1, 0) * 3, 30);
  return p;
}
const price = id => priceAt(id, Date.now());
function lastActive(id) {
  const dh = Object.keys(S.dwellH[id] || {}).map(h => +h * HOUR);
  return Math.max(created(id), ...allLines(id).map(l => l.ts), ...S.buys.filter(b => b.key.startsWith(id + "-")).map(b => b.ts), ...dh);
}
const fading = id => (Date.now() - lastActive(id)) / DAY > 3;
function history(id) { const now = Date.now(); return Array.from({ length: 25 }, (_, i) => priceAt(id, now - 7 * DAY + i * 7 * DAY / 24)); }
const change = id => { const h = history(id); return h[h.length - 1] - h[0]; };
function spark(svg, pts, w = 300, h = 60) {
  const lo = Math.min(...pts), hi = Math.max(...pts), span = hi - lo || 1;
  const xy = pts.map((v, i) => [i / (pts.length - 1) * w, h - 4 - (v - lo) / span * (h - 8)]);
  const col = pts[pts.length - 1] >= pts[0] ? "var(--care)" : "var(--down)";
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.innerHTML = `<polyline points="${xy.map(p => p.map(n => n.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`;
}
const arrow = c => `<span class="chg ${c >= 0 ? "up" : "dn"}">${c >= 0 ? "▲" : "▼"} ${fmt(Math.abs(c))}</span>`;

// ---------- paying writers ----------
// Sample writers start with what their votes have already paid them (each vote is a 5-token purchase).
function paidTo(who) {
  let base = 0;
  for (const id in SEEDS) for (const d of SEEDS[id]) if (d.who === who) base += d.votes * BUY;
  return base + (S.paid[who] || 0);
}
function pay(who, n) {
  if (!who || n <= 0) return;
  if (who === ME) { S.earnedAsAuthor += n; addTokens(n, true); }
  else S.paid[who] = (S.paid[who] || 0) + n;
}

// ---------- market page ----------
let filter = "All", sortBy = "price";
function renderTicker() {
  const items = allStories().map(s => { const c = change(s.id); return `<span class="tk"><b>${esc(s.title.toUpperCase())}</b> ${fmt(price(s.id))} <span class="${c >= 0 ? "up" : "dn"}">${c >= 0 ? "▲" : "▼"} ${fmt(Math.abs(c))}</span></span>`; }).join("");
  $("#ticker").innerHTML = items + items;
}
function renderMarket() {
  const chips = ["All", ...GENRES, "Reader-published"];
  $("#filters").innerHTML = chips.map(g => `<button type="button" class="fchip" data-genre="${esc(g)}" aria-pressed="${filter === g}">${esc(g)}</button>`).join("");
  let list = allStories().filter(s => filter === "All" || (filter === "Reader-published" ? s.own : s.genre === filter));
  const key = { price: s => -price(s.id), rising: s => -change(s.id), lines: s => -allLines(s.id).length, recent: s => -lastActive(s.id), oldest: s => s.year }[sortBy];
  list.sort((a, b) => key(a) - key(b));
  $("#board").innerHTML = list.length ? list.map(s => {
    const c = change(s.id), ls = allLines(s.id), roots = ls.filter(l => !l.parent).length;
    return `<a class="card${fading(s.id) ? " fading" : ""}${s.own ? " own" : ""}" href="#s-${s.id}">
      <div class="row"><span class="genre">${esc(s.genre)}${s.own ? " · yours" : ""}</span>${arrow(c)}</div>
      <div class="row"><h3>${esc(s.title)}</h3><span class="price">${fmt(price(s.id))}</span></div>
      <span class="by">${esc(s.author)} · ${s.year}</span>
      <svg class="spark" data-id="${s.id}" preserveAspectRatio="none" aria-hidden="true"></svg>
      <blockquote>${esc(s.text.split("\n")[0])}</blockquote>
      <div class="meta"><span>${ls.length} line${ls.length === 1 ? "" : "s"} · ${roots} branch${roots === 1 ? "" : "es"}</span>${fading(s.id) ? '<span class="chip dn">Fading · quiet for days</span>' : '<span class="chip up">Active</span>'}</div>
    </a>`;
  }).join("") : `<p class="empty">No stories in ${esc(filter)} yet. <a href="#new">Publish the first one.</a></p>`;
  document.querySelectorAll("#board .spark").forEach(svg => spark(svg, history(svg.dataset.id), 300, 44));
  // index + stats
  const ids = allStories().map(s => s.id);
  const idx = ids.map(history).reduce((acc, h) => h.map((v, i) => (acc[i] || 0) + v), []);
  const iv = idx[idx.length - 1], ic = iv - idx[0];
  $("#index-val").textContent = fmt(iv);
  $("#index-chg").textContent = `${ic >= 0 ? "▲" : "▼"} ${fmt(Math.abs(ic))}`;
  $("#index-chg").className = ic >= 0 ? "up" : "dn";
  spark($("#index-spark"), idx, 300, 120);
  $("#hero-count").textContent = ids.reduce((a, id) => a + allLines(id).length, 0);
  $("#hero-time").textContent = `${Math.round(Object.values(S.dwell).reduce((a, b) => a + b, 0) / 60000)} min`;
  // writers' earnings
  const names = new Set(Object.values(SEEDS).flat().map(d => d.who));
  const rows = [...names].map(n => [n, paidTo(n)]);
  if (S.earnedAsAuthor > 0 || Object.values(S.lines).flat().length || S.mine.length) rows.push(["You", S.earnedAsAuthor]);
  rows.sort((a, b) => b[1] - a[1]);
  $("#earners").innerHTML = rows.slice(0, 8).map(([n, v], i) => `<li${n === "You" ? ' class="me"' : ""}><span>${i + 1}. ${esc(n)}</span><b>${v % 1 ? v.toFixed(2) : v} tokens</b></li>`).join("");
}
$("#filters").addEventListener("click", e => { const b = e.target.closest("[data-genre]"); if (!b) return; filter = b.dataset.genre; renderMarket(); });
$("#sort").addEventListener("change", e => { sortBy = e.target.value; renderMarket(); });

// ---------- story page: a tree of continuations ----------
let cur = null;      // current story id
let draft = null;    // what is being typed: { t0, hist, flag, id? }
let replaying = null;
let onScreen = [];   // writers whose words are on screen (they get paid while you read)

function pathOf(id) {
  const ls = allLines(id), byKey = Object.fromEntries(ls.map(l => [l.key, l]));
  const out = []; let parent = null;
  for (const k of S.path[id] || []) { const l = byKey[k]; if (!l || l.parent !== parent) break; out.push(l); parent = k; }
  return out;
}
const tipKey = id => { const p = pathOf(id); return p.length ? p[p.length - 1].key : null; };
const childrenOf = (id, parent) => allLines(id).filter(l => l.parent === parent).sort((a, b) => b.votes - a.votes || b.ts - a.ts);
const lineStyle = l => `font-family:${(FONTS[l.font] || FONTS.garamond)[1]};color:var(--c-${COLORS[l.color] ? l.color : "ink"})`;
const info = st => st.noProcess ? "no visible writing process" : `${st.sec}s writing · ${st.revisions} revision${st.revisions === 1 ? "" : "s"} · ${st.pauses} pause${st.pauses === 1 ? "" : "s"}`;

function renderStory(id) {
  const s = storyOf(id);
  if (!s) { location.hash = "market"; return; }
  if (cur !== id) draft = null;
  cur = id;
  const own = !!s.own, c = change(id), path = pathOf(id), tip = tipKey(id), kids = childrenOf(id, tip);
  onScreen = [...new Set([own ? ME : null, ...path.map(writerOf), ...kids.map(writerOf)].filter(Boolean))];
  const el = $("#story");
  el.className = "story" + (fading(id) ? " fading" : "");
  el.innerHTML = `
    <div class="story-main">
      <header class="story-head"><p class="genre">${esc(s.genre)}</p><h1>${esc(s.title)}</h1>
        <p class="by">${own ? `An original story by ${esc(s.author)} · ${new Date(s.ts).toLocaleDateString()}` : `Opens from ${esc(s.author)}, <em>${esc(s.work)}</em> (${s.year}) · public domain`}</p></header>
      <blockquote class="passage"><p style='${own ? lineStyle(s) : ""}'>${esc(s.text)}</p>${s.tr ? `<p class="tr">${esc(s.tr)}</p>` : ""}
        ${own ? `<cite>${info(stats(s.hist, s.flag))} · <button type="button" class="linkish" data-replay="story">▶ Replay writing</button></cite>` : `<cite><a href="${s.src}" target="_blank" rel="noopener">Read the full work on Project Gutenberg ↗</a></cite>`}</blockquote>
      ${s.why ? `<p class="why-note">${esc(s.why)}</p>` : ""}
      ${own ? `<p class="perk">This is your story. You can follow any branch for free and write in it as much as you like. You earn ${AUTHOR_RATE.toFixed(2)} tokens for every minute someone reads it.</p>` : ""}

      <h2 class="chain-h">Your path</h2>
      ${path.length ? `<ol class="chain" id="chain">${path.map((l, i) => lineHTML(l, i)).join("")}</ol>`
        : `<p class="chain-sub">You haven't bought into this story yet. Pick a continuation below, or write the first line after the opening.</p>`}

      <h2 class="chain-h">${kids.length ? `Continuations from here <span class="count">${kids.length}</span>` : "No continuations here yet"}</h2>
      ${kids.length ? `<p class="chain-sub">${own ? "Follow any of them for free." : `Buying one costs ${BUY} tokens, which go to its writer. It gets your vote and joins your path, and then you can write after it.`}</p>
      <div class="opts">${kids.map(l => optHTML(l, own)).join("")}</div>` : `<p class="chain-sub">Nobody has continued from this point. Yours would be the first line.</p>`}

      <div id="desk-slot"></div>
    </div>
    <aside>
      <div class="panel"><h2>Price</h2><span class="price" id="sp-price">${fmt(price(id))}</span> ${arrow(c)}<svg class="spark" id="sp-spark" preserveAspectRatio="none" aria-hidden="true"></svg>
        <p>${fading(id) ? "Fading: nobody has read or written here in days." : "Active recently."} ${allLines(id).length} lines across all branches. <a href="#rules">How prices are set</a></p></div>
      <div class="panel"><h2>Reading here</h2><p id="sp-dwell"></p></div>
    </aside>`;
  spark($("#sp-spark"), history(id));
  updateDwell();
  renderDesk();
}
function lineHTML(l, i) {
  return `<li class="ln${l.st.noProcess ? " flag" : ""}${l.sample ? " sample" : ""}" data-key="${l.key}">
    <p class="ln-text" style='${lineStyle(l)}'>${esc(l.text)}</p>
    <div class="meta"><span class="who">${esc(l.who || "Anonymous")}${l.mine ? " (you)" : ""}</span><span>${info(l.st)}</span><span>${l.votes} vote${l.votes === 1 ? "" : "s"}</span>
    <button type="button" data-replay="${l.key}">▶ Replay writing</button><button type="button" data-cut="${i}">Branch from here</button></div></li>`;
}
function optHTML(l, own) {
  const owned = !!S.owned[l.key] || own, n = childrenOf(cur, l.key).length;
  return `<div class="opt" data-key="${l.key}">
    <p class="ln-text" style='${lineStyle(l)}'>${esc(l.text)}</p>
    <div class="meta"><span class="who">${esc(l.who || "Anonymous")}${l.mine ? " (you)" : ""}</span><span>${l.votes} vote${l.votes === 1 ? "" : "s"}</span><span>${n} continuation${n === 1 ? "" : "s"} after it</span><button type="button" data-replay="${l.key}">▶ Replay</button></div>
    <button class="btn ${owned ? "ghost" : ""}" type="button" data-buy="${l.key}">${owned ? "Follow this path" : (S.passes || 0) > 0 ? "Buy · use a line pass" : `Buy · ${BUY} tokens`}</button></div>`;
}

// ---------- the writing desk (shared by lines and new stories) ----------
function styler() {
  return `<div class="styler">
    <fieldset><legend>Font</legend>${Object.entries(FONTS).map(([k, [name, css]], i) => `<label class="pill"><input type="radio" name="w-font" value="${k}" ${i ? "" : "checked"}><span style='font-family:${css}'>${name}</span></label>`).join("")}</fieldset>
    <fieldset><legend>Color</legend>${Object.entries(COLORS).map(([k, name], i) => `<label class="swatch" title="${name}"><input type="radio" name="w-color" value="${k}" ${i ? "" : "checked"}><span style="background:var(--c-${k})"></span><em>${name}</em></label>`).join("")}</fieldset>
  </div>`;
}
const liveHTML = label => `<div class="live" aria-live="off"><div><b id="lv-sec">0s</b><span>writing time</span></div><div><b id="lv-rev">0</b><span>revisions</span></div><div><b id="lv-pau">0</b><span>pauses</span></div><div><b id="lv-tok">+0</b><span>${label}</span></div></div><ul class="checks" id="w-checks"></ul>`;
function wireDesk(form, onSubmit) {
  const ta = $("#w-text", form);
  const applyStyle = () => { const f = $("[name=w-font]:checked", form).value, c = $("[name=w-color]:checked", form).value; ta.style.fontFamily = FONTS[f][1]; ta.style.color = `var(--c-${c})`; };
  form.addEventListener("change", e => { if (e.target.name === "w-font" || e.target.name === "w-color") applyStyle(); });
  ta.addEventListener("paste", e => { e.preventDefault(); if (draft) draft.flag = true; toast("Pasting is refused here. Write it yourself."); });
  ta.addEventListener("drop", e => { e.preventDefault(); toast("Dropping text is refused here."); });
  ta.addEventListener("input", () => {
    const t = Date.now();
    if (!draft) draft = { t0: t, hist: [[0, ""]], flag: false };
    draft.hist.push([t - draft.t0, ta.value]);
    liveUpdate();
  });
  form.addEventListener("submit", e => { e.preventDefault(); onSubmit(); });
  $("#w-save", form).addEventListener("click", saveDraft);
  // resume a saved draft, if one was opened
  const d = S.drafts.find(x => x.id === S.openDraft);
  if (d && ((d.kind === "story" && form.id === "newform") || (d.kind === "line" && d.story === cur && d.parent === tipKey(cur)))) {
    ta.value = d.text;
    $(`[name=w-font][value=${d.font}]`, form).checked = true; $(`[name=w-color][value=${d.color}]`, form).checked = true;
    if ($("#w-title", form)) { $("#w-title", form).value = d.title || ""; $("#w-genre", form).value = d.genre || GENRES[0]; }
    $("#w-who", form).value = d.who || "";
    const last = d.hist[d.hist.length - 1][0];
    draft = { id: d.id, t0: Date.now() - last - 6000, hist: d.hist.slice(), flag: d.flag };
    S.openDraft = null; store.save();
    toast("Draft opened. Your writing history picks up where you left off.");
  }
  applyStyle(); liveUpdate();
}
function renderDesk() {
  const slot = $("#desk-slot"); if (!slot || !cur || $("#desk")) return;
  const tip = tipKey(cur), after = tip ? allLines(cur).find(l => l.key === tip) : null, s = storyOf(cur);
  slot.innerHTML = `<form class="desk" id="desk" autocomplete="off">
    <h2>Write what comes next</h2>
    <p class="ui cont-label">${after ? `Continuing after ${esc(after.who || "Anonymous")}'s line:` : "Continuing straight after the opening:"}</p>
    <blockquote class="cont" style='${after ? lineStyle(after) : s.own ? lineStyle(s) : ""}'>${esc(after ? after.text : s.text)}</blockquote>
    ${styler()}
    <label for="w-text">Write it here, by hand. Pasting is refused.</label>
    <textarea id="w-text" spellcheck="true"></textarea>
    ${liveHTML("tokens you'll earn")}
    <label for="w-who">Sign it (initials or a name)</label>
    <input id="w-who" maxlength="24" placeholder="Anonymous">
    <p class="actions"><button class="btn" id="w-go" type="submit" disabled>Add my line</button><button class="btn ghost" id="w-save" type="button" disabled>Save draft</button></p>
  </form>`;
  wireDesk($("#desk"), publishLine);
}
function checks(text) {
  const n = words(text), isStory = !!$("#newform");
  const out = isStory ? [[`Title (${($("#w-title").value.trim() || "none yet")})`, $("#w-title").value.trim().length > 1], [`Opening of 15–200 words (now ${n})`, n >= 15 && n <= 200]] : [[`3–60 words (now ${n})`, n >= 3 && n <= 60]];
  out.push(["Written with a visible process (time, pauses or revisions)", !!draft && !stats(draft.hist, draft.flag).noProcess]);
  if (isStory) out.push([`${PUBLISH} tokens to publish (you have ${tok(S.tokens)})`, S.tokens >= PUBLISH]);
  return out;
}
function liveUpdate() {
  const ta = $("#w-text"); if (!ta) return;
  const st = draft ? stats(draft.hist.concat([[Date.now() - draft.t0, ta.value]]), draft.flag) : stats([[0, ""]]);
  $("#lv-sec").textContent = st.sec + "s"; $("#lv-rev").textContent = st.revisions; $("#lv-pau").textContent = st.pauses;
  $("#lv-tok").textContent = $("#newform") ? fmt(lineValue(st)) : "+" + reward(st);
  const cs = checks(ta.value);
  $("#w-checks").innerHTML = cs.map(([t, ok]) => `<li class="${ok ? "ok" : ""}">${esc(t)}</li>`).join("");
  $("#w-go").disabled = !cs.every(c => c[1]);
  $("#w-save").disabled = !ta.value.trim();
}
const styleOf = () => ({ font: $("[name=w-font]:checked").value, color: $("[name=w-color]:checked").value });
function dropDraft() { if (draft && draft.id) S.drafts = S.drafts.filter(d => d.id !== draft.id); if (S.openDraft === (draft && draft.id)) S.openDraft = null; }

function publishLine() {
  const ta = $("#w-text"); if (!draft || !ta || !checks(ta.value).every(c => c[1])) return;
  const id = cur, n = (S.lines[id] || []).length;
  const line = { key: `${id}-u${n}`, parent: tipKey(id), who: $("#w-who").value.trim() || "Anonymous", mine: true, text: ta.value.trim(), hist: draft.hist, flag: draft.flag, ts: Date.now(), ...styleOf() };
  (S.lines[id] = S.lines[id] || []).push(line);
  S.owned[line.key] = 1;
  S.path[id] = pathOf(id).map(l => l.key).concat([line.key]);
  const got = reward(stats(line.hist, line.flag));
  addTokens(got);
  dropDraft(); store.save(); draft = null;
  renderStory(id);
  toast(got ? `Your line is in. +${got} tokens for the work you put into it.` : "Your line is in.");
  const last = document.querySelector("#chain .ln:last-child"); if (last) last.scrollIntoView({ block: "center" });
}
function saveDraft() {
  const ta = $("#w-text"); if (!ta || !ta.value.trim()) return;
  const isStory = !!$("#newform");
  const d = { id: (draft && draft.id) || "d" + Date.now().toString(36), kind: isStory ? "story" : "line", text: ta.value, hist: draft ? draft.hist : [[0, ta.value]], flag: draft ? draft.flag : true, ts: Date.now(), who: $("#w-who").value.trim(), ...styleOf() };
  if (isStory) Object.assign(d, { title: $("#w-title").value.trim(), genre: $("#w-genre").value });
  else Object.assign(d, { story: cur, parent: tipKey(cur), pathKeys: pathOf(cur).map(l => l.key) });
  S.drafts = S.drafts.filter(x => x.id !== d.id).concat([d]);
  if (draft) draft.id = d.id;
  S.openDraft = d.id;
  store.save();
  toast("Draft saved. Find it any time under Drafts.");
}

function buy(key) {
  const id = cur, own = !!mineStory(id);
  if (!S.owned[key] && !own) {
    const usePass = (S.passes || 0) > 0;
    if (!usePass && S.tokens < BUY) { toast(`You need ${BUY} tokens. Keep reading, or win a line pass in the word game.`); bumpHud(true); return; }
    const l = allLines(id).find(x => x.key === key);
    if (usePass) S.passes -= 1; else addTokens(-BUY);
    pay(writerOf(l), BUY);
    S.owned[key] = 1;
    S.votes[key] = (S.votes[key] || 0) + 1;
    S.buys.push({ key, ts: Date.now() });
    toast(`Bought. ${BUY} tokens went to ${l.who || "its writer"}, and the line joins your path.`);
  }
  S.path[id] = pathOf(id).map(l => l.key).concat([key]);
  store.save(); renderStory(id);
  const last = document.querySelector("#chain .ln:last-child"); if (last) last.scrollIntoView({ block: "center", behavior: "smooth" });
}
function cut(i) { S.path[cur] = pathOf(cur).slice(0, i + 1).map(l => l.key); store.save(); renderStory(cur); toast("Path cut back. Choose a different continuation, or write your own here."); }

function replay(key) {
  const own = key === "story" ? mineStory(cur) : null;
  const l = own || allLines(cur).find(x => x.key === key); if (!l) return;
  const p = own ? $(".passage p") : document.querySelector(`[data-key="${key}"] .ln-text`); if (!p) return;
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

// ---------- publish your own story ----------
// The study: first a view of the whole room (window, your bookshelf, the desk), then the desk itself.
const GENRE_INK = { Fiction: "#7a2b22", Mystery: "#27344a", "Sci-fi": "#3d5a5c", Horror: "#3a1717", Fantasy: "#4e2a44", Adventure: "#a8742a", Romance: "#8d4a2f", Poetry: "#2f4a35" };
function skyNow() {
  const h = new Date().getHours();
  if (h >= 7 && h < 17) return { cls: "day", bg: "linear-gradient(180deg,#7fb6e0 0%,#bfdcee 70%,#e8f1e8 100%)" };
  if (h >= 17 && h < 20 || h >= 5 && h < 7) return { cls: "dusk", bg: "linear-gradient(180deg,#2c3766 0%,#8a5a78 45%,#e0875a 78%,#f3c27c 100%)" };
  return { cls: "night", bg: "linear-gradient(180deg,#0b1229 0%,#1b2650 70%,#2c3a6a 100%)" };
}
function windowHTML() {
  const sky = skyNow(), r = rng("stars");
  const stars = sky.cls === "day" ? "" : Array.from({ length: 26 }, () => `<i style="left:${(r() * 100).toFixed(1)}%;top:${(r() * 70).toFixed(1)}%;opacity:${(0.4 + r() * 0.6).toFixed(2)}"></i>`).join("");
  return `<div class="win ${sky.cls}" aria-hidden="true"><div class="sky" style="background:${sky.bg}">${stars}<span class="orb"></span><span class="roofs"></span></div><span class="panes"></span><span class="curtain l"></span><span class="curtain r"></span><span class="sill"></span></div>`;
}
function myShelfHTML() {
  const mine = S.mine.slice().sort((a, b) => a.ts - b.ts), r = rng("spines");
  const slots = Math.max(16, Math.ceil((mine.length + 2) / 8) * 8);
  let books = mine.map(m => `<a class="spine" href="#s-${m.id}" title="${esc(m.title)} · ${esc(m.genre)}" style="background:${GENRE_INK[m.genre] || "#5a3b26"};height:${(82 + r() * 16).toFixed(0)}%"><span>${esc(m.title)}</span></a>`).join("");
  for (let i = mine.length; i < slots; i++) books += `<span class="slot${i === mine.length ? " next" : ""}">${i === mine.length ? "<em>your next book</em>" : ""}</span>`;
  const rows = []; const items = books.match(/<(a|span) class="(spine|slot)[\s\S]*?<\/\1>/g) || [];
  for (let i = 0; i < items.length; i += 8) rows.push(`<div class="myshelf-row">${items.slice(i, i + 8).join("")}</div>`);
  return `<div class="myshelf"><p class="plaque">${mine.length ? `Your shelf · ${mine.length} published` : "Your shelf · every story you publish becomes a book here"}</p>${rows.join("")}</div>`;
}
function renderNew(stage) {
  cur = null; onScreen = [];
  const pending = S.drafts.find(d => d.id === S.openDraft && d.kind === "story");
  stage = stage || (pending ? "desk" : "room");
  if (stage === "room") {
    $("#new-slot").innerHTML = `
    <div class="room" id="room">
      <div class="room-wall">${windowHTML()}${myShelfHTML()}</div>
      <div class="room-floor" aria-hidden="true"></div>
      <div class="room-glow" aria-hidden="true"></div>
      <div class="room-title"><h1>Your study</h1><p>Publish your own story for ${PUBLISH} tokens. Walk to the desk to start writing.</p></div>
      <button type="button" class="room-desk" id="go-desk" aria-label="Walk to the desk">
        <span class="rd-lamp"></span><span class="rd-book"></span><span class="rd-cup"></span><span class="rd-top"></span><span class="rd-front"></span><span class="rd-leg l"></span><span class="rd-leg r"></span><span class="rd-chair"></span>
      </button>
      <p class="room-hint">Click the desk to walk over</p>
    </div>`;
    $("#go-desk").addEventListener("click", () => {
      const room = $("#room"); room.classList.add("zoom");
      setTimeout(() => { renderNew("desk"); window.scrollTo({ top: $("#studio").getBoundingClientRect().top + scrollY - 10 }); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 750);
    });
    return;
  }
  $("#new-slot").innerHTML = `
  <div class="studio${pending ? " open" : ""}" id="studio">
    <div class="wall">
      <div class="wall-scene" aria-hidden="false">${windowHTML()}${myShelfHTML()}</div>
      <button type="button" class="step-back" id="step-back">← Step back from the desk</button>
    </div>
    <div class="glow" aria-hidden="true"></div>
    <div class="desktop">
    <svg class="lamp" viewBox="0 0 220 260" aria-hidden="true">
      <defs><linearGradient id="brass" x1="0" x2="1"><stop offset="0" stop-color="#8a6326"/><stop offset=".5" stop-color="#e0b25a"/><stop offset="1" stop-color="#8a6326"/></linearGradient>
      <linearGradient id="shade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#2e5a3f"/><stop offset="1" stop-color="#173826"/></linearGradient></defs>
      <ellipse cx="80" cy="246" rx="62" ry="12" fill="#2b1a0f" opacity=".5"/>
      <rect x="30" y="226" width="100" height="18" rx="9" fill="url(#brass)"/>
      <path d="M78 228 L92 120 L150 70" stroke="url(#brass)" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="92" cy="120" r="8" fill="url(#brass)"/>
      <path d="M118 40 Q150 20 196 60 L176 96 Q150 70 104 74 Z" fill="url(#shade)"/>
      <path d="M104 74 Q150 70 176 96" stroke="#e0b25a" stroke-width="4" fill="none"/>
      <ellipse cx="140" cy="88" rx="22" ry="7" fill="#ffe2a8" transform="rotate(28 140 88)"/>
    </svg>
      <div class="props" aria-hidden="true"><span class="cup"></span><span class="pen"></span><span class="paper"></span></div>
      <button type="button" class="nb-closed" id="nb-open" aria-label="Open the notebook to see your stories and start writing">
        <span class="nb-band"></span><span class="nb-label"><em>My Stories</em><small>${S.mine.length} published · ${S.drafts.filter(d => d.kind === "story").length} in drafts</small></span>
      </button>
      <p class="nb-hint" id="nb-hint">Tap the notebook to open it</p>
      <div class="nb-spread" id="nb-spread"></div>
    </div>
  </div>`;
  $("#nb-open").addEventListener("click", openNotebook);
  $("#step-back").addEventListener("click", () => { draft = null; S.openDraft = null; store.save(); renderNew("room"); });
  if (pending) openNotebook();
}
function openNotebook() {
  const studio = $("#studio"); studio.classList.add("open");
  const mine = S.mine.slice().sort((a, b) => b.ts - a.ts), ds = S.drafts.filter(d => d.kind === "story").sort((a, b) => b.ts - a.ts);
  $("#nb-spread").innerHTML = `<form class="spread" id="newform" autocomplete="off">
    <div class="page left">
      <button type="button" class="nb-close" id="nb-close">Close notebook</button>
      <h2>Your stories</h2>
      ${mine.length ? `<ul class="nb-list">${mine.map(m => `<li><a href="#s-${m.id}"><b>${esc(m.title)}</b><span>${esc(m.genre)} · ${fmt(price(m.id))} · ${allLines(m.id).length} lines</span></a></li>`).join("")}</ul>` : `<p class="nb-empty">Nothing published yet. Your first story starts on the next page.</p>`}
      ${ds.length ? `<h3>Drafts</h3><ul class="nb-list">${ds.map(d => `<li><button type="button" data-open="${d.id}"><b>${esc(d.title || "Untitled")}</b><span>${esc(d.genre || "")} · saved ${ago(d.ts)}</span></button></li>`).join("")}</ul>` : ""}
      <h2 class="nb-new">A new story</h2>
      <label for="w-title">Title</label><input id="w-title" maxlength="60" placeholder="Name your story">
      <label for="w-genre">Genre</label><select id="w-genre">${GENRES.map(g => `<option>${g}</option>`).join("")}</select>
      ${styler()}
      <label for="w-who">Your name as the author</label><input id="w-who" maxlength="24" placeholder="Anonymous">
    </div>
    <div class="page right">
      <label for="w-text" class="nb-write">Write the opening here, by hand. Pasting is refused.</label>
      <textarea id="w-text" spellcheck="true" placeholder="Once…"></textarea>
      ${liveHTML("starting value")}
      <p class="actions"><button class="btn" id="w-go" type="submit" disabled>Publish for ${PUBLISH} tokens</button><button class="btn ghost" id="w-save" type="button" disabled>Save draft</button></p>
    </div>
  </form>`;
  const f = $("#newform");
  $("#w-title", f).addEventListener("input", liveUpdate);
  $("#nb-close").addEventListener("click", () => { draft = null; S.openDraft = null; store.save(); renderNew("desk"); });
  wireDesk(f, publishStory);
  setTimeout(() => window.scrollTo({ top: $("#nb-spread").getBoundingClientRect().top + scrollY - 20, behavior: "smooth" }), 60);
}
function publishStory() {
  const ta = $("#w-text"); if (!draft || !checks(ta.value).every(c => c[1])) return;
  const id = "m" + Date.now().toString(36);
  S.mine.push({ id, title: $("#w-title").value.trim(), genre: $("#w-genre").value, author: $("#w-who").value.trim() || "Anonymous", text: ta.value.trim(), hist: draft.hist, flag: draft.flag, ts: Date.now(), ...styleOf() });
  addTokens(-PUBLISH);
  dropDraft(); draft = null; store.save();
  location.hash = "s-" + id;
  toast("Published. It's on the market now, and every minute someone reads it pays you.");
}

// ---------- drafts ----------
function renderDrafts() {
  cur = null; onScreen = [];
  const ds = S.drafts.slice().sort((a, b) => b.ts - a.ts);
  $("#drafts-list").innerHTML = ds.length ? ds.map(d => {
    const where = d.kind === "story" ? `New story${d.title ? `: “${esc(d.title)}”` : ""} · ${esc(d.genre || "")}` : `Line in “${esc((storyOf(d.story) || {}).title || "a story")}”`;
    const st = stats(d.hist, d.flag);
    return `<li class="draft"><p class="genre">${where}</p><p class="ln-text" style='${lineStyle(d)}'>${esc(d.text.length > 240 ? d.text.slice(0, 240) + "…" : d.text)}</p>
      <div class="meta"><span>Saved ${ago(d.ts)}</span><span>${info(st)}</span></div>
      <p class="actions"><button class="btn" type="button" data-open="${d.id}">Keep writing</button><button class="btn ghost" type="button" data-del="${d.id}">Delete</button></p></li>`;
  }).join("") : `<li class="empty">No drafts yet. Press “Save draft” while writing a line or a story, and it will wait here.</li>`;
}
function openDraft(id) {
  const d = S.drafts.find(x => x.id === id); if (!d) return;
  S.openDraft = id; store.save(); draft = null;
  if (d.kind === "story") { if (location.hash === "#new") renderNew(); else location.hash = "new"; return; }
  S.path[d.story] = d.pathKeys || [];
  store.save();
  if (location.hash === "#s-" + d.story) { const desk = $("#desk"); if (desk) desk.remove(); renderStory(d.story); } else location.hash = "s-" + d.story;
  setTimeout(() => { const desk = $("#desk"); if (desk) desk.scrollIntoView({ block: "start", behavior: "smooth" }); }, 100);
}

// ---------- word game: fill in the blank ----------
// Rated in the browser by fixed, visible rules (no AI): does the word fit the grammar of the blank,
// and how far is it from the answers most people give?
const PROMPTS = [
  { s: "The house was ___, but he liked it.", pos: "adj", common: ["small", "old", "ugly", "tiny", "cold", "dirty", "messy", "crooked", "broken", "empty"], bold: ["apologetic", "sideways", "haunted", "unfinished", "sulking", "seasick"] },
  { s: "Her voice was as ___ as a winter morning.", pos: "adj", common: ["cold", "cool", "clear", "crisp", "sharp", "quiet", "soft", "bright"], bold: ["unhurried", "honest", "stubborn", "rationed", "polite", "blank"] },
  { s: "The letter was ___ by the time it reached her.", pos: "adj", common: ["wet", "torn", "late", "crumpled", "old", "opened", "damp", "yellow"], bold: ["outdated", "forgiven", "unnecessary", "famous", "homesick", "sunburned"] },
  { s: "He wrote her a ___ poem and never sent it.", pos: "adj", common: ["love", "short", "long", "sad", "beautiful", "secret", "little"], bold: ["furious", "waterproof", "itemized", "cowardly", "accidental", "unrhymed"] },
  { s: "The moon looked ___ tonight.", pos: "adj", common: ["bright", "full", "big", "beautiful", "orange", "huge", "lonely", "pale"], bold: ["unconvinced", "overdressed", "borrowed", "embarrassed", "unpaid", "rehearsed"] },
  { s: "The coffee was ___ enough to keep a secret.", pos: "adj", common: ["strong", "hot", "bitter", "dark", "black", "warm"], bold: ["discreet", "loyal", "patient", "trustworthy", "shy", "sworn"] },
  { s: "It was a ___ town where nobody locked their doors.", pos: "adj", common: ["small", "quiet", "little", "sleepy", "safe", "friendly", "peaceful"], bold: ["forgetful", "trusting", "overconfident", "sunburned", "gossipy", "absentminded"] },
  { s: "She wore a ___ coat that had belonged to her grandmother.", pos: "adj", common: ["red", "old", "long", "warm", "wool", "black", "heavy", "blue"], bold: ["opinionated", "mended", "victorious", "homesick", "unrepentant", "famous"] },
  { s: "The ___ dog refused to come inside.", pos: "adj", common: ["big", "little", "old", "wet", "muddy", "stubborn", "black", "small"], bold: ["philosophical", "offended", "retired", "conflicted", "dramatic", "unemployed"] },
  { s: "After the storm, the street felt strangely ___.", pos: "adj", common: ["quiet", "calm", "empty", "silent", "clean", "peaceful", "still"], bold: ["apologetic", "rinsed", "newborn", "embarrassed", "polite", "unfinished"] },
  { s: "Grandpa told the most ___ stories at dinner.", pos: "adj", common: ["funny", "long", "interesting", "boring", "amazing", "strange", "old"], bold: ["unreliable", "contagious", "illegal", "unrepeatable", "overcooked", "suspicious"] },
  { s: "The library was ___ and smelled of old paper.", pos: "adj", common: ["quiet", "dusty", "old", "dark", "big", "cold", "empty"], bold: ["drowsy", "unhurried", "conspiratorial", "forgiving", "thoughtful", "gossipy"] },
  { s: "He gave a ___ smile and left the room.", pos: "adj", common: ["small", "big", "sad", "little", "weak", "quick", "faint", "warm"], bold: ["borrowed", "rehearsed", "expired", "secondhand", "unconvincing", "folded"] },
  { s: "The sky turned ___ just before the rain.", pos: "adj", common: ["gray", "grey", "dark", "black", "purple", "green", "orange"], bold: ["nervous", "bruised", "sulky", "undecided", "theatrical", "sheepish"] },
  { s: "It was the most ___ wedding anyone could remember.", pos: "adj", common: ["beautiful", "expensive", "fun", "amazing", "big", "perfect", "romantic"], bold: ["chaotic", "waterlogged", "accidental", "honest", "haunted", "unrehearsed"] }
];
const POS_NAME = { adj: "a describing word (adjective)", noun: "a thing or person (noun)", past: "an action in the past tense", adv: "a word describing how (adverb)" };
const FUNCTION = new Set("the a an and or but of to in on at by for with from as is are was were be been it its he she they we you i me him her them my your our their this that these those not no yes so if then than very just too also only".split(" "));
const ADJ = new Set("good new first last long great little own other old right big high different small large next early young important few public bad same able late hard real best better sure free full special clear whole strong easy close dark short white black red blue green gray grey brown yellow pink purple quiet loud soft warm cold hot cool wet dry happy sad angry tired lonely strange odd quick slow bright pale empty heavy light thin thick deep shallow sweet bitter sour rich poor brave kind cruel calm wild gentle rough smooth sharp dull clean dirty tiny huge broken lost secret silent golden silver hollow plain fresh stale ancient modern busy lazy proud shy bold weak tender fierce honest polite rude cheap simple tall narrow wide round square flat crooked tidy messy ugly pretty beautiful lovely handsome fair true false fake late early dead alive awake asleep afraid alone glad nervous jealous curious anxious gentle humble eager giant sick sore blind deaf mad glad grim keen vast dim".split(" "));
const looksAdj = w => ADJ.has(w) || /(ous|ful|less|ive|ish|able|ible|ic|al)$/.test(w) && !/(animal|signal|metal|petal|pedal|medal|crystal|festival|hospital|capital|arrival|music|magic|traffic|picnic|clinic|attic|olive|detective|table|cable|bible|fable|bubble|candle|dish|fish|wish|radish|relish|polish|parish)$/.test(w) || [...ADJ].some(a => a.length >= 4 && w.length > a.length + 1 && w.endsWith(a));
const ADV = new Set("late early fast soon again home alone always never often seldom rarely almost backwards forwards sideways twice once together apart well hard straight away aloud abroad indoors outdoors upstairs downstairs".split(" "));
const IRREG = new Set("ran went fell sang swam flew drove rode crept wept slept spoke broke woke wrote rose froze stole chose grew threw knew drew blew came became sat stood took shook made said told sold held felt left kept meant met paid read led fed fought thought brought bought caught taught sought struck hung swung stung spun won began rang sank shrank drank stank sprang ate saw gave forgave hid bit lit slid stuck dug fled leapt lept dreamt dreamed knelt spilt burnt learnt".split(" "));
const FREQ = new Set("time person year way day thing man world life hand part child eye woman place work week case point government company number group problem fact house door room water night light money story book word home city dog cat car road tree sky sun moon rain snow wind fire food bread coffee box bag table chair window wall floor bed love heart head face voice friend family mother father girl boy school letter paper picture music song bell clock sign mirror ball toy bone garden flower river sea ocean forest hill mountain star walked ran went came looked turned said told knocked hit fell beat played moved".split(" "));
function rateWord(raw, p) {
  const w = raw.trim().toLowerCase();
  const notes = [];
  if (!/^[a-z][a-z'-]{1,24}$/.test(w)) return { sense: 0, creative: 0, notes: ["Use a single real word, letters only."] };
  if (/(.)\1\1/.test(w) || !/[aeiouy]/.test(w)) return { sense: 0, creative: 0, notes: ["That doesn't look like a word."] };
  if (FUNCTION.has(w)) return { sense: 1, creative: 0, notes: ["A small grammar word can't carry the blank."] };
  const known = p.common.includes(w) || p.bold.includes(w);
  let fit = 0; // 0 = unsure, 1 = probably, 2 = clearly
  if (known) fit = 2;
  else if (p.pos === "adj") fit = ADJ.has(w) ? 2 : looksAdj(w) ? 1 : FREQ.has(w) ? -1 : /(ous|ful|less|ive|able|ible|al|ic|ish|y|ed|ent|ant|ary|some|like)$/.test(w) ? 1 : /ly$/.test(w) ? -1 : 0;
  else if (p.pos === "adv") fit = ADV.has(w) ? 2 : /ly$/.test(w) ? 2 : /(ward|wards|ways|wise)$/.test(w) ? 1 : -1;
  else if (p.pos === "past") fit = IRREG.has(w) ? 2 : /ed$/.test(w) ? 2 : /(ing|ly)$/.test(w) ? -1 : -1;
  else if (p.pos === "noun") fit = looksAdj(w) ? -1 : /ly$/.test(w) && !/(belly|lily|fly|family|ally|jelly|bully|holly)$/.test(w) ? -1 : /(ed|ing)$/.test(w) && !/(bed|sled|shed|seed|weed|need|thing|ring|king|wing|string|spring|ceiling|building|wedding|pudding|painting|evening|morning)$/.test(w) ? 0 : /(tion|ness|ment|ity|er|or|ist|ism|ship|hood|ure|ance|ence|age|dom|ery|let|ette)$/.test(w) || FREQ.has(w) ? 2 : 1;
  let sense = { 2: 10, 1: 7, 0: 5, "-1": 2 }[fit];
  notes.push(fit >= 2 ? `Fits: the blank needs ${POS_NAME[p.pos]}, and this is one.` : fit === 1 ? `Probably fits: it looks like ${POS_NAME[p.pos]}.` : fit === 0 ? `Not sure it fits: the blank needs ${POS_NAME[p.pos]}.` : `Doesn't fit: the blank needs ${POS_NAME[p.pos]}.`);
  let creative;
  if (p.common.includes(w)) { creative = 2 + (p.common.length - p.common.indexOf(w)) % 2; notes.push("One of the answers most people give."); }
  else if (p.bold.includes(w)) { creative = 9; notes.push("A surprising choice that still works."); }
  else if (FREQ.has(w) || ADJ.has(w) && w.length < 6) { creative = 5; notes.push("An everyday word, used somewhere new."); }
  else { creative = Math.min(10, 6 + (w.length >= 8 ? 2 : 0) + (w.length >= 11 ? 1 : 0) + (/-/.test(w) ? 1 : 0)); notes.push("An unusual word for this sentence."); }
  if (sense < 5) { creative = Math.min(creative, sense + 1); notes.push("Creativity only counts when the word makes sense."); }
  return { sense, creative, notes };
}
const today = () => { const d = new Date(); return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
function gameState() { if (!S.game || S.game.day !== today()) S.game = { day: today(), done: {}, streak: (S.game && S.game.streak) || 0 }; return S.game; }
let gi = null; // current prompt index
function nextPrompt() { const g = gameState(); const left = PROMPTS.map((_, i) => i).filter(i => !(i in g.done)); return left.length ? left[Math.floor(Math.random() * left.length)] : null; }
function renderGame() {
  cur = null; onScreen = [];
  const g = gameState(), done = Object.keys(g.done).length;
  if (gi === null || gi in g.done) gi = nextPrompt();
  const box = $("#game-box");
  if (gi === null) { box.innerHTML = `<div class="g-card"><h2>That's every sentence for today.</h2><p>You played ${done} of ${PROMPTS.length}. New sentences unlock tomorrow. You have ${S.passes || 0} line pass${S.passes === 1 ? "" : "es"} to spend in the market.</p><a class="btn" href="#market">Go to the market</a></div>`; return; }
  const p = PROMPTS[gi], [a, b] = p.s.split("___");
  box.innerHTML = `<form class="g-card" id="g-form" autocomplete="off">
    <p class="genre">Sentence ${done + 1} of ${PROMPTS.length} today · fill it with an adjective</p>
    <p class="g-sentence">${esc(a)}<label class="g-blank"><span class="sr">Your word</span><input id="g-word" maxlength="25" autocapitalize="off" spellcheck="false"></label>${esc(b)}</p>
    <p class="g-help">One adjective: the describing word that fits, but that nobody else would think of. Pasting is refused.</p>
    <p class="actions"><button class="btn" type="submit">Rate my word</button></p>
  </form>`;
  const inp = $("#g-word"); inp.addEventListener("paste", e => { e.preventDefault(); toast("Type it yourself."); }); inp.focus({ preventScroll: true });
  $("#g-form").addEventListener("submit", e => { e.preventDefault(); playWord(inp.value); });
}
function playWord(word) {
  const p = PROMPTS[gi], r = rateWord(word, p), g = gameState();
  if (!word.trim()) return;
  const total = r.sense * 0.6 + r.creative * 0.4;
  const earn = r.sense >= 5 ? Math.round(total / 2) : 0, pass = r.sense >= 7 && r.creative >= 8;
  g.done[gi] = { w: word.trim(), ...r }; g.streak = earn ? g.streak + 1 : 0;
  if (earn) addTokens(earn);
  if (pass) S.passes = (S.passes || 0) + 1;
  store.save(); renderHud();
  const filled = p.s.replace("___", `<mark>${esc(word.trim())}</mark>`);
  const others = p.common.slice(0, 2).concat(p.bold.slice(0, 2));
  $("#game-box").innerHTML = `<div class="g-card">
    <p class="g-sentence done">${filled.split(/(<mark>.*<\/mark>)/).map((x, i) => i % 2 ? x : esc(x)).join("")}</p>
    <div class="meters">
      <div><span>Makes sense</span><b>${r.sense}/10</b><i><em style="width:${r.sense * 10}%"></em></i></div>
      <div><span>Creativity</span><b>${r.creative}/10</b><i><em style="width:${r.creative * 10}%"></em></i></div>
    </div>
    <ul class="g-notes">${r.notes.map(n => `<li>${esc(n)}</li>`).join("")}</ul>
    <p class="g-reward">${earn ? `+${earn} token${earn === 1 ? "" : "s"}` : "No tokens this time"}${pass ? " · <strong>+1 line pass</strong> (buy any continuation for free)" : ""}</p>
    <p class="g-others">Other players chose: ${others.map(o => `<em>${esc(o)}</em>`).join(", ")}</p>
    <p class="actions"><button class="btn" type="button" id="g-next">Next sentence</button></p>
  </div>`;
  $("#g-next").addEventListener("click", () => { gi = null; renderGame(); });
}

// ---------- tokens ----------
function addTokens(n, quiet) { S.tokens = Math.max(0, Math.round((S.tokens + n) * 1000) / 1000); store.save(); renderHud(); if (n && !quiet) bumpHud(n < 0, n); }
// save on the way out too, so nothing earned is ever lost
addEventListener("pagehide", () => store.save());
document.addEventListener("visibilitychange", () => { if (document.hidden) store.save(); });
function renderHud() {
  $("#hud-n").textContent = tok(S.tokens);
  $("#hud-bar").style.width = Math.min(S.earn / READ_MS, 1) * 100 + "%";
  $("#hud-sub").textContent = !cur ? "Open a story to earn by reading" : reading() ? "Reading · 1 token every 10s" : "Paused · scroll or keep reading to earn";
  $("#hud").classList.toggle("idle", !!cur && !reading());
  $("#hud-author").textContent = [S.passes ? `${S.passes} line pass${S.passes === 1 ? "" : "es"}` : "", S.earnedAsAuthor ? `${S.earnedAsAuthor.toFixed(2)} earned as a writer` : ""].filter(Boolean).join(" · ");
}
function bumpHud(neg, n) {
  const h = $("#hud"); h.classList.remove("bump", "neg"); void h.offsetWidth; h.classList.add("bump"); if (neg) h.classList.add("neg");
  if (n) { const f = document.createElement("span"); f.className = "hud-float" + (n < 0 ? " neg" : ""); f.textContent = (n > 0 ? "+" : "") + tok(n); h.appendChild(f); setTimeout(() => f.remove(), 1200); }
}
function updateDwell() {
  const el = $("#sp-dwell"); if (!el) return;
  const total = Math.round((S.dwell[cur] || 0) / 1000);
  const writers = onScreen.filter(w => w !== ME).length + (onScreen.includes(ME) ? 1 : 0);
  el.textContent = `${Math.floor(total / 60)}m ${total % 60}s of active reading here. You earn 1 token every 10 seconds, and the ${writers} writer${writers === 1 ? "" : "s"} on this page each earn ${AUTHOR_RATE.toFixed(2)} tokens a minute while you read. Leaving the tab open earns nothing.`;
}

document.addEventListener("click", e => {
  const r = e.target.closest("[data-replay]"); if (r) { replay(r.dataset.replay); return; }
  const b = e.target.closest("[data-buy]"); if (b) { buy(b.dataset.buy); return; }
  const c = e.target.closest("[data-cut]"); if (c) { cut(+c.dataset.cut); return; }
  const o = e.target.closest("[data-open]"); if (o) { openDraft(o.dataset.open); return; }
  const d = e.target.closest("[data-del]");
  if (d) { if (d.dataset.armed) { S.drafts = S.drafts.filter(x => x.id !== d.dataset.del); store.save(); renderDrafts(); toast("Draft deleted."); } else { d.dataset.armed = 1; d.textContent = "Click again to delete"; } }
});

// ---------- clock: only active reading counts ----------
// Reading means: a story is open, the tab is visible and focused, and you scrolled, moved,
// touched or typed within the last 8 seconds.
let lastAct = 0;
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
    for (const w of onScreen) pay(w, AUTHOR_RATE * dt / 60000);
    if (now - saveAt > 5000) { store.save(); saveAt = now; }
    updateDwell();
    const sp = $("#sp-price"); if (sp) sp.textContent = fmt(price(cur));
  }
  renderHud();
  if (draft) liveUpdate();
}, 1000);
setInterval(() => { renderTicker(); if (!$("#view-market").hidden) renderMarket(); }, 30000);

// ---------- routing ----------
const VIEWS = ["market", "story", "new", "drafts", "game", "rules", "why"];
function route() {
  const h = location.hash.slice(1) || "market";
  const view = h.startsWith("s-") ? "story" : VIEWS.includes(h) ? h : "market";
  for (const v of VIEWS) $("#view-" + v).hidden = v !== view;
  if (view !== "new") $("#new-slot").innerHTML = "";      // only one writing desk on the page at a time
  if (view !== "story") $("#story").innerHTML = "";
  document.querySelectorAll("[data-nav]").forEach(a => a.setAttribute("aria-current", a.dataset.nav === view ? "page" : "false"));
  if (view === "story") { renderStory(h.slice(2)); window.scrollTo(0, 0); return; }
  cur = null; onScreen = []; draft = null;
  if (view === "market") renderMarket();
  if (view === "new") renderNew();
  if (view === "drafts") renderDrafts();
  if (view === "game") renderGame();
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 3400); }

$("#reset").addEventListener("click", () => {
  const b = $("#reset");
  if (b.dataset.armed) { S = FRESH(); store.save(); b.textContent = "Reset this browser's market"; delete b.dataset.armed; route(); renderTicker(); renderHud(); toast("Market reset in this browser."); }
  else { b.dataset.armed = 1; b.textContent = "Click again to erase your stories, lines, drafts and tokens"; setTimeout(() => { delete b.dataset.armed; b.textContent = "Reset this browser's market"; }, 4000); }
});

renderTicker();
route();
renderHud();
}
