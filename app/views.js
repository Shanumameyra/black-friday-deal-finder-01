// HTML for every page, built from the deal data. Every value is escaped before it goes
// into the page, and every price is shown with its usual price, its discount and the time
// it was checked, so a screenshot alone tells a shopper whether the deal is real.

import { VERDICTS } from "./data.js";
import { percentOff, saved } from "./filters.js";

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
export const usd = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 })}`;
const day = (iso) =>
  new Date(iso).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short", timeZone: "UTC" }) + " UTC";
const verdictBadge = (d) => `<span class="verdict verdict-${d.verdict}">${VERDICTS[d.verdict].label}</span>`;

export function card(d) {
  return `<article class="card">
  <div class="card-top"><span class="tag">${escape(d.category)}</span>${verdictBadge(d)}</div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="store">${escape(d.store)}</p>
  <p class="price">${usd(d.price)}${d.per ? `<span class="per">/${escape(d.per)}</span>` : ""} <s>${usd(d.was)}${d.per ? `/${escape(d.per)}` : ""}</s></p>
  <p class="save">Save ${usd(saved(d))} · ${percentOff(d)}% off</p>
  <p class="checked">Checked ${day(d.checked)}</p>
  <a class="cta" href="${escape(d.url)}" target="_blank" rel="noopener">Shop at ${escape(d.store)} &rarr;</a>
</article>`;
}

export function listPage(deals, shown, f, t) {
  const chips = ["All", ...new Set(deals.map((d) => d.category))]
    .map((c) => `<button type="button" class="chip${f.category === c ? " on" : ""}" data-cat="${escape(c)}">${escape(c)}</button>`)
    .join("");
  const stores = ["All", ...new Set(deals.map((d) => d.store))]
    .map((s) => `<option${f.store === s ? " selected" : ""}>${escape(s)}</option>`)
    .join("");
  return `<section class="hero">
  <p class="kicker">BLACK FRIDAY &middot; CYBER MONDAY &middot; 27&ndash;30 NOV 2026</p>
  <h1>Real deals, checked today.</h1>
  <p class="lede">Every price below was read at its store or in a deals source that names the store, on 27 November 2026. Each deal carries a verdict: is it really a deal, or just a red sticker?</p>
  <ul class="stats">
    <li><strong>${t.count}</strong> deals checked</li>
    <li><strong>${t.newLows}</strong> new lows</li>
    <li><strong>${usd(t.saved)}</strong> total savings</li>
    <li><strong>${percentOff(t.biggest)}% off</strong> biggest cut</li>
  </ul>
</section>
<section class="toolbar" aria-label="Find a deal">
  <label class="search">Search <input type="search" id="q" value="${escape(f.query || "")}" placeholder="AirPods, TV, LEGO&hellip;" autocomplete="off"></label>
  <label>Store <select id="store">${stores}</select></label>
  <label>Min. discount <select id="mind">
    <option value="0"${f.minDiscount === "0" ? " selected" : ""}>Any</option>
    <option value="25"${f.minDiscount === "25" ? " selected" : ""}>25% off or more</option>
    <option value="40"${f.minDiscount === "40" ? " selected" : ""}>40% off or more</option>
    <option value="50"${f.minDiscount === "50" ? " selected" : ""}>50% off or more</option>
  </select></label>
  <label>Sort <select id="sort">
    <option value="discount"${f.sort === "discount" ? " selected" : ""}>Biggest discount</option>
    <option value="savings"${f.sort === "savings" ? " selected" : ""}>Most dollars saved</option>
    <option value="price-asc"${f.sort === "price-asc" ? " selected" : ""}>Price: low to high</option>
    <option value="price-desc"${f.sort === "price-desc" ? " selected" : ""}>Price: high to low</option>
  </select></label>
  <label class="check"><input type="checkbox" id="newlows"${f.verdict === "new-low" ? " checked" : ""}> New lows only</label>
</section>
<nav class="chips" aria-label="Categories">${chips}</nav>
<p class="count" role="status">Showing <strong>${shown.length}</strong> of ${deals.length} deals${f.verdict === "new-low" ? " &middot; new lows only" : ""}${f.category && f.category !== "All" ? ` &middot; ${escape(f.category)}` : ""}</p>
${shown.length === 0 ? '<p class="empty">No deal matches. Loosen a filter or clear the search.</p>' : `<div class="grid">${shown.map(card).join("")}</div>`}
<section class="method">
  <h2>How we check a deal</h2>
  <ol>
    <li><strong>Read the price</strong> at the store or in a deals source that names the store — never from memory, never invented.</li>
    <li><strong>Compare with the usual price</strong> the store itself lists, and work out the real discount.</li>
    <li><strong>Give a verdict:</strong> <span class="verdict verdict-new-low">NEW LOW</span> is the lowest price seen; <span class="verdict verdict-strong">STRONG DEAL</span> is a genuine big cut; <span class="verdict verdict-routine">ROUTINE</span> is a modest cut or a price that appears often.</li>
    <li><strong>Stamp the check time</strong> on every deal, so you can see how fresh it is. Prices change fast on Black Friday — always confirm at the store before you buy.</li>
  </ol>
</section>`;
}

export function dealPage(d, related) {
  return `<p class="back"><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <div class="detail-head">
    <p class="tagrow"><span class="tag">${escape(d.category)}</span>${verdictBadge(d)}</p>
    <h1>${escape(d.title)}</h1>
    <p class="store big">${escape(d.store)}</p>
  </div>
  <div class="pricebox">
    <p class="price huge">${usd(d.price)}${d.per ? `<span class="per">/${escape(d.per)}</span>` : ""}</p>
    <p class="was">Usually ${usd(d.was)}${d.per ? `/${escape(d.per)}` : ""} &middot; save ${usd(saved(d))} (${percentOff(d)}% off)</p>
    <a class="cta big" href="${escape(d.url)}" target="_blank" rel="noopener">Shop at ${escape(d.store)} &rarr;</a>
    <p class="fine">Opens the product at ${escape(d.store)} in a new tab. DealHound takes no commission and sells nothing.</p>
  </div>
  <section class="verdictbox">
    <h2>Is it really a deal?</h2>
    <p><strong>${VERDICTS[d.verdict].label}.</strong> ${escape(VERDICTS[d.verdict].blurb)}</p>
    <p>${escape(d.evidence)}</p>
  </section>
  <dl class="facts">
    <dt>Price checked</dt><dd>${day(d.checked)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
    <dt>Store</dt><dd>${escape(d.store)}</dd>
    <dt>Category</dt><dd>${escape(d.category)}</dd>
  </dl>
</article>
${related.length ? `<section class="related"><h2>More ${escape(d.category)} deals</h2><div class="grid">${related.map(card).join("")}</div></section>` : ""}`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
