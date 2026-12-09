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
    { k: "e", p: "b", who: "Y.T.", text: "I left it there, for the next reader to find.", ago: 0.9, votes: 3 },
    { k: "f", p: "c", who: "A.R.", text: "We walked home whistling badly, which is the only way it's ever done.", ago: 0.25, votes: 5, end: 1, title: "Whistling Badly" }],
  holmes: [
    { k: "a", p: null, who: "W.H.", text: "Watson kept her photograph in a drawer he never admitted to opening.", ago: 0.7, votes: 6 },
    { k: "b", p: "a", who: "C.E.", text: "One rainy evening the drawer was empty, and the lock had not been forced.", ago: 0.3, votes: 4 },
    { k: "d", p: "b", who: "P.Q.", text: "Holmes said nothing, but that night he played the violin until dawn.", ago: 0.1, votes: 2, end: 1, title: "The Empty Drawer" },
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
    { k: "c", p: "a", who: "R.M.", text: "And that I remember to visit before he has to try.", ago: 0.5, votes: 6 },
    { k: "d", p: "c", who: "T.K.", text: "And when I go, I'll go the long way, past his window.", ago: 0.3, votes: 4, end: 1, title: "The Long Way" }],
  grass: [
    { k: "a", p: null, who: "S.O.", text: "Rain on the window, uneven, like someone deciding whether to knock.", ago: 0.3, votes: 7 },
    { k: "b", p: null, who: "B.N.", text: "The fridge hums a note I only notice when it stops.", ago: 1.2, votes: 4 },
    { k: "c", p: "a", who: "I.W.", text: "I didn't answer. I wanted to hear how it would decide.", ago: 0.2, votes: 3 },
    { k: "d", p: "c", who: "S.O.", text: "It never knocked. Some things only need to be heard deciding.", ago: 0.15, votes: 3, end: 1, title: "Deciding" }],
  where: [
    { k: "a", p: null, who: "R.D.", text: "Where a sentence is read slowly before anyone replies to it.", ago: 1.1, votes: 8 },
    { k: "b", p: null, who: "L.M.", text: "Where the feed ends and you are allowed to be finished.", ago: 1.8, votes: 7 },
    { k: "c", p: "b", who: "O.A.", text: "Where finishing is not the same as falling behind.", ago: 0.7, votes: 2 },
    { k: "d", p: "c", who: "L.M.", text: "Into that country, let me be allowed to stop.", ago: 0.4, votes: 2, end: 1, title: "Allowed to Stop" }],
  fatal: [
    { k: "a", p: null, who: "C.V.", text: "La silla no siente la espera; por eso nunca se cansa.", ago: 3.5, votes: 3 }],
  sincero: [
    { k: "a", p: null, who: "E.H.", text: "From a kitchen where three languages argued over one pot.", ago: 9.5, votes: 2 }],
  summer: [
    { k: "a", p: null, who: "N.B.", text: "You are the second cup of coffee, the one I actually taste.", ago: 4.4, votes: 4 },
    { k: "b", p: "a", who: "G.H.", text: "Not the one that wakes me, the one I sit down for.", ago: 4.0, votes: 1 }]
};

const BUY = 5;             // tokens to buy a continuation (paid to its writer)
const PUBLISH = 100;       // tokens to publish your own story
const READ_MS = 10000;     // active reading that earns the reader 1 token
const AUTHOR_RATE = 0.10;  // tokens per minute paid to each writer whose words are being read
const IDLE = 8000;
const END_VOTES = 3;       // votes an ending needs before the closing bell rings
const DIVIDEND = 30;       // tokens split among a finished book's writers
const HOLDER = 3;          // paid to you for each line you bought in a finished book
const MATURE_LINES = 12;   // a story matures at this many lines...
const TERM_DAYS = 21;      // ...or this many days after listing (7 for a daily line, 14 for a reader's story)
const LISTED = new Date(2026, 11, 1).getTime();
const OOP_DAYS = 7;        // a week with no reading, writing or buying = out of print
const REVIVE = 20;         // tokens to bring a story back into print         // no scroll / move / touch / key for this long = not reading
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
const FRESH = () => ({ lines: {}, votes: {}, owned: {}, path: {}, dwell: {}, tokens: 10, earn: 0, passes: 0, game: null, buys: [], dwellH: {}, mine: [], drafts: [], paid: {}, earnedAsAuthor: 0, closed: {}, matured: {}, revived: {} });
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
const allStories = () => STORIES.concat(dailyStories(), S.mine.map(m => ({ ...m, work: "an original story", year: new Date(m.ts).getFullYear(), own: true })));
const storyOf = id => allStories().find(s => s.id === id);
const mineStory = id => S.mine.find(m => m.id === id);
const created = id => { const m = mineStory(id); if (m) return m.ts; if (id.startsWith("daily-")) { const k = id.slice(6); return new Date(+k.slice(0, 4), +k.slice(4, 6) - 1, +k.slice(6)).getTime(); } return 0; };
const writerOf = l => (l.mine ? ME : l.who);
function allLines(id) {
  const r = rng(id);
  const seeds = (SEEDS[id] || []).map(d => {
    const hist = synth(d.text, r);
    return { key: `${id}-${d.k}`, parent: d.p ? `${id}-${d.p}` : null, who: d.who, text: d.text, end: !!d.end, title: d.title, hist, ts: NOW - d.ago * DAY, sample: true, base: d.votes, st: stats(hist) };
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
  p += ls.filter(l => l.end && l.votes >= END_VOTES && closedAt(l) <= t).length * 20;
  const dh = S.dwellH[id] || {};
  p += Object.entries(dh).filter(([h]) => +h * HOUR <= t).reduce((a, [, ms]) => a + ms, 0) / 1000 * 0.05;
  const last = Math.max(c, ...ls.map(l => l.ts), ...buys.map(b => b.ts), ...Object.keys(dh).map(h => +h * HOUR).filter(x => x <= t));
  p -= Math.min(Math.max((t - last) / DAY - 1, 0) * 3, 30);
  return p;
}
const price = id => priceAt(id, Date.now());
function lastActive(id) {
  const dh = Object.keys(S.dwellH[id] || {}).map(h => +h * HOUR);
  return Math.max(created(id), (S.revived || {})[id] || 0, ...allLines(id).map(l => l.ts), ...S.buys.filter(b => b.key.startsWith(id + "-")).map(b => b.ts), ...dh);
}
const fading = id => (Date.now() - lastActive(id)) / DAY > 3;
const outOfPrint = id => !matured(id) && (Date.now() - lastActive(id)) / DAY > OOP_DAYS;
const inPrint = () => allStories().filter(s => !outOfPrint(s.id));
function history(id) { const now = Date.now(); return Array.from({ length: 25 }, (_, i) => priceAt(id, now - 7 * DAY + i * 7 * DAY / 24)); }
const change = id => { const h = history(id); return h[h.length - 1] - h[0]; };
function spark(svg, pts, w = 300, h = 60, area) {
  const lo = Math.min(...pts), hi = Math.max(...pts), span = hi - lo || 1;
  const xy = pts.map((v, i) => [i / (pts.length - 1) * w, h - 4 - (v - lo) / span * (h - 8)]);
  const upc = pts[pts.length - 1] >= pts[0], col = upc ? "var(--up)" : "var(--dn)", gid = "g" + Math.random().toString(36).slice(2, 7);
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  const line = xy.map(p => p.map(n => n.toFixed(1)).join(",")).join(" ");
  svg.innerHTML = (area ? `<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".35"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs><polygon points="0,${h} ${line} ${w},${h}" fill="url(#${gid})"/>` : "") + `<polyline points="${xy.map(p => p.map(n => n.toFixed(1)).join(",")).join(" ")}" fill="none" stroke="${col}" stroke-width="2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>`;
}
const sym = s => s.daily ? "1ST" : s.own ? "U" + s.title.replace(/[^A-Za-z]/g, "").slice(0, 3).toUpperCase() : s.id.slice(0, 4).toUpperCase();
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
  const items = inPrint().map(s => { const c = change(s.id); return `<span class="tk"><b>${esc(sym(s))}</b> <i>${esc(s.title)}</i> ${fmt(price(s.id))} <span class="${c >= 0 ? "up" : "dn"}">${c >= 0 ? "▲" : "▼"} ${fmt(Math.abs(c))}</span></span>`; }).join("");
  $("#ticker").innerHTML = items + items;
}
function renderMarket() {
  renderDaily(); renderOfDay();
  const chips = ["All", "Daily line", ...GENRES, "Reader-published"];
  $("#filters").innerHTML = chips.map(g => `<button type="button" class="fchip" data-genre="${esc(g)}" aria-pressed="${filter === g}">${esc(g)}</button>`).join("");
  let list = inPrint().filter(s => filter === "All" || (filter === "Reader-published" ? s.own : s.genre === filter));
  const key = { price: s => -price(s.id), rising: s => -change(s.id), lines: s => -allLines(s.id).length, recent: s => -lastActive(s.id), oldest: s => s.year }[sortBy];
  list.sort((a, b) => key(a) - key(b));
  $("#board").innerHTML = list.length ? list.map(s => {
    const c = change(s.id), ls = allLines(s.id), roots = ls.filter(l => !l.parent).length;
    return `<a class="card${fading(s.id) ? " fading" : ""}${s.own ? " own" : ""}" href="#s-${s.id}">
      <div class="row"><span class="genre"><b class="sym">${esc(sym(s))}</b>${esc(s.genre)}${s.own ? " · yours" : ""}</span>${arrow(c)}</div>
      <div class="row"><h3>${esc(s.title)}</h3><span class="price">${fmt(price(s.id))}</span></div>
      <span class="by">${esc(s.author)} · ${s.year}</span>
      <svg class="spark" data-id="${s.id}" preserveAspectRatio="none" aria-hidden="true"></svg>
      <blockquote>${esc(s.text.split("\n")[0])}</blockquote>
      <div class="meta"><span>${ls.length} line${ls.length === 1 ? "" : "s"} · ${roots} branch${roots === 1 ? "" : "es"}</span>${statusChip(s.id)}</div>
    </a>`;
  }).join("") : `<p class="empty">No stories in ${esc(filter)} yet. <a href="#new">Publish the first one.</a></p>`;
  document.querySelectorAll("#board .spark").forEach(svg => spark(svg, history(svg.dataset.id), 300, 44));
  // index + stats
  const ids = inPrint().map(s => s.id);
  const idx = ids.map(history).reduce((acc, h) => h.map((v, i) => (acc[i] || 0) + v), []);
  const iv = idx[idx.length - 1], ic = iv - idx[0];
  $("#index-val").textContent = fmt(iv);
  $("#index-chg").textContent = `${ic >= 0 ? "▲" : "▼"} ${fmt(Math.abs(ic))}`;
  $("#index-chg").className = ic >= 0 ? "up" : "dn";
  spark($("#index-spark"), idx, 300, 120, true);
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
      <header class="story-head">${!own && authorId(s) ? cameo(authorId(s), "head") : ""}<p class="genre">${esc(s.genre)}</p><h1>${esc(s.title)}</h1>
        <p class="by">${own ? `An original story by ${esc(s.author)} · ${new Date(s.ts).toLocaleDateString()}` : `Opens from ${esc(s.author)}, <em>${esc(s.work)}</em> (${s.year}) · public domain`}</p></header>
      <blockquote class="passage"><p style='${own ? lineStyle(s) : ""}'>${esc(s.text)}</p>${s.tr ? `<p class="tr">${esc(s.tr)}</p>` : ""}
        ${own ? `<cite>${info(stats(s.hist, s.flag))} · <button type="button" class="linkish" data-replay="story">▶ Replay writing</button></cite>` : `<cite><a href="${s.src}" target="_blank" rel="noopener">Read the full work on Project Gutenberg ↗</a></cite>`}</blockquote>
      ${s.why ? `<p class="why-note">${esc(s.why)}</p>` : ""}
      ${storyBanner(id)}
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
      <div class="panel"><h2>Term</h2><p>${maturityText(id)}</p></div>
      <div class="panel"><h2>Reading here</h2><p id="sp-dwell"></p></div>
    </aside>`;
  spark($("#sp-spark"), history(id), 300, 60, true);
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
  const owned = !!S.owned[l.key] || own, n = childrenOf(cur, l.key).length, shut = matured(cur) || outOfPrint(cur);
  const endTag = l.end ? `<p class="end-tag">${l.votes >= END_VOTES ? `◆ The End · <a href="#b-${encodeURIComponent(l.key)}">finished book: ${esc(l.title || storyOf(cur).title)}</a>` : `◆ The End · ${l.votes} of ${END_VOTES} votes to ring the closing bell`}</p>` : "";
  if (shut && !owned) return `<div class="opt${l.end ? " ending" : ""}" data-key="${l.key}">${endTag}<p class="ln-text" style='${lineStyle(l)}'>${esc(l.text)}</p><div class="meta"><span class="who">${esc(l.who || "Anonymous")}</span><span>${l.votes} votes</span></div><button class="btn ghost" type="button" disabled>${matured(cur) ? "Matured" : "Out of print"}</button></div>`;
  return `<div class="opt${l.end ? " ending" : ""}" data-key="${l.key}">${endTag}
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
  if (matured(cur) || outOfPrint(cur)) { slot.innerHTML = ""; return; }
  if (after && after.end) {
    slot.innerHTML = `<div class="the-end"><p class="orn">◆ The End ◆</p>${after.votes >= END_VOTES ? `<p>This branch is finished. It was printed into the Library as <em>${esc(after.title || s.title)}</em>.</p><p class="actions"><a class="btn" href="#b-${encodeURIComponent(after.key)}">Read the finished book</a><button class="btn ghost" type="button" data-cut="${pathOf(cur).length - 2}">Branch from the line before</button></p>` : `<p>This ending needs ${END_VOTES - after.votes} more vote${END_VOTES - after.votes === 1 ? "" : "s"}. When readers buy into it, the closing bell rings and the branch is printed as a book.</p><p class="actions"><button class="btn ghost" type="button" data-cut="${pathOf(cur).length - 2}">Branch from the line before</button></p>`}</div>`;
    return;
  }
  slot.innerHTML = `<form class="desk" id="desk" autocomplete="off">
    <h2>Write what comes next</h2>
    <p class="ui cont-label">${after ? `Continuing after ${esc(after.who || "Anonymous")}'s line:` : "Continuing straight after the opening:"}</p>
    <blockquote class="cont" style='${after ? lineStyle(after) : s.own ? lineStyle(s) : ""}'>${esc(after ? after.text : s.text)}</blockquote>
    ${styler()}
    <label for="w-text">Write it here, by hand. Pasting is refused.</label>
    <textarea id="w-text" spellcheck="true"></textarea>
    ${liveHTML("tokens you'll earn")}
    <label class="endbox"><input type="checkbox" id="w-end"> <span><b>This line ends the story.</b> Readers who buy into it vote to close it. At ${END_VOTES} votes the closing bell rings, the branch is printed into the Library and every writer on it is paid a dividend.</span></label>
    <div id="w-end-more" hidden><label for="w-btitle">Title for the finished book</label><input id="w-btitle" maxlength="40" placeholder="${esc(s.title)}"></div>
    <label for="w-who">Sign it (initials or a name)</label>
    <input id="w-who" maxlength="24" placeholder="Anonymous">
    <p class="actions"><button class="btn" id="w-go" type="submit" disabled>Add my line</button><button class="btn ghost" id="w-save" type="button" disabled>Save draft</button></p>
  </form>`;
  wireDesk($("#desk"), publishLine);
  $("#w-end").addEventListener("change", e => { $("#w-end-more").hidden = !e.target.checked; });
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
  if ($("#w-end") && $("#w-end").checked) { line.end = true; line.title = $("#w-btitle").value.trim() || ""; }
  (S.lines[id] = S.lines[id] || []).push(line);
  S.owned[line.key] = 1;
  S.path[id] = pathOf(id).map(l => l.key).concat([line.key]);
  let got = reward(stats(line.hist, line.flag));
  const isDaily = id === "daily-" + dayKey() && !(S.dailyBonus || {})[id];
  if (isDaily) { S.dailyBonus = S.dailyBonus || {}; S.dailyBonus[id] = 1; got += DAILY_BONUS; }
  addTokens(got);
  dropDraft(); store.save(); draft = null;
  renderStory(id);
  toast(line.end ? `Your ending is on the market. It needs ${END_VOTES} votes from other readers to ring the closing bell.` : isDaily ? `Today's line is yours. +${got} tokens, including the ${DAILY_BONUS}-token daily bonus.` : got ? `Your line is in. +${got} tokens for the work you put into it.` : "Your line is in.");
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
  if (matured(id) || outOfPrint(id)) { toast(matured(id) ? "This story has matured. Read its finished edition in the Library." : "This story is out of print. Revive it first."); return; }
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
    if (l.end && l.votes + 1 >= END_VOTES && !S.closed[key]) { S.path[id] = pathOf(id).map(x => x.key).concat([key]); closingBell(id, key); return; }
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
  const fin = books().filter(b => inLibraryOf(b, "You")).map(b => ({ id: null, href: "#b-" + encodeURIComponent(b.key), title: b.title, genre: storyOf(b.story).genre, ts: b.ts }));
  const mine = S.mine.map(m => ({ ...m, href: "#s-" + m.id })).concat(fin).sort((a, b) => a.ts - b.ts), r = rng("spines");
  const slots = Math.max(16, Math.ceil((mine.length + 2) / 8) * 8);
  let spines = mine.map(m => `<a class="spine" href="${m.href}" title="${esc(m.title)} · ${esc(m.genre)}" style="background:${GENRE_INK[m.genre] || "#5a3b26"};height:${(82 + r() * 16).toFixed(0)}%"><span>${esc(m.title)}</span></a>`).join("");
  for (let i = mine.length; i < slots; i++) spines += `<span class="slot${i === mine.length ? " next" : ""}">${i === mine.length ? "<em>your next book</em>" : ""}</span>`;
  const rows = []; const items = spines.match(/<(a|span) class="(spine|slot)[\s\S]*?<\/\1>/g) || [];
  for (let i = 0; i < items.length; i += 8) rows.push(`<div class="myshelf-row">${items.slice(i, i + 8).join("")}</div>`);
  return `<div class="myshelf"><p class="plaque">${mine.length ? `Your shelf · ${S.mine.length} published · ${fin.length} finished` : "Your shelf · every story you publish becomes a book here"}</p>${rows.join("")}</div>`;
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

const authorId = s => s.a || Object.keys(AUTHORS).find(k => AUTHORS[k].name === s.author);

// ---------- daily first line ----------
// One famous public-domain opening a day. Continue it for a bonus.
const DAILY_BONUS = 15;
const FIRSTS = [
  { author: "Charles Dickens", a: "dickens", work: "A Tale of Two Cities", year: 1859, genre: "Fiction", text: "It was the best of times, it was the worst of times,", why: "Dickens opens with a sentence that refuses to choose. Every reader since has argued about which kind of times they are living in." },
  { author: "Leo Tolstoy", a: "tolstoy", work: "Anna Karenina (tr. Constance Garnett)", year: 1901, genre: "Fiction", text: "Happy families are all alike; every unhappy family is unhappy in its own way.", why: "Tolstoy states a rule in the first line and then spends eight hundred pages testing it." },
  { author: "Charlotte Brontë", a: "bronte", work: "Jane Eyre", year: 1847, genre: "Romance", text: "There was no possibility of taking a walk that day.", why: "A rainy afternoon and a girl stuck indoors. Brontë starts small, from inside one person's frustration." },
  { author: "Mark Twain", a: "twain", work: "Adventures of Huckleberry Finn", year: 1884, genre: "Adventure", text: "You don't know about me without you have read a book by the name of The Adventures of Tom Sawyer; but that ain't no matter.", why: "Twain let a boy tell the story in his own spoken English, and American literature changed its voice." },
  { author: "Charles Dickens", a: "dickens", work: "A Christmas Carol", year: 1843, genre: "Fantasy", text: "Marley was dead: to begin with.", why: "Five words, and a ghost story is already underway. Note the colon: the narrator promises there is more to come." },
  { author: "J. M. Barrie", a: "barrie", work: "Peter and Wendy", year: 1911, genre: "Fantasy", text: "All children, except one, grow up.", why: "Barrie puts the whole book's sadness in the first sentence, then hides it under adventure." },
  { author: "Mary Shelley", a: "shelley", work: "Frankenstein", year: 1818, genre: "Horror", text: "You will rejoice to hear that no disaster has accompanied the commencement of an enterprise which you have regarded with such evil forebodings.", why: "Frankenstein begins as a letter home. Shelley makes you a reader of someone's private mail before you know what is coming." },
  { author: "Miguel de Cervantes", a: "cervantes", work: "Don Quixote (tr. John Ormsby)", year: 1885, genre: "Adventure", text: "In a village of La Mancha, the name of which I have no desire to call to mind,", why: "Often called the first modern novel. Cervantes' narrator starts by refusing to tell you something, and you trust him anyway." },
  { author: "F. Scott Fitzgerald", a: "fitzgerald", work: "The Great Gatsby", year: 1925, genre: "Fiction", text: "In my younger and more vulnerable years my father gave me some advice that I've been turning over in my mind ever since.", why: "Gatsby entered the public domain in 2021. Its narrator begins by looking back, which is what the whole book does." },
  { author: "James Joyce", a: "joyce", work: "Ulysses", year: 1922, genre: "Fiction", text: "Stately, plump Buck Mulligan came from the stairhead, bearing a bowl of lather on which a mirror and a razor lay crossed.", why: "Ulysses follows one ordinary Dublin day. It begins with a man about to shave." },
  { author: "Kenneth Grahame", a: "grahame", work: "The Wind in the Willows", year: 1908, genre: "Fantasy", text: "The Mole had been working very hard all the morning, spring-cleaning his little home.", why: "A whole classic begins with a chore that someone is about to abandon." },
  { author: "L. Frank Baum", a: "baum", work: "The Wonderful Wizard of Oz", year: 1900, genre: "Fantasy", text: "Dorothy lived in the midst of the great Kansas prairies, with Uncle Henry, who was a farmer, and Aunt Em, who was the farmer's wife.", why: "Baum starts plain and gray on purpose, so the color of Oz lands harder." },
  { author: "Jane Austen", a: "austen", work: "Emma", year: 1815, genre: "Romance", text: "Emma Woodhouse, handsome, clever, and rich, with a comfortable home and happy disposition, seemed to unite some of the best blessings of existence;", why: "Watch the word \"seemed\". Austen warns you in the first sentence that Emma has something to learn." },
  { author: "Ernest Hemingway", a: "hemingway", work: "The Sun Also Rises", year: 1926, genre: "Fiction", text: "Robert Cohn was once middleweight boxing champion of Princeton.", why: "Hemingway's plain sentences hide their feelings. Ask why the narrator chose to tell you this first." }
];
const dayKey = (d = new Date()) => `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}`;
const dayNum = k => Math.floor(Date.UTC(+k.slice(0, 4), +k.slice(4, 6) - 1, +k.slice(6)) / DAY);
function dailyStory(k) {
  const f = FIRSTS[dayNum(k) % FIRSTS.length];
  const d = new Date(dayNum(k) * DAY);
  const label = d.toLocaleDateString(undefined, { month: "short", day: "numeric", timeZone: "UTC" });
  return { id: "daily-" + k, daily: true, day: k, genre: "Daily line", title: `First line · ${label}`, author: f.author, a: f.a, work: f.work, year: f.year, text: f.text, why: f.why + (k === dayKey() ? ` Today only: your first line here earns a ${DAILY_BONUS}-token bonus.` : ""), src: "https://www.gutenberg.org/ebooks/search/?query=" + encodeURIComponent(f.work.replace(/\s*\(.*\)/, "")) };
}
// today's line, plus any past daily lines someone wrote in
const dailyStories = () => [...new Set([dayKey(), ...Object.keys(S.lines).filter(id => id.startsWith("daily-")).map(id => id.slice(6))])].map(dailyStory);
function renderDaily() {
  const s = dailyStory(dayKey()), done = S.dailyBonus && S.dailyBonus[s.id];
  const n = (S.lines[s.id] || []).length;
  $("#daily").innerHTML = `${cameo(s.a, "sm")}
    <div class="daily-text"><p class="genre">Today's first line · from ${esc(s.author)}, <em>${esc(s.work)}</em> (${s.year})</p>
      <blockquote>${esc(s.text)}</blockquote>
      <p class="daily-meta">${done ? "✓ You wrote today's line. A new opening arrives at midnight." : `Write the next line by hand and earn <strong>+${DAILY_BONUS} bonus tokens</strong>, on top of what your writing earns. A new opening arrives at midnight.`}${n ? ` · ${n} line${n === 1 ? "" : "s"} written here` : ""}</p></div>
    <a class="btn" href="#s-${s.id}">${done ? "Read it again" : "Continue it"}</a>`;
}

// ---------- writer portraits ----------
// Engraving-style cameo illustrations drawn in SVG. To use a real portrait instead,
// put a public-domain image at img/authors/<id>.jpg and it will appear over the drawing.
const HAIR = { dark: "#2e2118", brown: "#5a3d26", auburn: "#7a3f22", gray: "#9a9080", white: "#e8e1d3" };
const AUTHORS = {
  shakespeare: { name: "William Shakespeare", life: "1564–1616", hair: "brown", style: "bald", beard: "short", stache: 1, collar: "ruff" },
  poe: { name: "Edgar Allan Poe", life: "1809–1849", hair: "dark", style: "wavy", stache: 1, collar: "cravat" },
  dickinson: { name: "Emily Dickinson", life: "1830–1886", hair: "auburn", style: "parted", collar: "high" },
  woolf: { name: "Virginia Woolf", life: "1882–1941", hair: "brown", style: "lowbun", collar: "dress" },
  whitman: { name: "Walt Whitman", life: "1819–1892", hair: "gray", style: "short", beard: "long", stache: 1, hat: 1, collar: "open" },
  tagore: { name: "Rabindranath Tagore", life: "1861–1941", hair: "white", style: "long", beard: "long", stache: 1, collar: "robe" },
  dario: { name: "Rubén Darío", life: "1867–1916", hair: "dark", style: "wavy", stache: 1, collar: "suit" },
  marti: { name: "José Martí", life: "1853–1895", hair: "dark", style: "receding", stache: 2, collar: "bow" },
  austen: { name: "Jane Austen", life: "1775–1817", hair: "brown", style: "cap", collar: "dress" },
  doyle: { name: "Arthur Conan Doyle", life: "1859–1930", hair: "brown", style: "short", stache: 2, collar: "suit" },
  wells: { name: "H. G. Wells", life: "1866–1946", hair: "brown", style: "side", stache: 1, collar: "suit" },
  melville: { name: "Herman Melville", life: "1819–1891", hair: "brown", style: "short", beard: "full", stache: 1, collar: "cravat" },
  carroll: { name: "Lewis Carroll", life: "1832–1898", hair: "brown", style: "wavy", collar: "bow" },
  twain: { name: "Mark Twain", life: "1835–1910", hair: "white", style: "wild", stache: 2, collar: "bow" },
  dickens: { name: "Charles Dickens", life: "1812–1870", hair: "brown", style: "wavy", beard: "goatee", stache: 1, collar: "cravat" },
  bronte: { name: "Charlotte Brontë", life: "1816–1855", hair: "brown", style: "parted", collar: "high" },
  shelley: { name: "Mary Shelley", life: "1797–1851", hair: "auburn", style: "parted", collar: "dress" },
  cervantes: { name: "Miguel de Cervantes", life: "1547–1616", hair: "gray", style: "receding", beard: "goatee", stache: 1, collar: "ruff" },
  joyce: { name: "James Joyce", life: "1882–1941", hair: "dark", style: "side", stache: 1, glasses: 1, collar: "bow" },
  tolstoy: { name: "Leo Tolstoy", life: "1828–1910", hair: "gray", style: "receding", beard: "long", stache: 1, collar: "robe" },
  hemingway: { name: "Ernest Hemingway", life: "1899–1961", hair: "dark", style: "short", stache: 1, collar: "open" },
  fitzgerald: { name: "F. Scott Fitzgerald", life: "1896–1940", hair: "brown", style: "side", collar: "suit" },
  barrie: { name: "J. M. Barrie", life: "1860–1937", hair: "dark", style: "side", stache: 2, collar: "suit" },
  grahame: { name: "Kenneth Grahame", life: "1859–1932", hair: "gray", style: "side", stache: 2, collar: "suit" },
  baum: { name: "L. Frank Baum", life: "1856–1919", hair: "dark", style: "receding", stache: 2, collar: "suit" },
  borges: { name: "Jorge Luis Borges", life: "1899–1986", hair: "gray", style: "side", collar: "suit" }
};
function portraitSVG(id) {
  const p = AUTHORS[id] || {}, h = HAIR[p.hair] || HAIR.brown, skin = "#ecd6b3", coat = "#3a2d22", shirt = "#f6eedf", line = "#3a2a1c";
  const back = {
    long: `<path d="M35 58 C31 92 35 112 42 116 L78 116 C85 112 89 92 85 58 Z" fill="${h}"/>`,
    lowbun: `<path d="M38 70 C34 88 40 98 46 98 L74 98 C80 98 86 88 82 70 Z" fill="${h}"/>`,
    wild: `<g fill="${h}"><circle cx="38" cy="58" r="11"/><circle cx="82" cy="58" r="11"/><circle cx="44" cy="44" r="12"/><circle cx="76" cy="44" r="12"/><circle cx="60" cy="39" r="13"/></g>`
  }[p.style] || "";
  const front = {
    short: `<path d="M40 66 C37 40 83 40 80 66 C77 52 66 47 60 47 C54 47 43 52 40 66 Z" fill="${h}"/>`,
    side: `<path d="M40 66 C37 40 83 40 80 66 C78 54 72 49 66 48 L52 54 C46 56 42 60 40 66 Z" fill="${h}"/><path d="M52 54 L66 48" stroke="${skin}" stroke-width=".8"/>`,
    wavy: `<path d="M37 72 C30 38 90 38 83 72 C82 58 74 50 66 50 C62 54 56 52 52 50 C44 52 39 60 37 72 Z" fill="${h}"/><path d="M38 70 q-4 -6 0 -12 M82 70 q4 -6 0 -12" stroke="${h}" stroke-width="4" fill="none"/>`,
    parted: `<path d="M40 76 C36 44 84 44 80 76 C78 62 72 54 60 50 C48 54 42 62 40 76 Z" fill="${h}"/><path d="M60 46 L60 51" stroke="${skin}" stroke-width="1"/>`,
    lowbun: `<path d="M40 74 C36 44 84 44 80 74 C76 60 70 53 60 51 C52 53 44 58 40 74 Z" fill="${h}"/>`,
    bald: `<path d="M41 62 C39 78 40 90 44 96 L46 70 Z M79 62 C81 78 80 90 76 96 L74 70 Z" fill="${h}"/>`,
    receding: `<path d="M41 68 C40 54 44 47 50 45 C46 52 44 58 44 66 Z M79 68 C80 54 76 47 70 45 C74 52 76 58 76 66 Z" fill="${h}"/>`,
    long: `<path d="M41 66 C40 50 46 45 52 44 C47 52 44 58 44 66 Z M79 66 C80 50 74 45 68 44 C73 52 76 58 76 66 Z" fill="${h}"/>`,
    wild: "",
    cap: `<g fill="${h}"><circle cx="44" cy="60" r="3.6"/><circle cx="42" cy="66" r="3.4"/><circle cx="76" cy="60" r="3.6"/><circle cx="78" cy="66" r="3.4"/><circle cx="52" cy="54" r="3.4"/><circle cx="68" cy="54" r="3.4"/></g><path d="M35 58 C33 28 87 28 85 58 C76 50 44 50 35 58 Z" fill="${shirt}" stroke="${line}" stroke-width=".6"/><path d="M35 58 q4 4 8 1 q4 4 8 0 q4 4 9 -1 q5 3 9 -1 q4 4 8 0 q4 4 8 1" fill="none" stroke="${line}" stroke-width=".6"/><path d="M40 47 C52 42 68 42 80 47" fill="none" stroke="#8a6f4e" stroke-width="1.4"/>`
  }[p.style] || "";
  const body = p.collar === "robe" ? "#cfc3ad" : p.collar === "dress" || p.collar === "high" ? "#4a3428" : coat;
  const collar = {
    ruff: `<ellipse cx="60" cy="110" rx="27" ry="8" fill="${shirt}" stroke="${line}" stroke-width=".6"/><path d="M36 110 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0 q4 4 8 0" fill="none" stroke="${line}" stroke-width=".5"/>`,
    cravat: `<path d="M49 108 L60 132 L71 108 Z" fill="${shirt}"/><path d="M52 109 C56 116 64 116 68 109 L63 120 L60 130 L57 120 Z" fill="#1f1812"/>`,
    suit: `<path d="M50 108 L60 132 L70 108 Z" fill="${shirt}"/><path d="M58 112 L62 112 L63 130 L60 134 L57 130 Z" fill="#5a2a22"/>`,
    bow: `<path d="M50 108 L60 132 L70 108 Z" fill="${shirt}"/><path d="M52 110 L60 114 L52 118 Z M68 110 L60 114 L68 118 Z" fill="#1f1812"/>`,
    open: `<path d="M48 108 L60 128 L72 108 Z" fill="${skin}"/><path d="M48 108 L60 128 M72 108 L60 128" stroke="${shirt}" stroke-width="3"/>`,
    robe: `<path d="M48 108 L60 126 L72 108" fill="none" stroke="#8d806b" stroke-width="2"/>`,
    high: `<path d="M50 96 L50 112 L70 112 L70 96 Z" fill="#4a3428"/><path d="M50 97 q5 3 10 0 q5 3 10 0" fill="none" stroke="${shirt}" stroke-width="1.6"/>`,
    dress: `<path d="M44 110 C52 118 68 118 76 110" fill="none" stroke="${shirt}" stroke-width="2.4"/>`
  }[p.collar] || "";
  const beard = {
    full: `<path d="M41 74 C42 104 78 104 79 74 C74 90 66 92 60 92 C54 92 46 90 41 74 Z" fill="${h}"/>`,
    long: `<path d="M41 74 C40 106 52 122 60 124 C68 122 80 106 79 74 C74 90 66 92 60 92 C54 92 46 90 41 74 Z" fill="${h}"/>`,
    short: `<path d="M44 80 C46 98 74 98 76 80 C70 90 50 90 44 80 Z" fill="${h}"/>`,
    goatee: `<path d="M55 89 C56 100 64 100 65 89 C62 91 58 91 55 89 Z" fill="${h}"/>`
  }[p.beard] || "";
  const stache = p.stache === 2 ? `<path d="M47 86 C52 80 58 82 60 84 C62 82 68 80 73 86 C68 85 64 87 60 86 C56 87 52 85 47 86 Z" fill="${h}"/>`
    : p.stache ? `<path d="M51 85 C55 81 59 83 60 84 C61 83 65 81 69 85 C65 86 62 86 60 86 C58 86 55 86 51 85 Z" fill="${h}"/>` : "";
  const mouth = p.stache || p.beard === "full" || p.beard === "long" ? "" : `<path d="M55 88 q5 2.5 10 0" fill="none" stroke="${line}" stroke-width="1"/>`;
  const glasses = p.glasses ? `<g fill="none" stroke="${line}" stroke-width="1"><circle cx="52" cy="69" r="5"/><circle cx="68" cy="69" r="5"/><path d="M57 69 h6"/></g>` : "";
  const hat = p.hat ? `<ellipse cx="60" cy="47" rx="34" ry="6" fill="#2a2119"/><path d="M44 47 C44 30 76 30 76 47 Z" fill="#2a2119"/>` : "";
  return `<svg viewBox="0 0 120 150" role="img" aria-label="Illustrated portrait of ${esc(p.name || "a writer")}"><defs>
      <radialGradient id="cg-${id}" cx="50%" cy="40%" r="70%"><stop offset="0" stop-color="#f6ecd8"/><stop offset="1" stop-color="#d9c6a3"/></radialGradient>
      <pattern id="hatch-${id}" width="3" height="3" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path d="M0 0 V3" stroke="#3a2a1c" stroke-width=".5" opacity=".18"/></pattern>
      <clipPath id="ov-${id}"><ellipse cx="60" cy="75" rx="56" ry="71"/></clipPath></defs>
    <g clip-path="url(#ov-${id})">
      <rect width="120" height="150" fill="url(#cg-${id})"/>
      <g transform="translate(60 142) scale(1.22) translate(-60 -142)">
      ${back}
      <path d="M6 150 C8 124 30 108 60 108 C90 108 112 124 114 150 Z" fill="${body}"/>
      <rect x="52" y="90" width="16" height="20" fill="${skin}"/>
      ${collar}
      <ellipse cx="40.5" cy="72" rx="3" ry="5" fill="${skin}"/><ellipse cx="79.5" cy="72" rx="3" ry="5" fill="${skin}"/>
      <ellipse cx="60" cy="70" rx="20" ry="25" fill="${skin}"/>
      ${front}${beard}${stache}${mouth}
      <path d="M49 69 q3 -2 6 0 M65 69 q3 -2 6 0" fill="none" stroke="${line}" stroke-width="1.3" stroke-linecap="round"/>
      <path d="M48 64 q4 -2 8 0 M64 64 q4 -2 8 0" fill="none" stroke="${p.hair === "white" ? "#8d8270" : h}" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M60 70 L58 79 L61.5 80" fill="none" stroke="${line}" stroke-width=".9" stroke-linejoin="round"/>
      ${glasses}${hat}
      </g>
      <rect width="120" height="150" fill="url(#hatch-${id})"/>
    </g>
    <ellipse cx="60" cy="75" rx="56" ry="71" fill="none" stroke="#7a5a32" stroke-width="2.5"/>
    <ellipse cx="60" cy="75" rx="52.5" ry="67.5" fill="none" stroke="#b8935a" stroke-width=".8"/>
  </svg>`;
}
const cameo = (id, size = "") => `<figure class="cameo ${size}">${portraitSVG(id)}<img src="img/authors/${id}.jpg" alt="Portrait of ${esc((AUTHORS[id] || {}).name || "")}" loading="lazy" onerror="this.remove()"></figure>`;

// ---------- book and quote of the day ----------
const BOOKS = [
  { t: "A Christmas Carol", a: "dickens", y: 1843, list: null, b: "A miser gets three visits in one night and wakes up a different man. Short enough for a single December evening." },
  { t: "Frankenstein", a: "shelley", y: 1818, b: "Written by an eighteen-year-old, it invented science fiction's oldest question: what do we owe the things we make?" },
  { t: "Pride and Prejudice", a: "austen", y: 1813, list: "truth", b: "Two proud people misjudge each other for three hundred pages. Austen's dialogue is still sharper than most of what's written today." },
  { t: "Moby-Dick", a: "melville", y: 1851, list: "ishmael", b: "A whaling voyage that keeps turning into a book about everything else. Skip the chapters you want to; Melville would understand." },
  { t: "Jane Eyre", a: "bronte", y: 1847, b: "An orphan governess who refuses, again and again, to be less than she is. Told in one of fiction's great first-person voices." },
  { t: "Alice's Adventures in Wonderland", a: "carroll", y: 1865, list: "alice", b: "Nonsense written by a mathematician, so every joke follows its own strict logic. Better read aloud." },
  { t: "The Time Machine", a: "wells", y: 1895, b: "A short novel that travels 800,000 years ahead to ask where our own society is heading. You can finish it in an afternoon." },
  { t: "Gitanjali", a: "tagore", y: 1912, list: "where", b: "Song-poems of devotion and wonder that won the Nobel Prize. Read one a day, slowly." },
  { t: "Leaves of Grass", a: "whitman", y: 1855, list: "grass", b: "Whitman's lifelong book, revised for almost forty years. Open it anywhere and read one section out loud." },
  { t: "Adventures of Huckleberry Finn", a: "twain", y: 1884, b: "A boy and an escaped enslaved man on a raft down the Mississippi. Funny, uncomfortable and still argued over." },
  { t: "The Hound of the Baskervilles", a: "doyle", y: 1902, list: "holmes", b: "Holmes's most famous case: a family curse, a foggy moor and a very large dog. The perfect first Holmes." },
  { t: "The Great Gatsby", a: "fitzgerald", y: 1925, b: "A short, glittering novel about wanting something so badly that you rebuild your whole life around it." },
  { t: "Mrs Dalloway", a: "woolf", y: 1925, list: "errand", b: "One June day in London, told from inside people's heads. A good book for learning to notice." },
  { t: "Don Quixote", a: "cervantes", y: 1605, b: "A man reads so many books he decides to become a knight. Four centuries later, it's still the novel about what reading does to us." },
  { t: "The Wind in the Willows", a: "grahame", y: 1908, b: "Mole, Rat, Badger and the reckless Toad. A book about friendship and home that adults love as much as children." },
  { t: "Anna Karenina", a: "tolstoy", y: 1878, b: "Two love stories that run side by side, one ending in ruin and one in a quiet kind of happiness. Long, and worth every page." }
];
const QUOTES = [
  { q: "I am no bird; and no net ensnares me: I am a free human being with an independent will.", a: "bronte", w: "Jane Eyre" },
  { q: "It is not down in any map; true places never are.", a: "melville", w: "Moby-Dick" },
  { q: "Do I contradict myself? Very well then I contradict myself, (I am large, I contain multitudes.)", a: "whitman", w: "Song of Myself" },
  { q: "There is no charm equal to tenderness of heart.", a: "austen", w: "Emma" },
  { q: "Tell all the truth but tell it slant —", a: "dickinson", w: "Poem 1263" },
  { q: "Beware; for I am fearless, and therefore powerful.", a: "shelley", w: "Frankenstein" },
  { q: "Why, sometimes I've believed as many as six impossible things before breakfast.", a: "carroll", w: "Through the Looking-Glass" },
  { q: "Courage is resistance to fear, mastery of fear—not absence of fear.", a: "twain", w: "Pudd'nhead Wilson" },
  { q: "Let me not pray to be sheltered from dangers but to be fearless in facing them.", a: "tagore", w: "Fruit-Gathering" },
  { q: "Lock up your libraries if you like; but there is no gate, no lock, no bolt that you can set upon the freedom of my mind.", a: "woolf", w: "A Room of One's Own" },
  { q: "We know what we are, but know not what we may be.", a: "shakespeare", w: "Hamlet" },
  { q: "All that we see or seem / Is but a dream within a dream.", a: "poe", w: "A Dream Within a Dream" },
  { q: "Cultivo una rosa blanca / en junio como en enero.", tr: "I grow a white rose / in June as in January.", a: "marti", w: "Versos sencillos" },
  { q: "So we beat on, boats against the current, borne back ceaselessly into the past.", a: "fitzgerald", w: "The Great Gatsby" },
  { q: "To die will be an awfully big adventure.", a: "barrie", w: "Peter Pan" },
  { q: "Isn't it pretty to think so?", a: "hemingway", w: "The Sun Also Rises" },
  { q: "No one is useless in this world who lightens the burden of it for any one else.", a: "dickens", w: "Our Mutual Friend" }
];
function renderOfDay() {
  const n = dayNum(dayKey());
  const bk = BOOKS[(n * 5 + 3) % BOOKS.length], qt = QUOTES[(n * 7 + 1) % QUOTES.length];
  const ba = AUTHORS[bk.a], qa = AUTHORS[qt.a], st = bk.list && storyOf(bk.list);
  $("#of-day").innerHTML = `
    <article class="od od-book"><p class="od-k">Book of the day</p>
      <div class="od-body">${cameo(bk.a, "sm")}<div><h3>${esc(bk.t)}</h3><p class="od-by">${esc(ba.name)} · ${bk.y}</p><p>${esc(bk.b)}</p>
        <p class="od-links"><a href="https://www.gutenberg.org/ebooks/search/?query=${encodeURIComponent(bk.t)}" target="_blank" rel="noopener">Read it free on Project Gutenberg ↗</a>${st ? `<a href="#s-${st.id}">Trade it on the market: <b class="sym">${esc(sym(st))}</b> ${fmt(price(st.id))}</a>` : ""}</p></div></div></article>
    <article class="od od-quote"><p class="od-k">Quote of the day</p>
      <blockquote>${esc(qt.q)}</blockquote>${qt.tr ? `<p class="od-tr">${esc(qt.tr)}</p>` : ""}
      <div class="od-foot">${cameo(qt.a, "xs")}<p><b>${esc(qa.name)}</b><span><em>${esc(qt.w)}</em></span></p><button type="button" class="linkish" id="od-copy">Copy quote</button></div></article>`;
  $("#od-copy").addEventListener("click", () => { const t = `“${qt.q}” — ${qa.name}, ${qt.w}`; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast("Quote copied. Share it with someone."), () => toast(t)); });
}

// ---------- writer trivia ----------
const TRIVIA_REWARD = 3, TRIVIA_PER_DAY = 8;
const TRIVIA = [
  { a: "dickinson", q: "Emily Dickinson wrote nearly 1,800 poems. About how many were published while she was alive?", o: ["About ten", "About two hundred", "About eight hundred", "Nearly all of them"], c: 0, f: "Fewer than a dozen appeared in her lifetime, mostly without her name. Her sister found the rest in a locked box after she died." },
  { a: "poe", q: "Edgar Allan Poe is often credited with inventing which kind of story?", o: ["The detective story", "The science-fiction novel", "The comic strip", "The romance novel"], c: 0, f: "\"The Murders in the Rue Morgue\" (1841) introduced C. Auguste Dupin, a model for every fictional detective after him, including Sherlock Holmes." },
  { a: "shakespeare", q: "How many sonnets did Shakespeare publish?", o: ["14", "54", "154", "1,054"], c: 2, f: "154 sonnets were published in 1609. Sonnet 18, \"Shall I compare thee to a summer's day?\", is one of the listings on this market." },
  { a: "melville", q: "Moby-Dick sold poorly. What job did Herman Melville hold for nearly twenty years afterward?", o: ["Customs inspector in New York", "Whaling captain", "Newspaper editor", "Professor at Harvard"], c: 0, f: "Melville worked as a customs inspector on the New York docks. Moby-Dick was rediscovered as a masterpiece decades after his death." },
  { a: "austen", q: "How was Jane Austen named on the title page of Pride and Prejudice?", o: ["She wasn't: it said \"by the author of Sense and Sensibility\"", "Jane Austen", "J. Austen, Esq.", "A pen name, Currer Bell"], c: 0, f: "None of Austen's novels carried her name while she lived. Her first was credited simply to \"a Lady\"." },
  { a: "woolf", q: "Virginia Woolf and her husband Leonard founded what?", o: ["The Hogarth Press, a publishing house", "The BBC", "A girls' school in London", "The magazine Vogue"], c: 0, f: "They started the Hogarth Press in 1917 with a hand press in their dining room, and later published Woolf's own novels." },
  { a: "whitman", q: "During the American Civil War, Walt Whitman spent years doing what?", o: ["Visiting and nursing wounded soldiers in hospitals", "Fighting as a cavalry officer", "Spying for the Union", "Living in Paris"], c: 0, f: "Whitman volunteered in Washington's military hospitals, writing letters for soldiers and sitting with the dying. It shaped his later poems." },
  { a: "tagore", q: "In 1913, Rabindranath Tagore became the first non-European to win what?", o: ["The Nobel Prize in Literature", "An Olympic medal", "The Pulitzer Prize", "A seat in the British Parliament"], c: 0, f: "He won for Gitanjali, which opens one of the listings here. He also wrote the national anthems of both India and Bangladesh." },
  { a: "dario", q: "Rubén Darío, from Nicaragua, led which literary movement?", o: ["Modernismo", "Surrealism", "Romanticism", "Magical realism"], c: 0, f: "Modernismo renewed the music and vocabulary of Spanish-language poetry. His book Azul… (1888) is often named as its start." },
  { a: "marti", q: "Lines from José Martí's Versos sencillos became the lyrics of which famous song?", o: ["\"Guantanamera\"", "\"La Bamba\"", "\"Bésame Mucho\"", "\"Cielito Lindo\""], c: 0, f: "\"Yo soy un hombre sincero, de donde crece la palma…\", the listing on this market, is sung around the world as \"Guantanamera\"." },
  { a: "doyle", q: "What was Arthur Conan Doyle's profession before he became famous as a writer?", o: ["Doctor", "Police detective", "Lawyer", "Sea captain"], c: 0, f: "Doyle was a physician. He modeled Holmes's sharp observation partly on his medical teacher, Dr. Joseph Bell." },
  { a: "wells", q: "Which of these novels did H. G. Wells write before The War of the Worlds?", o: ["The Time Machine", "Frankenstein", "Dracula", "Twenty Thousand Leagues Under the Seas"], c: 0, f: "The Time Machine came out in 1895, three years earlier. Wells imagined time travel, alien invasion and invisibility in under five years." },
  { a: "carroll", q: "Lewis Carroll was a pen name. What did Charles Dodgson do for a living?", o: ["Taught mathematics at Oxford", "Ran a toy shop", "Worked as a doctor", "Sailed with the navy"], c: 0, f: "Dodgson lectured in mathematics at Christ Church, Oxford, and wrote books on logic, too. Alice began as a story told on a boat trip." },
  { a: "twain", q: "Mark Twain's pen name came from where?", o: ["A riverboat call for water two fathoms deep", "His grandfather's name", "A character in a play", "A brand of tobacco"], c: 0, f: "\"Mark twain!\" was a leadsman's call on the Mississippi: two fathoms, twelve feet, safe water. Samuel Clemens had been a riverboat pilot." },
  { a: "dickens", q: "How did most readers first read Charles Dickens' novels?", o: ["In monthly or weekly installments", "Read aloud on the radio", "As free pamphlets in churches", "Only in expensive hardcovers"], c: 0, f: "Dickens published in parts, chapter by chapter, and readers waited for each new installment, the way people wait for episodes today." },
  { a: "bronte", q: "Under what name did Charlotte Brontë publish Jane Eyre?", o: ["Currer Bell", "George Eliot", "Charles Brown", "A Lady"], c: 0, f: "Charlotte, Emily and Anne published as Currer, Ellis and Acton Bell, names that could pass for men's." },
  { a: "shelley", q: "Mary Shelley began Frankenstein during what?", o: ["A ghost-story contest with friends at Lake Geneva", "A university writing class", "A long sea voyage", "Her time working at a hospital"], c: 0, f: "In 1816, stuck indoors by stormy weather, Lord Byron challenged his guests to write ghost stories. Mary was eighteen." },
  { a: "cervantes", q: "Miguel de Cervantes lost the use of his left hand where?", o: ["At the naval Battle of Lepanto", "In a printing accident", "In a duel over a poem", "As a blacksmith's apprentice"], c: 0, f: "He was wounded at Lepanto in 1571, later captured by pirates and held for five years, and only published Don Quixote in his late fifties." },
  { a: "joyce", q: "James Joyce's Ulysses takes place over how long?", o: ["A single day", "A week", "Ten years", "A lifetime"], c: 0, f: "It follows Dublin on 16 June 1904. Readers celebrate that date every year as Bloomsday." },
  { a: "tolstoy", q: "How was Anna Karenina first published?", o: ["In installments in a magazine", "As a play", "Secretly, outside Russia", "As a single volume of 2,000 pages"], c: 0, f: "It ran in parts in the journal The Russian Messenger from 1875 to 1877, like Dickens' novels did in England." },
  { a: "hemingway", q: "What did Ernest Hemingway do in the First World War?", o: ["Drove an ambulance in Italy", "Flew fighter planes", "Worked as a code-breaker", "Nothing: he was too young to go"], c: 0, f: "He was a Red Cross ambulance driver and was badly wounded at eighteen. The experience became A Farewell to Arms." },
  { a: "barrie", q: "J. M. Barrie gave the rights to Peter Pan to whom?", o: ["Great Ormond Street children's hospital in London", "The children who inspired it", "The British Museum", "Nobody: he sold them"], c: 0, f: "In 1929 Barrie gave the copyright to the hospital, which still benefits from it." },
  { a: "fitzgerald", q: "F. Scott Fitzgerald gave his name to an era. Which phrase did he make famous?", o: ["The Jazz Age", "The Gilded Age", "The Lost Generation", "The Roaring Twenties"], c: 0, f: "His story collection Tales of the Jazz Age (1922) named the decade. \"The Lost Generation\" was Gertrude Stein's phrase." },
  { a: "baum", q: "In L. Frank Baum's original book, what color are Dorothy's magic shoes?", o: ["Silver", "Ruby red", "Gold", "Green"], c: 0, f: "They are silver in the 1900 book. The 1939 film made them ruby to show off Technicolor." }
];
function triviaState() { if (!S.trivia || S.trivia.day !== dayKey()) S.trivia = { day: dayKey(), order: null, i: 0, right: 0, streak: 0, ans: [] }; const t = S.trivia; if (!t.order) { const r = rng(t.day); t.order = TRIVIA.map((_, i) => i).sort(() => r() - 0.5).slice(0, TRIVIA_PER_DAY); } return t; }
function renderTrivia() {
  const t = triviaState(), box = $("#trivia-box");
  if (t.i >= t.order.length) {
    box.innerHTML = `<div class="g-card t-done"><h2>${t.right} of ${t.order.length} today.</h2><p>${t.right === t.order.length ? "A perfect round. You won a line pass." : "New writers and questions arrive tomorrow."} Every correct answer paid ${TRIVIA_REWARD} tokens.</p>
      <div class="t-row">${t.order.map((qi, k) => `<span class="t-dot ${t.ans[k] ? "ok" : "no"}" title="${esc(AUTHORS[TRIVIA[qi].a].name)}">${cameo(TRIVIA[qi].a, "xs")}</span>`).join("")}</div>
      <p class="actions"><a class="btn" href="#market">Spend it in the market</a></p></div>`;
    return;
  }
  const q = TRIVIA[t.order[t.i]], au = AUTHORS[q.a], r = rng(t.day + t.i);
  const opts = q.o.map((text, k) => ({ text, k })).sort(() => r() - 0.5);
  box.innerHTML = `<div class="g-card t-card">
    <div class="t-who">${cameo(q.a)}<p class="t-name">${esc(au.name)}<small>${au.life}</small></p></div>
    <div class="t-q"><p class="genre">Question ${t.i + 1} of ${t.order.length} · ${t.right} right${t.streak >= 2 ? ` · streak ${t.streak}` : ""}</p>
      <h2>${esc(q.q)}</h2>
      <div class="t-opts">${opts.map(o => `<button type="button" class="t-opt" data-k="${o.k}">${esc(o.text)}</button>`).join("")}</div>
      <div id="t-after"></div></div></div>`;
  box.querySelectorAll(".t-opt").forEach(b => b.addEventListener("click", () => answerTrivia(+b.dataset.k)));
}
function answerTrivia(k) {
  const t = triviaState(), q = TRIVIA[t.order[t.i]], ok = k === q.c;
  document.querySelectorAll(".t-opt").forEach(b => { b.disabled = true; if (+b.dataset.k === q.c) b.classList.add("right"); else if (+b.dataset.k === k) b.classList.add("wrong"); });
  let msg = ok ? `+${TRIVIA_REWARD} tokens` : "No tokens this time";
  t.ans[t.i] = ok; t.i++;
  if (ok) { t.right++; t.streak++; addTokens(TRIVIA_REWARD); if (t.streak % 3 === 0) { addTokens(5); msg += " · streak of " + t.streak + ": +5 bonus"; } }
  else t.streak = 0;
  if (t.i >= t.order.length && t.right === t.order.length) { S.passes = (S.passes || 0) + 1; msg += " · +1 line pass"; }
  store.save(); renderHud();
  $("#t-after").innerHTML = `<p class="t-verdict ${ok ? "ok" : "no"}">${ok ? "Right." : "Not quite."} <span>${msg}</span></p><p class="t-fact">${esc(q.f)}</p>
    <p class="actions"><button class="btn" type="button" id="t-next">${t.i >= t.order.length ? "See today's score" : "Next writer"}</button></p>`;
  $("#t-next").addEventListener("click", renderTrivia);
  $("#t-next").focus({ preventScroll: true });
}

// ---------- music: generated live in the browser (Web Audio), nothing downloaded ----------
const Music = (() => {
  let ctx = null, master, piano, rev, rainG, fireG, timer = null, nextBar = 0, bar = 0, nextDrop = 0, nextCrack = 0, melo = 76;
  const cfg = () => (S.music = Object.assign({ piano: true, rain: false, fire: false, vol: 0.5, on: false }, S.music || {}));
  const CHORDS = [[48, 55, 64, 71], [45, 52, 60, 67], [41, 48, 57, 64], [43, 50, 59, 62]]; // Cmaj7 Am7 Fmaj7 G
  const SCALE = [60, 62, 64, 67, 69, 72, 74, 76, 79, 81, 84];
  const BEAT = 1.05;
  function noiseBuf(sec, brown) {
    const n = ctx.sampleRate * sec, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0); let last = 0;
    for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; if (brown) { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w; }
    return b;
  }
  function init() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);
    rev = ctx.createConvolver();
    const len = ctx.sampleRate * 3, ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.5); }
    rev.buffer = ir; const rg = ctx.createGain(); rg.gain.value = 0.45; rev.connect(rg).connect(master);
    piano = ctx.createGain(); piano.gain.value = 0; piano.connect(master); piano.connect(rev);
    // rain: filtered white noise
    rainG = ctx.createGain(); rainG.gain.value = 0; rainG.connect(master);
    const rn = ctx.createBufferSource(); rn.buffer = noiseBuf(3); rn.loop = true;
    const hp = ctx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 600;
    const lp = ctx.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 6500;
    const rv = ctx.createGain(); rv.gain.value = 0.16; rn.connect(hp).connect(lp).connect(rv).connect(rainG); rn.start();
    // fire: low brown-noise rumble, crackles added by the scheduler
    fireG = ctx.createGain(); fireG.gain.value = 0; fireG.connect(master);
    const fn = ctx.createBufferSource(); fn.buffer = noiseBuf(4, true); fn.loop = true;
    const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = 380;
    const fv = ctx.createGain(); fv.gain.value = 0.5; fn.connect(fl).connect(fv).connect(fireG); fn.start();
  }
  function note(m, t, v, dur) {
    const f = 440 * Math.pow(2, (m - 69) / 12), g = ctx.createGain(), lp = ctx.createBiquadFilter();
    lp.type = "lowpass"; lp.frequency.setValueAtTime(Math.min(6000, f * 7), t); lp.frequency.exponentialRampToValueAtTime(Math.max(250, f * 1.4), t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v, t + 0.006); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    for (const [mul, type, a] of [[1, "triangle", 1], [2, "sine", 0.3], [3, "sine", 0.1], [1.003, "sine", 0.35]]) {
      const o = ctx.createOscillator(), og = ctx.createGain(); o.type = type; o.frequency.value = f * mul; og.gain.value = a;
      o.connect(og).connect(lp); o.start(t); o.stop(t + dur + 0.05);
    }
    lp.connect(g).connect(piano);
  }
  function burst(t, freq, q, v, dur, dest) {
    const s = ctx.createBufferSource(); s.buffer = noiseBuf(0.08);
    const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = freq; bp.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(bp).connect(g).connect(dest); s.start(t); s.stop(t + dur + 0.02);
  }
  function tick() {
    const c = cfg(), now = ctx.currentTime, ahead = now + 0.5;
    if (c.piano) while (nextBar < ahead) {
      const ch = CHORDS[bar % CHORDS.length], t = nextBar;
      note(ch[0] - 12, t, 0.16, 4.5);
      ch.forEach((m, i) => note(m, t + 0.05 + i * 0.09, 0.06, 4));
      for (let b = 0; b < 8; b++) if (Math.random() < (b % 2 ? 0.25 : 0.5)) {
        let i = SCALE.indexOf(melo) + Math.round((Math.random() - 0.5) * 4); i = Math.max(0, Math.min(SCALE.length - 1, i)); melo = SCALE[i];
        note(melo, t + b * BEAT / 2 + Math.random() * 0.03, 0.07 + Math.random() * 0.04, 2.6);
      }
      nextBar += BEAT * 4; bar++;
    } else nextBar = Math.max(nextBar, now);
    if (c.rain) while (nextDrop < ahead) { burst(nextDrop, 2500 + Math.random() * 3500, 8, 0.05 + Math.random() * 0.08, 0.03, rainG); nextDrop += 0.03 + Math.random() * 0.18; } else nextDrop = now;
    if (c.fire) while (nextCrack < ahead) { burst(nextCrack, 1200 + Math.random() * 3000, 2, 0.15 + Math.random() * 0.35, 0.01 + Math.random() * 0.04, fireG); nextCrack += Math.random() < 0.15 ? 0.03 : 0.1 + Math.random() * 0.6; } else nextCrack = now;
  }
  function apply() {
    if (!ctx) return; const c = cfg(), t = ctx.currentTime;
    master.gain.setTargetAtTime(c.on ? c.vol * 0.9 : 0, t, 0.3);
    piano.gain.setTargetAtTime(c.piano ? 0.9 : 0, t, 0.4);
    rainG.gain.setTargetAtTime(c.rain ? 1 : 0, t, 0.6);
    fireG.gain.setTargetAtTime(c.fire ? 1 : 0, t, 0.6);
  }
  function start() {
    if (!ctx) init(); ctx.resume();
    cfg().on = true; store.save();
    if (!timer) { nextBar = ctx.currentTime + 0.1; timer = setInterval(tick, 150); }
    apply(); renderPanel();
  }
  function stop() { cfg().on = false; store.save(); apply(); if (timer) { setTimeout(() => { if (!cfg().on) { clearInterval(timer); timer = null; ctx.suspend(); } }, 1200); } renderPanel(); }
  function renderPanel() {
    const c = cfg(), on = !!(c.on && timer);
    $("#music-btn").setAttribute("aria-pressed", !!on); $("#music-btn").classList.toggle("playing", !!on);
    $("#music-play").textContent = on ? "Pause" : "Play";
    document.querySelectorAll("[data-layer]").forEach(b => b.setAttribute("aria-pressed", !!c[b.dataset.layer]));
    $("#music-vol").value = Math.round(c.vol * 100);
  }
  function wire() {
    $("#music-btn").addEventListener("click", () => { const p = $("#music-panel"); p.hidden = !p.hidden; $("#music-btn").setAttribute("aria-expanded", !p.hidden); });
    $("#music-play").addEventListener("click", () => (cfg().on && timer ? stop() : start()));
    document.querySelectorAll("[data-layer]").forEach(b => b.addEventListener("click", () => {
      const c = cfg(); c[b.dataset.layer] = !c[b.dataset.layer]; store.save();
      if (c[b.dataset.layer] && !(c.on && timer)) start(); else apply();
      renderPanel();
    }));
    $("#music-vol").addEventListener("input", e => { cfg().vol = e.target.value / 100; store.save(); apply(); });
    // browsers only allow sound after a click, so resume on the first one if it was playing last time
    if (cfg().on) { cfg().on = false; const go = e => { if (e.target.closest("#music-wrap")) return; removeEventListener("pointerdown", go); start(); }; addEventListener("pointerdown", go); }
    renderPanel();
  }
  return { wire };
})();

// ---------- how stories end ----------
// 1. Closing bell: an ending line that reaches END_VOTES is printed as a book, and its writers are paid.
// 2. Maturity: at MATURE_LINES lines or the end of its term, the most-voted path becomes the official edition.
// 3. Out of print: a week with no reading, writing or buying delists a story until someone revives it.
const closedAt = l => (S.closed && S.closed[l.key] && S.closed[l.key].ts) || l.ts;
const lineById = (id, key) => allLines(id).find(l => l.key === key);
function pathTo(id, key) { const out = []; let l = lineById(id, key); while (l) { out.unshift(l); l = l.parent ? lineById(id, l.parent) : null; } return out; }
function topPath(id) { const out = []; let p = null, kids; while ((kids = childrenOf(id, p)).length) { out.push(kids[0]); p = kids[0].key; if (kids[0].end) break; } return out; }
function maturesAt(id) {
  const s = storyOf(id); if (!s) return Infinity;
  if (s.own) return s.ts + 14 * DAY;
  if (s.daily) return created(id) + 7 * DAY;
  return LISTED + (STORIES.findIndex(x => x.id === id) * 2 + TERM_DAYS) * DAY;
}
const matured = id => !!(S.matured && S.matured[id]);
const dueToMature = id => !matured(id) && (Date.now() >= maturesAt(id) || allLines(id).length >= MATURE_LINES);
const shortDate = t => new Date(t).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
function maturityText(id) {
  if (matured(id)) return `Matured on ${shortDate(S.matured[id].ts)}. Its most-voted path was printed as the official edition.`;
  if (outOfPrint(id)) return `Out of print. Nobody has read, written or bought here in over ${OOP_DAYS} days.`;
  const n = allLines(id).length, days = Math.ceil((maturesAt(id) - Date.now()) / DAY);
  return `Matures on ${shortDate(maturesAt(id))} (in ${days} day${days === 1 ? "" : "s"}) or at ${MATURE_LINES} lines, whichever comes first. ${n} of ${MATURE_LINES} lines so far. Stories with no activity for ${OOP_DAYS} days go out of print.`;
}
function statusChip(id) {
  const ends = books().filter(b => b.story === id).length;
  const e = ends ? `<span class="chip gold">${ends} finished book${ends === 1 ? "" : "s"}</span>` : "";
  if (matured(id)) return e + '<span class="chip gold">Matured</span>';
  return e + (fading(id) ? '<span class="chip dn">Fading · quiet for days</span>' : '<span class="chip up">Active</span>');
}
function storyBanner(id) {
  if (matured(id)) { const m = S.matured[id]; return `<div class="banner gold"><b>Matured.</b> This story reached the end of its term on ${shortDate(m.ts)}. Its most-voted path is the official edition. <a href="#b-${encodeURIComponent(m.book)}">Read it in the Library →</a></div>`; }
  if (outOfPrint(id)) return `<div class="banner dn"><b>Out of print.</b> Nobody has read, written or bought here in over ${OOP_DAYS} days, so it was delisted from the market. Revive it for ${REVIVE} tokens to put it back on sale. <button class="btn" type="button" data-revive="${id}">Revive · ${REVIVE} tokens</button></div>`;
  return "";
}
function payBook(path) {
  // dividend split among the writers on the path, by the number of lines each wrote; plus holder payouts to you
  const writers = path.map(writerOf).filter(Boolean), share = DIVIDEND / Math.max(writers.length, 1);
  for (const w of writers) pay(w, share);
  const held = path.filter(l => S.owned[l.key] && !l.mine).length;
  if (held) addTokens(held * HOLDER, true);
  return { share, held, writers: new Set(writers).size };
}
function closingBell(id, key) {
  S.closed[key] = { ts: Date.now() };
  const path = pathTo(id, key), r = payBook(path);
  store.save(); renderStory(id); renderHud(); ringBell();
  const l = path[path.length - 1];
  toast(`🔔 Closing bell! "${l.title || storyOf(id).title}" is printed into the Library. ${DIVIDEND} tokens paid to its ${r.writers} writer${r.writers === 1 ? "" : "s"}${r.held ? `, +${r.held * HOLDER} to you as a holder` : ""}.`);
  bumpHud(false, r.held * HOLDER || null);
}
function processMaturity() {
  for (const s of allStories()) if (dueToMature(s.id)) {
    const path = topPath(s.id); if (!path.length) continue;
    const tip = path[path.length - 1];
    S.matured[s.id] = { ts: Date.now(), book: tip.end && tip.votes >= END_VOTES ? tip.key : "mat-" + s.id };
    payBook(path); store.save();
    toast(`"${s.title}" matured. Its most-voted path is now in the Library.`);
  }
}
function revive(id) {
  if (S.tokens < REVIVE) { toast(`Reviving costs ${REVIVE} tokens. Keep reading to earn them.`); bumpHud(true); return; }
  addTokens(-REVIVE); S.revived[id] = Date.now(); store.save();
  toast(`"${storyOf(id).title}" is back in print and on the market.`);
  route();
}
function books() {
  const out = [];
  for (const s of allStories()) {
    for (const l of allLines(s.id)) if (l.end && l.votes >= END_VOTES) out.push({ key: l.key, story: s.id, path: pathTo(s.id, l.key), title: l.title || s.title, how: "bell", ts: closedAt(l) });
    const m = S.matured && S.matured[s.id];
    if (m && m.book === "mat-" + s.id) { const path = topPath(s.id); out.push({ key: m.book, story: s.id, path, title: s.title, how: "matured", ts: m.ts }); }
  }
  return out.sort((a, b) => b.ts - a.ts);
}
const contributors = b => [...new Set(b.path.map(l => l.mine ? "You" : l.who || "Anonymous"))];
const inLibraryOf = (b, who) => who === "You" ? b.path.some(l => l.mine) || !!mineStory(b.story) : b.path.some(l => !l.mine && l.who === who);
function ringBell() {
  try {
    const c = new (window.AudioContext || window.webkitAudioContext)(), t = c.currentTime;
    for (const [m, a, d] of [[1, .35, 2.8], [2.0, .18, 2], [2.76, .12, 1.6], [5.4, .06, 1], [8.9, .03, .6]]) {
      const o = c.createOscillator(), g = c.createGain(); o.frequency.value = 660 * m;
      g.gain.setValueAtTime(a, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d);
      const o2 = c.createOscillator(), g2 = c.createGain(); o2.frequency.value = 660 * m; g2.gain.setValueAtTime(0.0001, t + .45); g2.gain.linearRampToValueAtTime(a * .8, t + .46); g2.gain.exponentialRampToValueAtTime(0.0001, t + .45 + d); o2.connect(g2).connect(c.destination); o2.start(t + .45); o2.stop(t + .5 + d);
    }
    setTimeout(() => c.close(), 4000);
  } catch (e) {}
}

// ---------- the library ----------
let libFilter = "All";
function coverHTML(b) {
  const s = storyOf(b.story), col = GENRE_INK[s.genre] || "#5a3b26", r = rng(b.key);
  return `<a class="cover" href="#b-${encodeURIComponent(b.key)}" style="--cv:${col};--tilt:${(r() * 2 - 1).toFixed(2)}deg">
    <span class="cv-band"></span>
    <span class="cv-how">${b.how === "bell" ? "🔔 Closing bell" : "◆ Matured"}</span>
    <strong>${esc(b.title)}</strong>
    <em>from ${esc(s.title)}</em>
    <span class="cv-foot">${b.path.length + 1} lines · ${contributors(b).length + (s.own ? 0 : 1)} authors<br>${shortDate(b.ts)}</span></a>`;
}
function renderLibrary(who) {
  const all = books();
  if (who) libFilter = who;
  const f = libFilter, list = f === "All" ? all : all.filter(b => inLibraryOf(b, f));
  const writers = [...new Set(all.flatMap(contributors))].filter(w => w !== "You").sort();
  const oop = allStories().filter(s => outOfPrint(s.id));
  $("#lib-box").innerHTML = `
    <figure class="epigraph">${cameo("borges", "sm")}<div>
      <blockquote lang="es">Yo, que me figuraba el Paraíso<br>bajo la especie de una biblioteca.</blockquote>
      <p class="epi-tr">I, who always imagined Paradise<br>as a kind of library.</p>
      <figcaption>Jorge Luis Borges, “Poema de los dones” (1960) · translation for this site</figcaption></div></figure>
    <div class="filters lib-filters" role="group" aria-label="Whose library">
      <button type="button" class="fchip" data-lib="All" aria-pressed="${f === "All"}">Every finished book · ${all.length}</button>
      <button type="button" class="fchip" data-lib="You" aria-pressed="${f === "You"}">My library · ${all.filter(b => inLibraryOf(b, "You")).length}</button>
      ${f !== "All" && f !== "You" ? `<button type="button" class="fchip" aria-pressed="true">${esc(f)}'s library · ${list.length}</button>` : ""}
    </div>
    ${list.length ? `<div class="shelf-grid">${list.map(coverHTML).join("")}</div>` : `<p class="empty">${f === "You" ? "Your library is empty. Write a line in a branch that gets finished, by the closing bell or at maturity, and the book lands here. Tip: buy into an ending that is one vote short and ring the bell yourself." : "No finished books yet."}</p>`}
    <section class="lib-writers"><h2>Writers' libraries</h2><p>Every writer keeps a copy of each book they helped finish.</p>
      <div class="filters">${writers.map(w => `<button type="button" class="fchip" data-lib="${esc(w)}" aria-pressed="${f === w}">${esc(w)} · ${all.filter(b => inLibraryOf(b, w)).length}</button>`).join("")}</div></section>
    <section class="lib-oop"><h2>Out of print</h2><p>Stories nobody read, wrote in or bought for ${OOP_DAYS} days. Anyone can revive one for ${REVIVE} tokens and put it back on the market.</p>
      ${oop.length ? `<div class="oop-list">${oop.map(s => `<div class="oop"><div><p class="genre">${esc(s.genre)}</p><h3>${esc(s.title)}</h3><p class="by">${esc(s.author)} · quiet for ${Math.floor((Date.now() - lastActive(s.id)) / DAY)} days</p></div><a class="linkish" href="#s-${s.id}">Read</a><button class="btn" type="button" data-revive="${s.id}">Revive · ${REVIVE}</button></div>`).join("")}</div>` : `<p class="empty">Nothing is out of print right now.</p>`}</section>`;
}
function renderBook(key) {
  const b = books().find(x => x.key === key);
  const el = $("#book");
  if (!b) { el.innerHTML = `<p class="empty">That book isn't in the library. <a href="#library">Back to the library</a></p>`; return; }
  const s = storyOf(b.story), who = contributors(b);
  el.innerHTML = `<div class="edition">
    <header class="ed-title"><p class="ed-k">A Writers Market edition · ${b.how === "bell" ? "closed by the closing bell" : "the official edition at maturity"} · ${shortDate(b.ts)}</p>
      <h1>${esc(b.title)}</h1>
      <p class="ed-sub">${b.title !== s.title ? `An ending of <em>${esc(s.title)}</em>, ` : ""}${s.own ? `a story by ${esc(s.author)}` : `opening from ${esc(s.author)}, <em>${esc(s.work)}</em> (${s.year})`}</p>
      <p class="ed-by">Written by ${s.own ? "" : `${esc(s.author)}, `}${who.map(w => `<a href="#library-${encodeURIComponent(w)}">${esc(w)}</a>`).join(", ")}</p></header>
    <div class="ed-text">
      <p class="ed-open" style='${s.own ? lineStyle(s) : ""}'>${esc(s.text).replace(/\n/g, "<br>")}</p>
      ${b.path.map(l => `<p style='${lineStyle(l)}'>${esc(l.text)}<span class="ed-who">${esc(l.mine ? "You" : l.who || "Anon.")}</span></p>`).join("")}
      <p class="ed-end">❦ The End ❦</p></div>
    <footer class="ed-foot"><p>${DIVIDEND} tokens were paid as a dividend, split among ${who.length} writer${who.length === 1 ? "" : "s"}. A copy sits in each of their libraries.</p>
      <p class="actions"><a class="btn" href="#library">Back to the library</a><a class="btn ghost" href="#s-${s.id}">See the story's other branches</a></p></footer></div>`;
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
  const rv = e.target.closest("[data-revive]"); if (rv) { revive(rv.dataset.revive); return; }
  const lb = e.target.closest("[data-lib]"); if (lb) { libFilter = lb.dataset.lib; renderLibrary(); return; }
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
const VIEWS = ["market", "library", "book", "story", "new", "drafts", "game", "trivia", "rules", "why"];
function route() {
  const h = location.hash.slice(1) || "market";
  processMaturity();
  const view = h.startsWith("s-") ? "story" : h.startsWith("b-") ? "book" : h.startsWith("library") ? "library" : VIEWS.includes(h) ? h : "market";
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
  if (view === "trivia") renderTrivia();
  if (view === "library") renderLibrary(h.startsWith("library-") ? decodeURIComponent(h.slice(8)) : null);
  if (view === "book") renderBook(decodeURIComponent(h.slice(2)));
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", route);

function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 3400); }

$("#reset").addEventListener("click", () => {
  const b = $("#reset");
  if (b.dataset.armed) { S = FRESH(); store.save(); b.textContent = "Reset this browser's market"; delete b.dataset.armed; route(); renderTicker(); renderHud(); toast("Market reset in this browser."); }
  else { b.dataset.armed = 1; b.textContent = "Click again to erase your stories, lines, drafts and tokens"; setTimeout(() => { delete b.dataset.armed; b.textContent = "Reset this browser's market"; }, 4000); }
});

function renderStatus() {
  const el = $("#mkt-status"); if (!el) return;
  const ids = inPrint().map(s => s.id), iv = ids.reduce((a, id) => a + price(id), 0);
  const ups = ids.filter(id => change(id) >= 0).length;
  el.innerHTML = `<span class="live"><i></i>Market open</span><span>Reading never closes</span><span>WMX Composite <b>${fmt(iv)}</b></span><span>Advancers <b class="up">${ups}</b> · Decliners <b class="dn">${ids.length - ups}</b></span><span class="clock">${new Date().toLocaleString(undefined, { weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", second: "2-digit" })}</span>`;
}
setInterval(renderStatus, 1000);
renderStatus();
renderTicker();
route();
renderHud();
Music.wire();
}
