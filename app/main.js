// The deal finder: hash routes, live search and filters. All data lives in data.js, so the
// site needs no network to show a deal; each deal links out to its store.
//
//   #/                 the list, with search, category chips, store, discount, sort, new-lows
//   #/new-lows         the list, new lows only
//   #/deal/<id>        one deal, with its verdict, evidence and check time
//
// window.__shotReady is false while a page renders and true once it is on screen, so a
// screenshot script knows when to capture.

import { deals } from "./data.js";
import { applyFilters, totals } from "./filters.js";
import { dealPage, listPage, missing } from "./views.js";

const app = document.getElementById("app");

const state = { query: "", category: "All", store: "All", minDiscount: "0", sort: "discount", verdict: "" };

function render() {
  window.__shotReady = false;
  const hash = location.hash || "#/";
  const dealMatch = hash.match(/^#\/deal\/([^/?]+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : "Not found"} | DealHound`;
    if (!found) {
      app.innerHTML = missing();
    } else {
      const related = deals.filter((d) => d.category === found.category && d.id !== found.id).slice(0, 3);
      app.innerHTML = dealPage(found, related);
    }
  } else {
    if (hash === "#/new-lows") state.verdict = "new-low";
    else if (state.verdict === "new-low" && hash === "#/") state.verdict = "";
    document.title = "DealHound — Real Black Friday deals, checked today";
    const shown = applyFilters(deals, state);
    app.innerHTML = listPage(deals, shown, state, totals(deals));
    wireToolbar();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

function wireToolbar() {
  const q = document.getElementById("q");
  const store = document.getElementById("store");
  const mind = document.getElementById("mind");
  const sort = document.getElementById("sort");
  const newlows = document.getElementById("newlows");
  const rerender = () => {
    const shown = applyFilters(deals, state);
    app.innerHTML = listPage(deals, shown, state, totals(deals));
    wireToolbar();
    const next = document.getElementById("q");
    if (next && document.activeElement === q) {
      next.focus();
      next.setSelectionRange(next.value.length, next.value.length);
    }
    window.__shotReady = true;
  };
  q.addEventListener("input", () => {
    state.query = q.value;
    rerender();
  });
  store.addEventListener("change", () => {
    state.store = store.value;
    rerender();
  });
  mind.addEventListener("change", () => {
    state.minDiscount = mind.value;
    rerender();
  });
  sort.addEventListener("change", () => {
    state.sort = sort.value;
    rerender();
  });
  newlows.addEventListener("change", () => {
    state.verdict = newlows.checked ? "new-low" : "";
    rerender();
  });
  app.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      state.category = chip.dataset.cat;
      rerender();
    });
  });
}

window.addEventListener("hashchange", render);
render();
