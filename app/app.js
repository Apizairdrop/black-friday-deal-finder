// DealHound logic: filter, sort, score and render the deals from deals.js.
// No network requests — everything is local data. Store links go to each
// store's own search page for the exact product.

import { DEALS, CHECKED_AT, CATEGORIES, SIGNAL_LABELS } from "./deals.js";

const STORE_SEARCH = {
  "Amazon": (q) => "https://www.amazon.com/s?k=" + encodeURIComponent(q),
  "Walmart": (q) => "https://www.walmart.com/search?q=" + encodeURIComponent(q),
  "Best Buy": (q) => "https://www.bestbuy.com/site/searchpage.jsp?st=" + encodeURIComponent(q),
  "Target": (q) => "https://www.target.com/s?searchTerm=" + encodeURIComponent(q),
  "Dell": (q) => "https://www.dell.com/en-us/search/" + encodeURIComponent(q),
  "Lenovo": (q) => "https://www.lenovo.com/us/en/search?query=" + encodeURIComponent(q),
  "PlayStation Direct": (q) => "https://direct.playstation.com/en-us/search?query=" + encodeURIComponent(q),
};

const SIGNAL_SCORE = { "new-low": 100, "strong": 60, "routine": 20, "inflated": 0 };

const grid = document.getElementById("grid");
const empty = document.getElementById("empty");
const countLine = document.getElementById("count-line");
const metaLine = document.getElementById("meta-line");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const storeSelect = document.getElementById("store");
const discountSelect = document.getElementById("discount");
const signalSelect = document.getElementById("signal");
const chipRow = document.getElementById("cat-chips");

let activeCat = "All";

// Deep-link support: ?discount=50, ?cat=TV, ?q=airpods, ?sort=discount
// preset the controls on load, so a shared link shows the same filtered view.
const params = new URLSearchParams(location.search);
if (params.get("cat") && CATEGORIES.includes(params.get("cat"))) activeCat = params.get("cat");
if (params.get("discount") && ["25", "40", "50"].includes(params.get("discount"))) discountSelect.value = params.get("discount");
if (params.get("q")) searchInput.value = params.get("q");
if (params.get("sort") && ["best", "discount", "saving", "price-asc", "price-desc"].includes(params.get("sort"))) sortSelect.value = params.get("sort");

function money(n) {
  return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 === 0 ? 0 : 2, maximumFractionDigits: 2 });
}

function pct(d) {
  return Math.round(((d.usual - d.sale) / d.usual) * 100);
}

function score(d) {
  // Best deals first: verdict matters most, then depth of discount, then dollars saved.
  return SIGNAL_SCORE[d.signal] + pct(d) + Math.min(20, (d.usual - d.sale) / 50);
}

function storeLink(d) {
  const build = STORE_SEARCH[d.store];
  return build ? build(d.q) : "https://www.google.com/search?q=" + encodeURIComponent(d.q + " " + d.store);
}

function alsoAt(d) {
  if (!d.group) return null;
  const others = DEALS.filter((x) => x.group === d.group && x.id !== d.id);
  if (!others.length) return null;
  return others.map((x) => "Also at " + x.store + " for " + money(x.sale)).join(" · ");
}

function cardHtml(d) {
  const p = pct(d);
  const save = d.usual - d.sale;
  const other = alsoAt(d);
  return `<article class="card">
    <div class="cat-row"><span class="cat">${d.cat}</span><span class="badge ${d.signal}">${SIGNAL_LABELS[d.signal]}</span></div>
    <h3>${d.name}</h3>
    <p class="store">${d.store}</p>
    <div class="price-row"><span class="sale">${money(d.sale)}</span><span class="usual">${money(d.usual)}</span><span class="off">${p}% off</span></div>
    <p class="save">You save ${money(save)}</p>
    <p class="evidence">${d.evidence}</p>
    ${other ? `<p class="also">${other}</p>` : ""}
    <p class="checked">Checked ${CHECKED_AT} &middot; Source: ${d.source}</p>
    <div class="spacer"></div>
    <a class="store-link" href="${storeLink(d)}" target="_blank" rel="noopener">View at ${d.store} &rarr;</a>
  </article>`;
}

function filtered() {
  const q = searchInput.value.trim().toLowerCase();
  const store = storeSelect.value;
  const minDisc = Number(discountSelect.value);
  const sig = signalSelect.value;
  let list = DEALS.filter((d) => {
    if (activeCat !== "All" && d.cat !== activeCat) return false;
    if (store !== "All stores" && d.store !== store) return false;
    if (pct(d) < minDisc) return false;
    if (sig !== "all" && d.signal !== sig) return false;
    if (q && !(d.name.toLowerCase().includes(q) || d.store.toLowerCase().includes(q) || d.cat.toLowerCase().includes(q))) return false;
    return true;
  });
  const sort = sortSelect.value;
  if (sort === "best") list.sort((a, b) => score(b) - score(a));
  else if (sort === "discount") list.sort((a, b) => pct(b) - pct(a));
  else if (sort === "saving") list.sort((a, b) => (b.usual - b.sale) - (a.usual - a.sale));
  else if (sort === "price-asc") list.sort((a, b) => a.sale - b.sale);
  else if (sort === "price-desc") list.sort((a, b) => b.sale - a.sale);
  return list;
}

function render() {
  const list = filtered();
  grid.innerHTML = list.map(cardHtml).join("");
  empty.hidden = list.length > 0;
  const newLows = DEALS.filter((d) => d.signal === "new-low").length;
  const deep = DEALS.filter((d) => pct(d) >= 50).length;
  countLine.textContent = list.length === DEALS.length
    ? `Showing all ${DEALS.length} deals — ${newLows} new lows, ${deep} at 50%+ off.`
    : `Showing ${list.length} of ${DEALS.length} deals.`;
}

function buildChips() {
  chipRow.innerHTML = "";
  for (const c of CATEGORIES) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = c;
    b.setAttribute("aria-pressed", String(c === activeCat));
    b.addEventListener("click", () => {
      activeCat = c;
      buildChips();
      render();
    });
    chipRow.appendChild(b);
  }
}

metaLine.textContent = `${DEALS.length} deals across ${CATEGORIES.length - 1} categories and 7 stores — all checked ${CHECKED_AT}. Sale runs through Cyber Monday, 30 Nov 2026.`;

for (const el of [searchInput, sortSelect, storeSelect, discountSelect, signalSelect]) {
  el.addEventListener("input", render);
}
document.getElementById("reset").addEventListener("click", () => {
  searchInput.value = "";
  sortSelect.value = "best";
  storeSelect.value = "All stores";
  discountSelect.value = "0";
  signalSelect.value = "all";
  activeCat = "All";
  buildChips();
  render();
});

buildChips();
render();
